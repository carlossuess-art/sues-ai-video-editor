"""Dedicated staging beacon listener; never proxies arbitrary paths."""
import json,urllib.request
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
class H(BaseHTTPRequestHandler):
 def log_message(self,*a): pass
 def do_GET(self):
  if self.path not in ('/','/beacon'): self.send_error(404); return
  try:
   with urllib.request.urlopen('http://127.0.0.1:3946/beacon',timeout=2) as r: v=json.load(r)
   assert set(v)=={'version'} and len(v['version'])==64
   d=json.dumps(v).encode(); self.send_response(200);self.send_header('Content-Type','application/json');self.send_header('Cache-Control','no-store');self.send_header('Content-Length',str(len(d)));self.end_headers();self.wfile.write(d)
  except Exception: self.send_error(503)
 def do_POST(self): self.send_error(404)
if __name__ == '__main__': ThreadingHTTPServer(('127.0.0.1',3947),H).serve_forever()
