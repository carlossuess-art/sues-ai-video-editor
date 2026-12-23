import base64, hashlib, hmac, json, os, secrets, tempfile, threading, unittest
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from bridge import Bridge, Problem
from wake_transport import Wake, EVENT, server, sign, checked_url

class WakeTests(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.token={r:secrets.token_hex(32) for r in ("director","muse")}
        self.secret="whsec_"+base64.b64encode(secrets.token_bytes(32)).decode()
        self.events=[];self.fail=False;self.bad_challenge=False
        def transport(url, hosts, body, headers):
            msg=json.loads(body)
            self.assertEqual(headers["webhook-signature"],sign(self.secret,headers["webhook-id"],headers["webhook-timestamp"],body))
            if msg.get("type")=="verification":
                return json.dumps({"challenge":"bad" if self.bad_challenge else msg["challenge"]}).encode()
            self.events.append((msg,headers))
            if self.fail:raise TimeoutError()
            return b"{}"
        self.w=Wake(Bridge(self.temp.name),secrets.token_bytes(32),["callback.example.com"],transport)
        self.s=server(self.w,self.token)
        self.thread=threading.Thread(target=self.s.serve_forever,daemon=True);self.thread.start()
        self.url="http://127.0.0.1:"+str(self.s.server_port)
    def tearDown(self):
        self.s.shutdown();self.s.server_close();self.thread.join();self.temp.cleanup()
    def call(self,role,method,params={}):
        data=json.dumps({"jsonrpc":"2.0","id":1,"method":method,"params":params}).encode()
        with urlopen(Request(self.url+"/mcp",data=data,headers={"Authorization":"Bearer "+self.token[role],"Content-Type":"application/json"})) as r:return json.load(r)
    def beacon(self):
        with urlopen(self.url+"/beacon") as r:return json.load(r)
    def sub(self):
        return self.call("director","events/subscribe",{"name":EVENT,"arguments":{},"delivery":{"mode":"webhook","url":"https://callback.example.com/events","secret":self.secret},"cursor":None})
    def submit(self,mode="fixture",key="test"):
        r=self.call("director","tools/call",{"name":"bridge_submit","arguments":{"idempotency_key":key,"prompt":"synthetic pattern","duration":4,"mode":mode}})
        return json.loads(r["result"]["content"][0]["text"])
    def transition(self,j,rev,state):
        r=self.call("muse","tools/call",{"name":"bridge_state","arguments":{"id":j,"rev":rev,"state":state}})
        return r
    def test_roundtrip(self):
        caps=self.call("director","initialize")["result"]["capabilities"];self.assertIn("events",caps)
        self.assertNotIn("events",self.call("muse","initialize")["result"]["capabilities"])
        self.assertEqual(self.call("director","events/list")["result"]["events"][0]["name"],EVENT)
        self.assertIn("error",self.call("muse","events/list"))
        sub=self.sub()["result"];self.assertEqual(sub["id"],self.sub()["result"]["id"])
        old=self.beacon();job=self.submit()
        self.assertNotEqual(old,self.beacon()); signal=self.beacon()
        self.assertEqual(self.submit()["id"],job["id"]);self.assertEqual(signal,self.beacon())
        inbox=self.call("muse","tools/call",{"name":"bridge_inbox","arguments":{}});self.assertEqual(json.loads(inbox["result"]["content"][0]["text"])[0]["id"],job["id"])
        self.assertIn("result",self.transition(job["id"],0,"claimed"))
        self.assertEqual(signal,self.beacon())
        self.w.pump();self.assertEqual(len(self.events),1)
        self.assertEqual(self.events[0][0]["data"],{"job_id":job["id"],"revision":1,"state":"claimed"})
        self.w.pump();self.assertEqual(len(self.events),1)
        self.assertIn("result",self.call("director","events/unsubscribe",{"name":EVENT,"arguments":{},"delivery":{"mode":"webhook","url":"https://callback.example.com/events"}}))
        self.transition(job["id"],1,"running");self.w.pump();self.assertEqual(len(self.events),1)
    def test_no_spend_no_leak(self):
        old=self.beacon();job=self.submit("generation")
        self.assertEqual(job["state"],"held_no_credit_authorization");self.assertEqual(old,self.beacon())
        self.assertIn("error",self.transition(job["id"],0,"claimed"))
        self.assertEqual(list(old),["version"]);self.assertEqual(len(old["version"]),64)
        self.assertIn("error",self.call("muse","tools/call",{"name":"bridge_submit","arguments":{}}))
        self.assertIn("error",self.call("director","tools/call",{"name":"bridge_inbox","arguments":{}}))
        with self.assertRaises(HTTPError) as e:urlopen(Request(self.url+"/mcp",data=b"{}"))
        self.assertEqual(e.exception.code,401)
    def test_retry_stable_id(self):
        self.sub();job=self.submit();self.transition(job["id"],0,"claimed")
        self.fail=True;self.w.pump();self.assertEqual(len(self.events),1)
        with self.w.b.connect() as c:c.execute("UPDATE wake_subs SET retry_at=0")
        self.fail=False;self.w.pump()
        self.assertEqual(self.events[0][0]["eventId"],self.events[1][0]["eventId"])
        self.w.pump();self.assertEqual(len(self.events),2)
    def test_reject_callback_and_failed_challenge(self):
        self.bad_challenge=True;self.assertIn("error",self.sub())
        with self.w.b.connect() as c:self.assertEqual(c.execute("SELECT COUNT(*) FROM wake_subs").fetchone()[0],0)
        for url in ["http://callback.example.com","https://127.0.0.1","https://callback.example.com@evil.example","https://callback.example.com:8443"]:
            with self.assertRaises(Problem):checked_url(url,{"callback.example.com"})
if __name__=="__main__":unittest.main(verbosity=2)
