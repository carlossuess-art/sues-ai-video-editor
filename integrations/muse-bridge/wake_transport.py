"""Staging-only wake transport over the existing zero-credit Bridge.
Listen on loopback; a separately approved gateway handles TLS and remote identity.
The only anonymous route is a fixture-only opaque change signal. Never expose
this server's port or production task metadata publicly.
"""
import base64, datetime, hashlib, hmac, http.client, ipaddress, json, os, re
import secrets, socket, ssl, threading, time
from urllib.parse import urlsplit
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from bridge import Bridge, Problem, canonical, require, valid_id

EVENT = "bridge.job.updated"
MUSE_STATES = ("claimed", "running", "complete", "failed", "submission_unknown")

def iso(ts):
    return datetime.datetime.fromtimestamp(ts, datetime.timezone.utc).isoformat()

def sign(secret, event_id, ts, body):
    key = base64.b64decode(secret.removeprefix("whsec_"), validate=True)
    if not secret.startswith("whsec_") or not 24 <= len(key) <= 64:
        raise ValueError("invalid signing secret")
    mac = hmac.new(key, f"{event_id}.{ts}.".encode()+body, hashlib.sha256).digest()
    return "v1,"+base64.b64encode(mac).decode()

def checked_url(url, hosts):
    u=urlsplit(url)
    require(u.scheme=="https" and u.hostname in hosts and u.port in (None,443)
        and not (u.username or u.password or u.fragment) and len(url)<2048,
        400,"callback destination not approved")
    return u

def deliver(url, hosts, body, headers):
    """No redirects, DNS resolved once and pinned for TLS connection."""
    u=checked_url(url,hosts)
    addresses=socket.getaddrinfo(u.hostname,443,type=socket.SOCK_STREAM)
    require(addresses and all(ipaddress.ip_address(a[4][0]).is_global for a in addresses),
            400,"callback address not public")
    class Pinned(http.client.HTTPSConnection):
        def connect(self):
            raw=socket.create_connection((addresses[0][4][0],443), timeout=5)
            self.sock=self._context.wrap_socket(raw,server_hostname=self.host)
    conn=Pinned(u.hostname,443,timeout=8,context=ssl.create_default_context())
    try:
        conn.request("POST",u.path+("?" + u.query if u.query else "") or "/",body,headers)
        r=conn.getresponse(); data=r.read(16385)
        if r.status in (410,413):raise PermanentDeliveryError()
        require(200<=r.status<300 and len(data)<=16384,502,"callback rejected")
        return data
    finally:
        conn.close()

class PermanentDeliveryError(Exception): pass

