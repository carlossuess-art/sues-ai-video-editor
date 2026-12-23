"""One real native MCP import into a newly-created disposable FableCut project.

Never accepts a production project or an existing data dir. No network calls.
"""
import argparse, hashlib, json, os, select, subprocess, tempfile
from pathlib import Path
from bridge import probe

def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def intake(media, server, sandbox_parent):
    media,server,sandbox_parent=map(lambda x:Path(x).resolve(),(media,server,sandbox_parent))
    if server.name!="mcp-server.js" or not server.is_file(): raise ValueError("native MCP server file required")
    if not sandbox_parent.is_dir(): raise ValueError("sandbox parent must exist")
    data=Path(tempfile.mkdtemp(prefix="muse-fablecut-qa-",dir=sandbox_parent))
    (data/"ISOLATED_NOT_PRODUCTION.txt").write_text("Disposable synthetic media intake only. Do not publish.")
    meta=probe(media); original=sha(media)
    (data/"project.json").write_text(json.dumps({"name":"SUES Muse Bridge isolated QA","width":meta["width"],"height":meta["height"],"fps":24,"revision":0,"media":[],"clips":[]}))
    # No inherited service secrets or production configuration.
    env={"PATH":os.environ.get("PATH","/usr/bin:/bin"),"HOME":str(data),"FABLECUT_DATA_DIR":str(data),"FABLECUT_PORT":"17943","HOST":"127.0.0.1"}
    p=subprocess.Popen(["node",str(server)],env=env,stdin=subprocess.PIPE,stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,text=True,bufsize=1,cwd=server.parent)
    counter=0
    def rpc(method,params=None,notification=False):
        nonlocal counter
        counter+=1; q={"jsonrpc":"2.0","method":method,"params":params or {}}
        if not notification:q["id"]=counter
        p.stdin.write(json.dumps(q)+"\n");p.stdin.flush()
        if notification:return
        while True:
            if not select.select([p.stdout],[],[],25)[0]:raise TimeoutError("native MCP timeout; reconcile sandbox, no repeat import")
            line=p.stdout.readline()
            if not line:raise RuntimeError("native MCP exited")
            r=json.loads(line)
            if r.get("id")!=counter:continue
            if "error" in r:raise RuntimeError("native MCP returned error")
            return r["result"]
    def tool(name,args):
        r=rpc("tools/call",{"name":name,"arguments":args})
        if r.get("isError"):raise RuntimeError("native MCP tool failed: "+name)
        return next(x["text"] for x in r["content"] if x["type"]=="text")
    try:
        init=rpc("initialize",{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"sues-muse-bridge-qa","version":"0.1"}})
        if init.get("serverInfo",{}).get("name")!="fablecut":raise RuntimeError("wrong MCP server")
        rpc("notifications/initialized",notification=True)
        before=json.loads(tool("fablecut_get_project",{}))
        if before.get("media") or before.get("clips"):raise RuntimeError("expected completely blank QA project")
        result=tool("fablecut_import_media",{"path":str(media)})
        prefix="Imported → ";line=result.splitlines()[0]
        if not line.startswith(prefix):raise RuntimeError("unrecognized import acknowledgement")
        item=json.loads(line[len(prefix):]); after=json.loads(tool("fablecut_get_project",{}))
        if len(after.get("media",[]))!=1 or after.get("clips") or after["media"][0]["id"]!=item["id"]:raise RuntimeError("readback mismatch")
        if not item["src"].startswith("/media/"):raise RuntimeError("unexpected media source")
        actual=data/"media"/Path(item["src"]).name
        if not actual.is_file() or sha(actual)!=original:raise RuntimeError("imported bytes mismatch")
        receipt={"state":"ISOLATED_NATIVE_MEDIA_IMPORTED","sha256":original,"bytes":media.stat().st_size,"revision":after.get("revision"),"media_id":item["id"],"production_changed":False,"published":False}
        (data/"receipt.json").write_text(json.dumps(receipt,indent=2))
        return receipt
    finally:
        if p.poll() is None:p.terminate()
        try:p.wait(timeout=3)
        except subprocess.TimeoutExpired:p.kill();p.wait()

if __name__=="__main__":
    os.umask(0o077);a=argparse.ArgumentParser()
    a.add_argument("mp4");a.add_argument("mcp_server");a.add_argument("sandbox_parent")
    args=a.parse_args();print(json.dumps(intake(args.mp4,args.mcp_server,args.sandbox_parent),indent=2))
