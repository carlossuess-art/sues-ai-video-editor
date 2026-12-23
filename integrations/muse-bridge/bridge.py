"""Private loopback job mailbox; never calls a billable model or live editor."""
import hashlib, hmac, json, os, re, secrets, sqlite3, subprocess, sys, tempfile, time
from pathlib import Path
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MAX_MEDIA=50_000_000
ID=re.compile(r"^[A-Za-z0-9_-]{1,100}$")
class Problem(Exception):
    def __init__(self,status,reason): self.status,self.reason=status,reason

def require(ok, status, message):
    if not ok: raise Problem(status,message)

def digest(data): return hashlib.sha256(data).hexdigest()
def canonical(data): return json.dumps(data,sort_keys=True,separators=(",",":"),ensure_ascii=False)
def valid_id(x): return isinstance(x,str) and ID.fullmatch(x)
def probe(path):
    try:
        p = subprocess.run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(path)],capture_output=True,check=True,timeout=20)
        d=json.loads(p.stdout); v=next(s for s in d["streams"] if s["codec_type"]=="video")
        duration=float(d["format"]["duration"])
        require(0 < duration <= 30.1 and 0<v["width"]<=3840 and 0<v["height"]<=3840,422,"invalid duration or dimensions")
        require("mp4" in d["format"]["format_name"].split(","),422,"MP4 required")
        return {"duration":duration,"width":v["width"],"height":v["height"],"codec":v["codec_name"],"fps":v["avg_frame_rate"]}
    except Problem: raise
    except Exception: raise Problem(422,"invalid MP4")

