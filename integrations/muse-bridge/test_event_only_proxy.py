import json,secrets,tempfile,threading,unittest,base64
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from bridge import Bridge
from wake_transport import Wake,EVENT,server
from event_only_proxy import make_server

class PrivateEventTests(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory()
        self.tokens={r:secrets.token_hex(32) for r in ("director","muse")}
        self.ingress=secrets.token_hex(32)
        self.received=[]
        self.secret="whsec_"+base64.b64encode(secrets.token_bytes(32)).decode()
        def fake(url,hosts,body,headers):
            obj=json.loads(body)
            if obj.get("type")=="verification":return json.dumps({"challenge":obj["challenge"]}).encode()
            self.received.append(obj);return b"{}"
        self.bridge=Bridge(self.tmp.name)
        self.w=Wake(self.bridge,secrets.token_bytes(32),["callback.example.com"],fake)
        self.up=server(self.w,self.tokens)
        self.edge=make_server(self.up.server_port,self.tokens["director"],self.ingress)
        for s in (self.up,self.edge):threading.Thread(target=s.serve_forever,daemon=True).start()
    def tearDown(self):
        for s in (self.edge,self.up):s.shutdown();s.server_close()
        self.tmp.cleanup()
    def request(self,method,params=None,token=None):
        data=json.dumps({"jsonrpc":"2.0","id":1,"method":method,"params":params or {}}).encode()
        with urlopen(Request(f"http://127.0.0.1:{self.edge.server_port}/mcp",data=data,
                      headers={"Authorization":"Bearer "+(self.ingress if token is None else token),"Content-Type":"application/json"}),timeout=10) as r:return json.load(r)
    def test_auth_isolated(self):
        for token in ("bad",self.tokens["director"],self.tokens["muse"]):
            with self.assertRaises(HTTPError) as e:self.request("tools/list",token=token)
            self.assertEqual(e.exception.code,401)
    def test_no_write_or_read_job(self):
        methods=self.request("tools/list")["result"]["tools"]
        self.assertEqual([x["name"] for x in methods],["bridge_event_health"])
        for name in ("bridge_submit","bridge_status","bridge_inbox","bridge_state","bridge_artifact"):
            self.assertEqual(self.request("tools/call",{"name":name,"arguments":{}})["error"]["code"],-32601)
        self.assertTrue(json.loads(self.request("tools/call",{"name":"bridge_event_health","arguments":{}})["result"]["content"][0]["text"])["reachable"])
    def test_native_events_roundtrip_no_prompts(self):
        self.assertIn("events",self.request("initialize")["result"]["capabilities"])
        self.assertIn("events",self.request("server/discover")["result"]["capabilities"])
        self.assertEqual(self.request("events/list")["result"]["events"][0]["name"],EVENT)
        params={"name":EVENT,"arguments":{},"delivery":{"mode":"webhook","url":"https://callback.example.com/events","secret":self.secret},"cursor":None}
        self.assertEqual(self.request("events/subscribe",params)["result"]["id"],self.request("events/subscribe",params)["result"]["id"])
        job=self.bridge.submit({"idempotency_key":"edge-fixture","duration":4,"mode":"fixture","prompt":"PRIVATE_SYNTHETIC_TEXT"})
        self.bridge.transition(job["id"],0,"claimed")
        self.w.pump();self.w.pump()
        self.assertEqual(len(self.received),1)
        self.assertNotIn("PRIVATE_SYNTHETIC_TEXT",json.dumps(self.received))
        self.assertEqual(self.received[0]["data"],{"job_id":job["id"],"state":"claimed","revision":1})
        self.assertIn("result",self.request("events/unsubscribe",params))
        self.bridge.transition(job["id"],1,"running");self.w.pump();self.assertEqual(len(self.received),1)
    def test_block_arbitrary_callback(self):
        params={"name":EVENT,"arguments":{},"delivery":{"mode":"webhook","url":"https://unapproved.example.com/events","secret":self.secret},"cursor":None}
        self.assertIn("error",self.request("events/subscribe",params))
        with self.bridge.connect() as c:self.assertEqual(c.execute("SELECT COUNT(*) FROM wake_subs").fetchone()[0],0)

if __name__=="__main__":unittest.main(verbosity=2)