class Wake:
    def __init__(self, bridge, beacon_key, callback_hosts=(), transport=deliver):
        self.b=bridge;self.key=beacon_key;self.hosts=set(callback_hosts);self.transport=transport
        require(isinstance(beacon_key,bytes) and len(beacon_key)>=32,500,"strong beacon key required")
        with bridge.connect() as c:
            c.executescript("""CREATE TABLE IF NOT EXISTS wake_subs(
              id TEXT PRIMARY KEY, url TEXT NOT NULL, secret TEXT NOT NULL,
              expires INTEGER NOT NULL, cursor INTEGER NOT NULL, attempts INTEGER DEFAULT 0,
              retry_at INTEGER DEFAULT 0);
            """)
    def beacon(self):
        # Only synthetic fixtures; held generation and state updates must not
        # change the public signal. Reconcile from authenticated queue on wake.
        with self.b.connect() as c:
            n=c.execute("""SELECT COALESCE(MAX(e.seq),0) FROM events e JOIN jobs j ON e.job=j.id
               WHERE e.state='queued' AND json_extract(j.spec,'$.mode')='fixture'""").fetchone()[0]
        return {"version":hmac.new(self.key,str(n).encode(),hashlib.sha256).hexdigest()}
    def definition(self):
        return {"events":[{"name":EVENT,"description":"An existing zero-credit fixture job changed state.",
            "delivery":["webhook"],"inputSchema":{"type":"object","properties":{},"additionalProperties":False},
            "payloadSchema":{"type":"object","properties":{"job_id":{"type":"string"},
                "revision":{"type":"integer"},"state":{"type":"string"}},
                "required":["job_id","revision","state"],"additionalProperties":False}}]}
    def post(self,url,secret,sub,eventid,obj):
        body=canonical(obj).encode(); ts=str(int(time.time()))
        headers={"Content-Type":"application/json","webhook-id":eventid,
           "webhook-timestamp":ts,"webhook-signature":sign(secret,eventid,ts,body),
           "X-MCP-Subscription-Id":sub}
        return self.transport(url,self.hosts,body,headers)
    def subscribe(self,p):
        require(p.get("name")==EVENT and p.get("arguments",{})=={} and p.get("cursor") is None,400,"invalid event subscription")
        d=p.get("delivery",{});require(d.get("mode")=="webhook",400,"webhook required")
        url=d.get("url",""); secret=d.get("secret","")
        checked_url(url,self.hosts);sign(secret,"validation","0",b"")
        sid="sub_"+hashlib.sha256(("director:"+EVENT+":"+url).encode()).hexdigest()[:32]
        challenge=secrets.token_urlsafe(24)
        echo=self.post(url,secret,sid,"verify_"+secrets.token_hex(16),{"type":"verification","challenge":challenge})
        require(hmac.compare_digest(str(json.loads(echo).get("challenge","")),challenge),400,"callback verification failed")
        ttl=p.get("ttlMs",86400000)
        require(ttl is None or (type(ttl)==int and ttl>0),400,"invalid TTL")
        expires=int(time.time())+min(86400,(ttl+999)//1000 if ttl is not None else 86400)
        with self.b.connect() as c:
            c.execute("BEGIN IMMEDIATE")
            cursor=c.execute("SELECT COALESCE(MAX(seq),0) FROM events").fetchone()[0]
            c.execute("""INSERT INTO wake_subs(id,url,secret,expires,cursor) VALUES(?,?,?,?,?)
               ON CONFLICT(id) DO UPDATE SET secret=excluded.secret,expires=excluded.expires""",
               (sid,url,secret,expires,cursor))
            c.commit()
        return {"id":sid,"refreshBefore":iso(expires),"cursor":None,"truncated":False}
    def unsubscribe(self,p):
        require(p.get("name")==EVENT and p.get("arguments",{})=={},400,"invalid event")
        d=p.get("delivery",{});require(d.get("mode")=="webhook",400,"webhook required")
        url=d.get("url","");checked_url(url,self.hosts)
        sid="sub_"+hashlib.sha256(("director:"+EVENT+":"+url).encode()).hexdigest()[:32]
        with self.b.connect() as c:c.execute("DELETE FROM wake_subs WHERE id=?",(sid,))
        return {}
    def pump(self):
        """One worker per service. At-least-once retries preserve event IDs."""
        with self.b.connect() as c:
            subs=c.execute("SELECT * FROM wake_subs WHERE expires>? AND retry_at<=?",(int(time.time()),int(time.time()))).fetchall()
        for sub in subs:
            with self.b.connect() as c:
                e=c.execute("""SELECT e.* FROM events e JOIN jobs j ON j.id=e.job WHERE e.seq>?
                    AND e.state IN ('claimed','running','complete','failed','submission_unknown')
                    AND json_extract(j.spec,'$.mode')='fixture' ORDER BY e.seq LIMIT 1""",(sub["cursor"],)).fetchone()
            if e is None:continue
            eid="evt_"+hashlib.sha256((sub["id"]+":"+str(e["seq"])).encode()).hexdigest()[:32]
            obj={"eventId":eid,"name":EVENT,"timestamp":iso(e["stamp"]),
                 "data":{"job_id":e["job"],"revision":e["rev"],"state":e["state"]},"cursor":None}
            try:self.post(sub["url"],sub["secret"],sub["id"],eid,obj)
            except PermanentDeliveryError:
                with self.b.connect() as c:c.execute("DELETE FROM wake_subs WHERE id=?",(sub["id"],))
                continue
            except Exception:
                if sub["attempts"]>=7:
                    with self.b.connect() as c:c.execute("UPDATE wake_subs SET expires=0 WHERE id=?",(sub["id"],))
                    continue
                with self.b.connect() as c:c.execute("UPDATE wake_subs SET attempts=attempts+1,retry_at=? WHERE id=? AND cursor=?",
                    (int(time.time())+min(300,2**min(sub["attempts"]+1,8)),sub["id"],sub["cursor"]))
                continue
            with self.b.connect() as c:c.execute("UPDATE wake_subs SET cursor=?,attempts=0,retry_at=0 WHERE id=? AND cursor=?",
                (e["seq"],sub["id"],sub["cursor"]))
def catalog(bridge, role):
    def item(name,desc,props,required,fn):
        return name, ({"name":name,"description":desc,"inputSchema":{"type":"object","properties":props,"required":required,"additionalProperties":False}}, fn)
    s={"type":"string"};i={"type":"integer"}
    items=[item("bridge_status","Read job from private register.",{"id":s},["id"],lambda a:bridge.status(a["id"]))]
    if role=="director":
        items.append(item("bridge_submit","Queue test fixture; paid generation stays held.",
          {"idempotency_key":s,"prompt":s,"duration":i,"mode":{"enum":["fixture","generation"]},"aspect":s,"parent_id":s},
          ["idempotency_key","prompt","duration","mode"],bridge.submit))
    else:
        items.extend([item("bridge_inbox","Read pending zero-credit fixtures.",{},[],lambda a:bridge.inbox()),
           item("bridge_state","Claim or update an existing fixture at current revision.",{"id":s,"rev":i,"state":s,"note":s},["id","rev","state"],
              lambda a:bridge.transition(a["id"],a["rev"],a["state"],a.get("note")))])
    return dict(items)
def rpc(w,role,req):
    require(isinstance(req,dict) and req.get("jsonrpc")=="2.0",400,"invalid JSON-RPC")
    m=req.get("method");p=req.get("params",{});require(isinstance(p,dict),400,"invalid params")
    if m=="initialize":
        return {"protocolVersion":"2025-03-26","capabilities":{"tools":{},**({"events":{}} if role=="director" else {})},
            "serverInfo":{"name":"sues-muse-wake","version":"0.2.0"}}
    if m=="ping":return {}
    tools=catalog(w.b,role)
    if m=="tools/list":return {"tools":[v[0] for v in tools.values()]}
    if m=="tools/call":
        name=p.get("name"); require(name in tools,403,"tool unavailable for role")
        args=p.get("arguments",{});sch,fn=tools[name]
        require(isinstance(args,dict) and set(args)<=set(sch["inputSchema"]["properties"]) and set(sch["inputSchema"]["required"])<=set(args),400,"invalid arguments")
        val=fn(args);return {"content":[{"type":"text","text":canonical(val)}]}
    require(role=="director",403,"events director only")
    if m=="events/list":return w.definition()
    if m=="events/subscribe":return w.subscribe(p)
    if m=="events/unsubscribe":return w.unsubscribe(p)
    raise Problem(404,"method unavailable")
def server(w,tokens,port=0):
    require(set(tokens)=={"director","muse"} and all(isinstance(t,str) and len(t)>=32 and t.isascii() for t in tokens.values()) and len(set(tokens.values()))==2,500,"distinct strong tokens required")
    class H(BaseHTTPRequestHandler):
        def log_message(self,*a):pass
        def respond(self,status,result=None):
            data=b"" if result is None else canonical(result).encode()
            self.send_response(status);self.send_header("Content-Type","application/json")
            self.send_header("Content-Length",str(len(data)));self.send_header("Cache-Control","no-store");self.end_headers();self.wfile.write(data)
        def do_GET(self):
            if self.path=="/beacon":self.respond(200,w.beacon())
            else:self.respond(405,{"error":"GET not supported"})
        def do_POST(self):
            self.connection.settimeout(10); ident=None
            try:
                require(self.path=="/mcp",404,"unknown route")
                a=self.headers.get("Authorization","");roles=[r for r,t in tokens.items() if hmac.compare_digest(a,"Bearer "+t)]
                require(len(roles)==1,401,"unauthorized")
                require(not self.headers.get("Transfer-Encoding"),400,"chunked unsupported")
                n=int(self.headers.get("Content-Length","-1"));require(0<n<=32768,413,"invalid length")
                req=json.loads(self.rfile.read(n));ident=req.get("id")
                if ident is None:self.respond(202);return
                val=rpc(w,roles[0],req);self.respond(200,{"jsonrpc":"2.0","id":ident,"result":val})
            except Problem as e:self.respond(e.status if ident is None else 200,{"jsonrpc":"2.0","id":ident,"error":{"code":-32000,"message":e.reason}})
            except Exception:self.respond(400,{"jsonrpc":"2.0","id":ident,"error":{"code":-32602,"message":"invalid request"}})
    return ThreadingHTTPServer(("127.0.0.1",port),H)
if __name__=="__main__":
    import sys
    os.umask(0o077)
    tokens={r:os.environ.get("SUES_BRIDGE_"+r.upper()+"_TOKEN","") for r in ("director","muse")}
    w=Wake(Bridge(sys.argv[1]),bytes.fromhex(os.environ["SUES_BRIDGE_BEACON_KEY"]),os.environ.get("SUES_BRIDGE_CALLBACK_HOSTS","").split(","))
    httpd=server(w,tokens,int(sys.argv[2]))
    stop=threading.Event()
    def worker():
        while not stop.wait(1):
            try:w.pump()
            except Exception:pass # private reconciliation needed, no secret logs
    threading.Thread(target=worker,daemon=True).start()
    try:httpd.serve_forever()
    finally:stop.set();httpd.server_close()