class Bridge:
    def __init__(self,root):
        self.root=Path(root); self.root.mkdir(mode=0o700,parents=True,exist_ok=True)
        require(not self.root.is_symlink() and self.root.stat().st_mode & 0o077==0,500,"private directory required")
        self.db=self.root/"jobs.sqlite"
        with self.connect() as c:
            c.executescript("""
            CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY, idem TEXT UNIQUE, fingerprint TEXT NOT NULL,
                spec TEXT NOT NULL, state TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, note TEXT,
                artifact TEXT, created INTEGER NOT NULL);
            CREATE TABLE IF NOT EXISTS aliases(idem TEXT PRIMARY KEY, job TEXT NOT NULL);
            CREATE TABLE IF NOT EXISTS events(seq INTEGER PRIMARY KEY AUTOINCREMENT, job TEXT, rev INTEGER, state TEXT, stamp INTEGER);
            """)
        os.chmod(self.db,0o600)
    def connect(self):
        c=sqlite3.connect(self.db,timeout=10,isolation_level=None); c.row_factory=sqlite3.Row; return c
    def view(self,r):
        return {"id":r["id"],"spec":json.loads(r["spec"]),"state":r["state"],"rev":r["rev"],
                "note":r["note"],"artifact":json.loads(r["artifact"]) if r["artifact"] else None}
    def get(self,c,j):
        r=c.execute("SELECT * FROM jobs WHERE id=?",(j,)).fetchone()
        require(r is not None,404,"job not found"); return r
    def event(self,c,j,state,rev):
        c.execute("INSERT INTO events(job,rev,state,stamp) VALUES(?,?,?,?)",(j,rev,state,int(time.time())))
    def submit(self,d):
        require(isinstance(d,dict) and set(d)<={"idempotency_key","prompt","duration","mode","aspect","parent_id"},400,"invalid fields")
        key=d.get("idempotency_key"); prompt=d.get("prompt"); duration=d.get("duration"); mode=d.get("mode")
        require(valid_id(key) and isinstance(prompt,str) and 0<len(prompt.strip())<=5000,400,"invalid key or prompt")
        require(type(duration)==int and 4<=duration<=30,400,"duration must be 4–30 seconds")
        require(mode in ("fixture","generation"),400,"invalid mode"); require(d.get("aspect","9:16") in ("9:16","16:9","1:1","4:3","3:4","21:9"),400,"invalid aspect")
        spec={k:v for k,v in d.items() if k!="idempotency_key"}; spec.setdefault("aspect","9:16")
        fingerprint=digest(canonical(spec).encode())
        with self.connect() as c:
            c.execute("BEGIN IMMEDIATE")
            existing=c.execute("SELECT jobs.* FROM jobs LEFT JOIN aliases ON jobs.id=aliases.job WHERE jobs.idem=? OR aliases.idem=?",(key,key)).fetchone()
            if existing:
                require(existing["fingerprint"]==fingerprint,409,"idempotency key reused for different content")
                c.commit(); return self.view(existing)
            duplicate=c.execute("SELECT * FROM jobs WHERE fingerprint=?",(fingerprint,)).fetchone()
            if duplicate:
                c.execute("INSERT INTO aliases(idem,job) VALUES(?,?)",(key,duplicate["id"])); c.commit(); return self.view(duplicate)
            if "parent_id" in spec:
                require(valid_id(spec["parent_id"]),400,"invalid parent")
                parent=self.get(c,spec["parent_id"]); require(parent["state"]=="complete",409,"parent not complete")
            j=secrets.token_hex(16); state="queued" if mode=="fixture" else "held_no_credit_authorization"
            c.execute("INSERT INTO jobs(id,idem,fingerprint,spec,state,created) VALUES(?,?,?,?,?,?)",(j,key,fingerprint,canonical(spec),state,int(time.time())))
            self.event(c,j,state,0); c.commit(); return self.view(self.get(c,j))
    def inbox(self):
        with self.connect() as c:
            return [self.view(r) for r in c.execute("SELECT * FROM jobs WHERE state='queued' ORDER BY created,id LIMIT 100")]
    def status(self,j):
        with self.connect() as c: return self.view(self.get(c,j))
    def transition(self,j,rev,to,note=None):
        require(type(rev)==int and isinstance(to,str),400,"revision and state required")
        require(note is None or isinstance(note,str) and len(note)<=2000,400,"invalid note")
        with self.connect() as c:
            c.execute("BEGIN IMMEDIATE"); r=self.get(c,j)
            require(rev==r["rev"],409,"stale revision")
            allowed={"queued":{"claimed"},"claimed":{"running","failed","submission_unknown"},"running":{"failed","submission_unknown"}}
            require(to in allowed.get(r["state"],set()),409,"transition forbidden")
            c.execute("UPDATE jobs SET state=?,rev=?,note=? WHERE id=?",(to,rev+1,note,j))
            self.event(c,j,to,rev+1); c.commit(); return self.view(self.get(c,j))
    def upload(self,j,rev,body):
        require(0<len(body)<=MAX_MEDIA,413,"invalid media size")
        sha=digest(body)
        with self.connect() as c:
            c.execute("BEGIN IMMEDIATE"); r=self.get(c,j)
            if r["state"]=="complete" and r["artifact"] and json.loads(r["artifact"])["sha256"]==sha:
                c.commit(); return self.view(r)
            require(r["rev"]==rev and r["state"]=="running",409,"job must be running at current revision")
            with tempfile.NamedTemporaryFile(dir=self.root,suffix=".mp4",delete=False) as f:
                temp=Path(f.name); f.write(body)
            try:
                meta=probe(temp); spec=json.loads(r["spec"])
                require(abs(meta["duration"]-spec["duration"])<=0.15,422,"duration differs from request")
                a,b=map(int,spec["aspect"].split(":")); require(abs(meta["width"]/meta["height"]-a/b)<0.02,422,"aspect differs from request")
                filename=sha+".mp4"; target=self.root/filename
                if target.exists(): require(digest(target.read_bytes())==sha,500,"storage collision")
                else: temp.replace(target)
                artifact={"sha256":sha,"bytes":len(body),**meta}
                c.execute("UPDATE jobs SET state='complete',rev=?,artifact=? WHERE id=?",(rev+1,canonical(artifact),j))
                self.event(c,j,"complete",rev+1); c.commit(); return self.view(self.get(c,j))
            finally: temp.unlink(missing_ok=True)
    def artifact(self,j):
        r=self.status(j); require(r["state"]=="complete" and r["artifact"],409,"artifact unavailable")
        a=r["artifact"]; data=(self.root/(a["sha256"]+".mp4")).read_bytes()
        require(digest(data)==a["sha256"],500,"artifact integrity failure"); return data,a

