"""Small stdio MCP transport for an already authorized local program.
No shell, model execution, arbitrary paths or network destinations.
The embedding gateway must separately authenticate remote peers.
"""
import json, os, sys
from bridge import Bridge, Problem

ROLE=os.environ.get("SUES_BRIDGE_ROLE","")
if __name__=="__main__":
    if ROLE not in ("director","muse"):raise SystemExit("valid SUES_BRIDGE_ROLE required")
    os.umask(0o077); bridge=Bridge(sys.argv[1])
    def define(name,desc,props,required):
        return {"name":name,"description":desc,"inputSchema":{"type":"object","properties":props,"required":required,"additionalProperties":False}}
    S={"type":"string"}; I={"type":"integer"}
    tools={
      "bridge_status":(define("bridge_status","Read one bridge job.",{"id":S},["id"]),lambda a:bridge.status(a["id"])),
      **({"bridge_submit":(define("bridge_submit","Queue an existing-asset or held generation job. Never spends credits.",{"idempotency_key":S,"prompt":S,"duration":I,"mode":{"enum":["fixture","generation"]},"aspect":S,"parent_id":S},["idempotency_key","prompt","duration","mode"]),bridge.submit)} if ROLE=="director" else {
      "bridge_inbox":(define("bridge_inbox","Read queued zero-credit jobs only.",{},[]), lambda a:bridge.inbox()),
      "bridge_state":(define("bridge_state","Claim or update an existing job; requires revision.",{"id":S,"rev":I,"state":S,"note":S},["id","rev","state"]),lambda a:bridge.transition(a["id"],a["rev"],a["state"],a.get("note")))
      })
    }
    for line in sys.stdin:
        ident=None
        try:
            q=json.loads(line); ident=q.get("id")
            if ident is None:continue
            method=q.get("method");p=q.get("params",{})
            if method=="initialize":result={"protocolVersion":"2025-11-25","capabilities":{"tools":{}},"serverInfo":{"name":"sues-muse-bridge","version":"0.1.0"}}
            elif method=="ping":result={}
            elif method=="tools/list":result={"tools":[x[0] for x in tools.values()]}
            elif method=="tools/call":
                name=p.get("name")
                if name not in tools:raise Problem(403,"tool unavailable for role")
                val=tools[name][1](p.get("arguments",{}));result={"content":[{"type":"text","text":json.dumps(val,ensure_ascii=False)}]}
            else:raise Problem(404,"method unavailable")
            out={"jsonrpc":"2.0","id":ident,"result":result}
        except Problem as e:out={"jsonrpc":"2.0","id":ident,"error":{"code":-32000,"message":e.reason}}
        except Exception:out={"jsonrpc":"2.0","id":ident,"error":{"code":-32602,"message":"invalid request"}}
        print(json.dumps(out),flush=True)
