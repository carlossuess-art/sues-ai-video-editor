"""Private, temporary Muse credential adapter. External credential stored only as SHA-256."""
import hashlib, hmac, http.server, json, os, re, urllib.request, urllib.error

def valid_key(header, expected):
    if not isinstance(header,str) or not header.startswith("Bearer "): return False
    key=header[7:]
    if not re.fullmatch(r"[a-f0-9]{64}",key):return False
    return hmac.compare_digest(hashlib.sha256(key.encode()).hexdigest(),expected)

def serve(expected,internal_token,port=3948,upstream="http://127.0.0.1:3946/mcp"):
    if not re.fullmatch(r"[a-f0-9]{64}",expected) or len(internal_token)<32:raise ValueError("invalid configuration")
    class Handler(http.server.BaseHTTPRequestHandler):
        def log_message(self,*a):pass
        def respond(self,status,payload=b""):
            self.send_response(status);self.send_header("Content-Type","application/json")
            self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(payload)));self.end_headers();self.wfile.write(payload)
        def do_GET(self):self.respond(405 if self.path=="/mcp" else 404)
        def do_POST(self):
            self.connection.settimeout(10)
            if self.path!="/mcp":return self.respond(404)
            if not valid_key(self.headers.get("Authorization",""),expected):return self.respond(401,b'{"error":"unauthorized"}')
            if self.headers.get("Transfer-Encoding"):return self.respond(400)
            try:n=int(self.headers.get("Content-Length","0"))
            except ValueError:return self.respond(400)
            if not 0<n<=32768:return self.respond(413)
            data=self.rfile.read(n)
            request=urllib.request.Request(upstream,data=data,headers={"Authorization":"Bearer "+internal_token,"Content-Type":"application/json"})
            try:
                with urllib.request.urlopen(request,timeout=10) as r:self.respond(r.status,r.read(262144))
            except urllib.error.HTTPError as e:self.respond(e.code,e.read(262144))
            except Exception:self.respond(502)
    return http.server.ThreadingHTTPServer(("127.0.0.1",port),Handler)

if __name__=="__main__":
    serve(os.environ["SUES_MUSE_EXTERNAL_SHA256"],os.environ["SUES_BRIDGE_MUSE_TOKEN"]).serve_forever()