def handler(bridge,tokens):
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*_): pass  # no prompt, credentials, or request body in logs
        def respond(self,status,data,mime="application/json"):
            b=data if isinstance(data,bytes) else canonical(data).encode()
            self.send_response(status); self.send_header("Content-Type",mime);self.send_header("Content-Length",str(len(b)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(b)
        def role(self):
            auth=self.headers.get("Authorization",""); roles=[r for r,t in tokens.items() if hmac.compare_digest(auth,"Bearer "+t)]
            require(len(roles)==1,401,"unauthorized"); return roles[0]
        def body(self,limit):
            require(not self.headers.get("Transfer-Encoding"),400,"chunked upload unsupported")
            try: n=int(self.headers.get("Content-Length","-1"))
            except ValueError: raise Problem(400,"invalid content length")
            require(0<=n<=limit,413,"invalid content length"); data=self.rfile.read(n); require(len(data)==n,400,"truncated request");return data
        def payload(self):
            try: return json.loads(self.body(32000))
            except (ValueError,UnicodeError): raise Problem(400,"invalid JSON")
        def route(self):
            role=self.role(); p=self.path.strip("/").split("/")
            if self.command=="POST" and p==["v1","jobs"]:
                require(role=="director",403,"director only");return self.respond(200,bridge.submit(self.payload()))
            if self.command=="GET" and p==["v1","inbox"]:
                require(role=="muse",403,"muse only");return self.respond(200,bridge.inbox())
            require(len(p) in (3,4) and p[:2]==["v1","jobs"] and valid_id(p[2]),404,"unknown route")
            j=p[2]
            if self.command=="GET" and len(p)==3: return self.respond(200,bridge.status(j))
            require(len(p)==4,404,"unknown route")
            if self.command=="POST" and p[3]=="state":
                require(role=="muse",403,"muse only");d=self.payload()
                require(isinstance(d,dict),400,"invalid state")
                return self.respond(200,bridge.transition(j,d.get("rev"),d.get("state"),d.get("note")))
            if p[3]=="artifact":
                if self.command=="PUT":
                    require(role=="muse",403,"muse only")
                    try: rev=int(self.headers.get("X-Job-Revision","-1"))
                    except ValueError: raise Problem(400,"invalid revision")
                    return self.respond(200,bridge.upload(j,rev,self.body(MAX_MEDIA)))
                if self.command=="GET":
                    data,_=bridge.artifact(j); return self.respond(200,data,"video/mp4")
            raise Problem(404,"unknown route")
        def dispatch(self):
            self.connection.settimeout(35)
            try: self.route()
            except Problem as e: self.respond(e.status,{"error":e.reason})
            except Exception: self.respond(500,{"error":"internal error; reconcile before retry"})
        do_GET=do_POST=do_PUT=dispatch
    return Handler

def serve(root,port,tokens):
    require(set(tokens)=={"director","muse"} and all(isinstance(t,str) and len(t)>=32 and t.isascii() for t in tokens.values()) and len(set(tokens.values()))==2,500,"distinct strong tokens required")
    return ThreadingHTTPServer(("127.0.0.1",port),handler(Bridge(root),tokens))

if __name__=="__main__":
    os.umask(0o077)
    tokens={r:os.environ.get("SUES_BRIDGE_"+r.upper()+"_TOKEN","") for r in ("director","muse")}
    server=serve(sys.argv[1],int(sys.argv[2]) if len(sys.argv)>2 else 8787,tokens)
    print("SUES Muse Bridge loopback ready",flush=True); server.serve_forever()
