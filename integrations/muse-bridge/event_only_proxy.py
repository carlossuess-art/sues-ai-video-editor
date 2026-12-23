"""Private, read-only MCP Events adapter for a tenant-scoped Secure MCP Tunnel.

Runs in the same private network namespace as the existing bridge. The
upstream director role never crosses the tunnel. This adapter cannot enqueue,
read prompts, retrieve assets or change jobs. Native event subscriptions are
limited to the fixture-only event defined by wake_transport; all callback
validation, signing, expiry, retry and dedupe are still done upstream.
"""
import hmac
import json
import os
import http.client
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

MAX_BODY=32768
MAX_RESPONSE=65536
EVENT_METHODS={"events/list","events/subscribe","events/unsubscribe"}
INFO={"name":"sues-muse-event-only","version":"0.1.0"}
TOOL={"name":"bridge_event_health","description":"Read-only connectivity check for the private fixture event relay.",
      "inputSchema":{"type":"object","properties":{},"additionalProperties":False},
      "annotations":{"readOnlyHint":True,"destructiveHint":False,"openWorldHint":False}}

def rpc(req, forward):
    if not isinstance(req,dict) or req.get("jsonrpc")!="2.0":
        return {"jsonrpc":"2.0","id":None,"error":{"code":-32600,"message":"invalid request"}}
    ident=req.get("id")
    method=req.get("method")
    params=req.get("params",{})
    def result(v):return {"jsonrpc":"2.0","id":ident,"result":v}
    def error(code, message):return {"jsonrpc":"2.0","id":ident,"error":{"code":code,"message":message}}
    if not isinstance(method,str) or not isinstance(params,dict):return error(-32602,"invalid method or params")
    if ident is None:
        return None if method=="notifications/initialized" else error(-32600,"request ID required")
    if method=="initialize":
        return result({"protocolVersion":"2025-03-26","capabilities":{"tools":{},"events":{}},"serverInfo":INFO})
    if method=="server/discover":
        return result({"resultType":"complete","supportedVersions":["2026-07-28"],"capabilities":{"tools":{},"events":{}}})
    if method=="ping":return result({})
    if method=="tools/list":return result({"tools":[TOOL]})
    if method=="tools/call":
        if params=={"name":TOOL["name"],"arguments":{}} or params=={"name":TOOL["name"]}:
            try:
                reply=forward({"jsonrpc":"2.0","id":ident,"method":"events/list","params":{}})
                ok="result" in reply and bool(reply["result"].get("events"))
            except Exception:ok=False
            return result({"content":[{"type":"text","text":json.dumps({"reachable":ok,"fixture_only":True})}],"isError":not ok})
        return error(-32601,"tool unavailable on event relay")
    if method in EVENT_METHODS:
        try:return forward(req)
        except Exception:return error(-32000,"private bridge unavailable")
    return error(-32601,"method unavailable on event relay")

def make_server(upstream_port, director_token, ingress_token, port=0):
    if not (isinstance(upstream_port,int) and 1<=upstream_port<=65535):raise ValueError("invalid upstream port")
    if not all(isinstance(t,str) and len(t)>=32 and t.isascii() for t in (director_token,ingress_token)) or director_token==ingress_token:
        raise ValueError("distinct strong credentials required")
    def forward(req):
        data=json.dumps(req,separators=(",",":")).encode()
        if len(data)>MAX_BODY:raise ValueError("body too large")
        conn=http.client.HTTPConnection("127.0.0.1",upstream_port,timeout=12)
        try:
            conn.request("POST","/mcp",data,{"Authorization":"Bearer "+director_token,"Content-Type":"application/json"})
            res=conn.getresponse();body=res.read(MAX_RESPONSE+1)
            if res.status!=200 or len(body)>MAX_RESPONSE:raise ValueError("invalid upstream response")
            reply=json.loads(body)
            if not isinstance(reply,dict) or reply.get("id")!=req["id"] or reply.get("jsonrpc")!="2.0":raise ValueError("invalid RPC response")
            return reply
        finally:conn.close()
    class Handler(BaseHTTPRequestHandler):
        def log_message(self,*a):pass
        def respond(self,status,payload=None):
            data=b"" if payload is None else json.dumps(payload,separators=(",",":")).encode()
            self.send_response(status);self.send_header("Content-Type","application/json")
            self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(data)))
            self.end_headers();self.wfile.write(data)
        def do_GET(self):self.respond(405)
        def do_POST(self):
            self.connection.settimeout(10)
            if self.path!="/mcp":return self.respond(404)
            if not hmac.compare_digest(self.headers.get("Authorization",""),"Bearer "+ingress_token):
                return self.respond(401)
            if self.headers.get("Transfer-Encoding"):return self.respond(400)
            try:
                n=int(self.headers.get("Content-Length","-1"))
                if not 0<n<=MAX_BODY:return self.respond(413)
                body=self.rfile.read(n)
                if len(body)!=n:return self.respond(400)
                reply=rpc(json.loads(body),forward)
            except Exception:return self.respond(400)
            return self.respond(202 if reply is None else 200,reply)
    return ThreadingHTTPServer(("127.0.0.1",port),Handler)

if __name__=="__main__":
    os.umask(0o077)
    server=make_server(int(os.environ["SUES_BRIDGE_UPSTREAM_PORT"]),
                       os.environ["SUES_BRIDGE_DIRECTOR_TOKEN"],
                       os.environ["SUES_EVENT_ONLY_TOKEN"],
                       int(os.environ.get("SUES_EVENT_ONLY_PORT","3949")))
    try:server.serve_forever()
    finally:server.server_close()
