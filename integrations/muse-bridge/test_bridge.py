import concurrent.futures, hashlib, json, os, secrets, subprocess, tempfile, threading, unittest
from pathlib import Path
from urllib.request import Request,urlopen
from urllib.error import HTTPError
from bridge import serve,Bridge

class BridgeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        os.umask(0o077); cls.tmp=tempfile.TemporaryDirectory(); cls.root=Path(cls.tmp.name)
        cls.tokens={r:secrets.token_hex(32) for r in ("director","muse")}
        cls.server=serve(cls.root/"db",0,cls.tokens)
        cls.thread=threading.Thread(target=cls.server.serve_forever,daemon=True);cls.thread.start()
        cls.base="http://127.0.0.1:"+str(cls.server.server_port)
        cls.video=cls.root/"fixture.mp4"
        subprocess.run(["ffmpeg","-v","error","-f","lavfi","-i","testsrc2=size=180x320:rate=24","-t","4","-c:v","libx264","-pix_fmt","yuv420p","-threads","1",str(cls.video)],check=True)
    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown();cls.server.server_close();cls.thread.join();cls.tmp.cleanup()
    def call(self,method,path,role="director",data=None,rev=None):
        headers={"Authorization":"Bearer "+self.tokens.get(role,"bad")}
        if isinstance(data,dict): data=json.dumps(data).encode();headers["Content-Type"]="application/json"
        if rev is not None: headers["X-Job-Revision"]=str(rev)
        req=Request(self.base+path,data=data,headers=headers,method=method)
        try:
            with urlopen(req,timeout=10) as r:
                body=r.read();return r.status,body if r.headers.get_content_type()=="video/mp4" else json.loads(body)
        except HTTPError as e:return e.code,json.loads(e.read())
    def job(self,key,mode="fixture",**kw):
        return {"idempotency_key":key,"prompt":"Technical fixture "+key,"duration":4,"mode":mode,**kw}
    def start(self,key):
        status,j=self.call("POST","/v1/jobs",data=self.job(key));self.assertEqual(status,200)
        path="/v1/jobs/"+j["id"];self.assertEqual(self.call("POST",path+"/state","muse",{"rev":0,"state":"claimed"})[0],200)
        self.assertEqual(self.call("POST",path+"/state","muse",{"rev":1,"state":"running"})[0],200)
        return path
    def test_auth_and_roles(self):
        self.assertEqual(self.call("GET","/v1/inbox","bogus")[0],401)
        self.assertEqual(self.call("GET","/v1/inbox")[0],403)
        self.assertEqual(self.call("POST","/v1/jobs","muse",self.job("blocked"))[0],403)
    def test_paid_generation_is_held(self):
        st,j=self.call("POST","/v1/jobs",data=self.job("paid","generation"))
        self.assertEqual((st,j["state"]),(200,"held_no_credit_authorization"))
        self.assertNotIn(j["id"],[x["id"] for x in self.call("GET","/v1/inbox","muse")[1]])
        self.assertEqual(self.call("POST","/v1/jobs/"+j["id"]+"/state","muse",{"rev":0,"state":"claimed"})[0],409)
    def test_duplicate_and_conflict_concurrent(self):
        d=self.job("dedupe")
        with concurrent.futures.ThreadPoolExecutor(4) as p:
            jobs=list(p.map(lambda _:self.call("POST","/v1/jobs",data=d),range(8)))
        self.assertTrue(all(x[0]==200 for x in jobs))
        self.assertEqual(len({x[1]["id"] for x in jobs}),1)
        self.assertEqual(self.call("POST","/v1/jobs",data={**d,"duration":5})[0],409)
    def test_invalid_inputs(self):
        for d in [{**self.job("badDur"),"duration":31},
                  self.job("badAspect",aspect="junk"),{**self.job("badParent"),"parent_id":"missing"},
                  {**self.job("badCost"),"approved":True}]:
            self.assertIn(self.call("POST","/v1/jobs",data=d)[0],[400,404])
    def test_cas_and_ambiguous_submission(self):
        path=self.start("unknown")
        self.assertEqual(self.call("POST",path+"/state","muse",{"rev":1,"state":"failed"})[0],409)
        self.assertEqual(self.call("POST",path+"/state","muse",{"rev":2,"state":"submission_unknown"})[0],200)
        self.assertEqual(self.call("POST",path+"/state","muse",{"rev":3,"state":"claimed"})[0],409)
        reopened=Bridge(self.root/"db");self.assertEqual(reopened.status(path.split("/")[-1])["state"],"submission_unknown")
    def test_real_video_roundtrip_and_correction(self):
        path=self.start("video")
        self.assertEqual(self.call("PUT",path+"/artifact","muse",b"not a video",2)[0],422)
        data=self.video.read_bytes(); status,job=self.call("PUT",path+"/artifact","muse",data,2)
        self.assertEqual((status,job["state"]),(200,"complete"));self.assertEqual(job["artifact"]["sha256"],hashlib.sha256(data).hexdigest())
        self.assertEqual(self.call("GET",path+"/artifact"),(200,data))
        self.assertEqual(self.call("PUT",path+"/artifact","muse",data,2)[1]["rev"],3)
        self.assertEqual(self.call("PUT",path+"/artifact","director",data,2)[0],403)
        status,correction=self.call("POST","/v1/jobs",data=self.job("correction",parent_id=job["id"]))
        self.assertEqual(status,200);self.assertEqual(correction["spec"]["parent_id"],job["id"]);self.assertNotEqual(correction["id"],job["id"])
    def test_single_claim(self):
        _,j=self.call("POST","/v1/jobs",data=self.job("claim"))
        p="/v1/jobs/"+j["id"]+"/state"
        with concurrent.futures.ThreadPoolExecutor(2) as ex:
            statuses=list(ex.map(lambda _: self.call("POST",p,"muse",{"rev":0,"state":"claimed"})[0],range(2)))
        self.assertEqual(sorted(statuses),[200,409])

if __name__=="__main__":unittest.main(verbosity=2)
