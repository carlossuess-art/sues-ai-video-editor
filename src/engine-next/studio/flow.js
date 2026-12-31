// FableCut extension. No separate listener, public endpoint or client-provided approvals.
import {randomUUID,createHash} from 'node:crypto';
import fs from 'node:fs';
import {join,basename} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {Transform} from 'node:stream';
import {Worker} from 'node:worker_threads';
import {setTimeout as delay} from 'node:timers/promises';
import {analyse,choose,direct,parseReference,recipes,hash,requireThat as check} from './director.js';
import {applyNative,preflight} from './native.js';
import {review} from './qa.js';

async function digest(file){
  const h=createHash('sha256');
  for await(const chunk of fs.createReadStream(file))h.update(chunk);
  return h.digest('hex');
}
function inspect(data){
  return new Promise((ok,fail)=>{
    const w=new Worker(new URL('./qa.js',import.meta.url),{workerData:data});
    w.once('message',r=>r.error?fail(Error(r.error)):ok(r));
    w.once('error',fail);
    w.once('exit',()=>fail(Error('QA_WORKER_EXIT')));
  });
}
function atomic(file,data){
  const tmp=file+'.'+randomUUID();
  fs.writeFileSync(tmp,JSON.stringify(data),{mode:0o600,flag:'wx',flush:true});
  fs.renameSync(tmp,file);
}
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const idOK=id=>/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(id);

export function studio(host){
  const root=join(host.data,'.sues-runs');
  fs.mkdirSync(root,{recursive:true,mode:0o700});
  const file=id=>join(root,id+'.json');
  const save=r=>atomic(file(r.id),r);
  // The native server has one active project and one export queue.
  let busy=null;
  const progress=(r,stage)=>{r.stage=stage;save(r);};
  const current=r=>check(host.active()===r.projectId&&hash(host.read())===r.expected,'REVISION_CONFLICT');
  async function upload(req,r){
    const size=Number(req.headers['content-length']);
    check(Number.isSafeInteger(size)&&size>0&&size<=host.maxBytes,'SIZE');
    const tmp=join(root,r.id+'-'+randomUUID()+'.part'),h=createHash('sha256');
    let bytes=0;
    try{
      await pipeline(req,new Transform({transform(chunk,_,cb){
        bytes+=chunk.length;h.update(chunk);cb(null,chunk);
      }}),fs.createWriteStream(tmp,{flags:'wx',mode:0o600}));
      check(bytes===size,'INCOMPLETE_UPLOAD');
      const sha256=h.digest('hex');
      await host.authorize('source',{run:r,sha256});
      const name='sues_'+sha256+'.mp4',dest=join(host.media,name);
      const info=await host.probe(tmp);
      check(info?.width&&info.height&&info.audioChannels&&info.duration&&info.duration<=120,'SOURCE_PROFILE');
      if(fs.existsSync(dest))check(await digest(dest)===sha256,'MEDIA_CONFLICT');
      else fs.linkSync(tmp,dest);
      r.media={...info,kind:'video',src:'/media/'+name,id:'m_'+sha256.slice(0,20),name:'Bruto',sha256};
      save(r);
    }finally{fs.rmSync(tmp,{force:true});}
  }
  async function job(r,kind,options){
    current(r);
    if(r.jobId&&!host.jobs.get(r.jobId)){
      // The native queue lives in memory. A server restart alone never
      // authorizes replay: require a private operator's negative receipt.
      const receipt=await host.reconcile?.({kind,id:r.jobId,run:r,options});
      check(kind==='export'&&receipt?.noOutput===true&&receipt.jobId===r.jobId&&
        receipt.revision===options.revision&&receipt.projectHash===r.expected&&
        receipt.sourceSha256===r.media.sha256&&receipt.evidenceRef?.length>=12,'RECONCILE_JOB');
      current(r);
      (r.interruptions??=[]).push(receipt);
      delete r.jobId;save(r);
    }
    const j=r.jobId?host.jobs.get(r.jobId):host.jobs.request({kind,where:host.exportWhere??'auto',...options});
    check(j&&j.kind===kind,'RECONCILE_JOB');
    r.jobId=j.id;save(r);
    for(;;){
      const status=host.jobs.get(j.id);
      check(status,'RECONCILE_JOB');
      if(status.status==='done'){current(r);return status;}
      if(['cancelled','failed'].includes(status.status)){
        host.log?.('NATIVE_JOB',Error(status.error||status.status));
        delete r.jobId;
        throw Error(kind==='export'?'EXPORT_FAILED':'ASR_FAILED');
      }
      await delay(500);
    }
  }
  async function analyseOnce(r){
    const m=r.media;
    const cache=join(root,hash([r.projectId,m.sha256,host.policyVersion])+'.analysis');
    if(fs.existsSync(cache))return read(cache);
    progress(r,'analysis');
    let words=host.transcripts.get(m.src);
    if(!words){
      if(host.transcribe)words=await host.transcribe(m,r.id);
      else{
        check(host.offlineASR===true,'OFFLINE_ASR_REQUIRED');
        await job(r,'transcribe',{transcribe:{srcs:[m.src],model:'base',language:'es',again:false}});
        words=host.transcripts.get(m.src);
      }
    }
    check(words?.words?.length,'WORDS_REQUIRED');
    delete r.jobId;
    host.transcripts.put(m.src,words);
    const observation=await host.observe(m,words);
    const a=analyse(m,words,observation);
    atomic(cache,a);
    return a;
  }
  async function render(r,v){
    const plan=v.plan;
    current(r);
    const project=host.read();
    preflight(project,plan);
    const binding=await host.authorize('export',{run:r,plan,project});
    check(typeof binding==='string'&&binding.length>=12,'EXPORT_AUTHORITY');
    progress(r,'export');
    if(!v.hd){
      const out=await job(r,'export',{profile:'delivery',revision:project.revision});
      check(/^\/exports\/[a-zA-Z0-9_.%() -]+\.mp4$/.test(out.src),'OUTPUT_PATH');
      const name=decodeURIComponent(basename(out.src));
      check(basename(name)===name,'OUTPUT_PATH');
      const path=join(host.exports,name);
      check(fs.lstatSync(path).isFile(),'OUTPUT_FILE');
      const outputSha256=await digest(path);
      current(r);
      v.hd=out.src;
      v.index={scope:'native-reel',projectId:r.projectId,projectRevision:project.revision,
        authorizationRef:binding,sourceSha256:r.media.sha256,timelineFingerprint:hash(project.clips),
        planFingerprint:hash(plan),projectFingerprint:r.expected,outputSha256,fps:30,durationFrames:r.analysis.n};
      delete r.jobId;save(r);
    }
    progress(r,'qa');
    const dir=join(root,r.id+'-'+plan.sequence+'-'+v.index.projectRevision);
    fs.mkdirSync(dir,{recursive:true,mode:0o700});
    atomic(join(dir,'index.json'),v.index);
    const previewName='review_'+v.index.outputSha256.slice(0,32)+'.mp4';
    const data={index:v.index,dir,port:host.port,renderFile:join(host.exports,decodeURIComponent(basename(v.hd))),
      previewFile:join(host.exports,previewName)};
    if(!v.proof){
      const evidence=await inspect(data);
      current(r);
      v.proof=evidence;v.preview='/exports/'+previewName;save(r);
    }
    v.reviewDir=dir;
  }
  async function run(r){
    const saveRun=()=>save(r);
    if(!r.intent)current(r);
    check(r.media,'RESELECT_SOURCE');
    await host.authorize('source',{run:r,sha256:r.media.sha256});
    check(await digest(join(host.media,basename(r.media.src)))===r.media.sha256,'SOURCE_CHANGED');
    if(!r.analysis){
      r.analysis=await analyseOnce(r);
      r.styles=choose(r.mode,r.style,r.analysis,r.reference);
      saveRun();
    }
    if(!r.assets){
      progress(r,'assets');
      const assets=await host.resolveAssets(r.analysis,r.styles);
      check(assets?.sfx&&assets?.music,'ASSETS_REQUIRED');
      r.assets=assets;
    }
    {
      const assets=r.assets;
      for(const m of [assets.sfx,assets.music,...Object.values(assets.motion??{})]){
        check(m.rightsRef&&m.id&&m.sha256&&m.src&&await host.verifyAsset(m),'ASSET_UNVERIFIED');
        const path=host.resolveSrc(m.src);
        check(path&&await digest(path)===m.sha256,'ASSET_CHANGED');
        Object.assign(m,await host.probe(path));
        check(m.size>0&&m.duration>0,'ASSET_METADATA');
      }
      saveRun();
    }
    for(const style of r.styles){
      const seq='seq_'+r.id.slice(0,12)+'_'+style+(r.pass?'_'+r.pass:'');
      let v=r.versions.find(v=>v.plan.style===style);
      if(!v){
        progress(r,'direct');
        const plan=direct({a:r.analysis,media:r.media,style,assets:r.assets,sequence:seq,reference:r.reference});
        const media=[r.media,r.assets.music,r.assets.sfx,...Object.values(r.assets.motion??{})];
        const project=host.read();
        const additions=[];
        for(const m of media){
          const found=project.media.find(item=>item.id===m.id);
          if(found)check(found.src===m.src,'MEDIA_CONFLICT');
          else if(!additions.some(x=>x.media.id===m.id)){
            const {sha256,rightsRef,probe,binding,...native}=m;
            additions.push({op:'addMedia',media:native});
          }
        }
        const ops=[...additions,{op:'addSequence',open:true,id:seq,name:recipes[style].label+(r.pass?' · '+(r.pass+1):''),width:1080,height:1920,fps:30},
          ...plan.clips.map(clip=>({op:'addClip',clip}))];
        v={plan,ops};r.versions.push(v);saveRun();
      }
      if(v.ops){
        progress(r,'apply');
        v.roles=await applyNative(host,r,v.plan,v.ops,saveRun);
        delete v.ops;saveRun();
      }
      if(!v.proof)await render(r,v);
    }
    for(const v of r.versions){
      if(v.ready)continue;
      const evidence=await host.reviews?.(v.index,v.reviewDir);
      if(evidence){
        await host.authorize('review',{run:r,version:v});
        current(r);
        v.ready=review({...evidence,index:v.index,dir:v.reviewDir,preview:v.proof.preview,
          renderFile:join(host.exports,decodeURIComponent(basename(v.hd))),previewFile:join(host.exports,basename(v.preview))}).deliveryReady;
        saveRun();
      }
    }
    progress(r,r.versions.every(v=>v.ready)?'ready':'review');
  }
  const response=r=>({
    id:r.id,stage:r.stage,background:host.exportWhere==='headless',error:r.error,active:busy===r.id,corrections:r.edits.length,
    canReselect:!!host.reselect&&!!r.analysis&&!r.intent&&!r.jobId&&r.edits.length===0&&
      ['review','blocked'].includes(r.stage),
    count:r.styles?.length??(r.mode==='three'?3:1),
    progress:r.jobId?host.jobs.get(r.jobId)?.progress:undefined,
    versions:r.versions.map(v=>({label:recipes[v.plan.style].label,style:v.plan.style,
      preview:v.preview,download:v.ready?v.hd:null,ready:!!v.ready,
      texts:v.preview?v.plan.clips.filter(c=>c.kind==='text').map(c=>({id:c.id,text:c.props.text,at:c.start})):[]}))
  });
  async function handle(req,res,url){
    const id=url.searchParams.get('id');
    const answer=(code,obj)=>{res.writeHead(code,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(obj));};
    let owns=false;
    try{
      check(idOK(id)&&req.headers['x-sues-transaction']==='mobile','REQUEST');
      const projectId=host.active();
      await host.authorize('access',{req,projectId});
      const existing=fs.existsSync(file(id));
      let r=existing?read(file(id)):null;
      check(!r||r.projectId===projectId,'PROJECT_CHANGED');
      check(!r||r.policyVersion===host.policyVersion,'POLICY_CHANGED');
      if(req.method==='GET'){
        if(r?.media)await host.authorize('source',{run:r,sha256:r.media.sha256});
        if(r&&busy!==r.id&&!r.intent&&hash(host.read())!==r.expected)
          return answer(409,{error:'REVISION_CONFLICT'});
        return answer(r?200:404,r?response(r):{error:'NOT_FOUND'});
      }
      check(req.method==='POST'&&!busy,'BUSY');
      busy=id;owns=true;
      const action=url.searchParams.get('action');
      if(r?.media)await host.authorize('source',{run:r,sha256:r.media.sha256});
      if(action==='upload'){
        if(!r?.media){
          const mode=url.searchParams.get('mode'),style=url.searchParams.get('style');
          check(['auto','three','style'].includes(mode)&&Object.hasOwn(recipes,style),'MODE_INVALID');
          r={id,mode,style,reference:parseReference(url.searchParams.get('reference')),projectId,policyVersion:host.policyVersion,expected:hash(host.read()),receipts:[],edits:[],versions:[],stage:'upload'};
          save(r);
          await upload(req,r);
        }else{req.resume();busy=null;return answer(200,response(r));}
      }else{
        check(r&&r.media,'RESELECT_SOURCE');
        if(action==='edit'||action==='open'){
          current(r);
          const v=r.versions.find(v=>v.plan.style===url.searchParams.get('style'));
          check(v?.proof&&['ready','review','opened'].includes(r.stage),'NOT_EDITABLE');
          const ops=[{op:'openSequence',id:v.plan.sequence}];
          if(action==='open'){
            await applyNative(host,r,v.plan,ops,()=>save(r));
            progress(r,'opened');busy=null;return answer(200,response(r));
          }
          const clip=v.plan.clips.find(c=>c.id===url.searchParams.get('clip')&&c.kind==='text');
          const text=(await host.body(req)).toString('utf8').trim();
          check(clip&&text.length>0&&text.length<=42&&!/[\u0000-\u001F<>]/.test(text),'TEXT_INVALID');
          check(clip.props.text.split(/\s+/).length===text.split(/\s+/).length,'KEEP_WORD_COUNT');
          if(text===clip.props.text){busy=null;return answer(200,response(r));}
          r.edits.push({style:v.plan.style,id:clip.id,before:clip.props.text,after:text});
          v.plan=structuredClone(v.plan);
          v.plan.clips.find(c=>c.id===clip.id).props.text=text;
          v.plan.corrections=r.edits.filter(e=>e.style===v.plan.style);
          v.ops=[...ops,{op:'updateClip',id:clip.id,set:{props:{text}}}];
          for(const key of ['hd','preview','proof','index','ready'])delete v[key];
        }else if(action==='reselect'){
          // A new, trusted cut sheet supersedes all variants together. Never overwrite
          // the original sequence, accept client timestamps or replay a pending write.
          current(r);
          check(response(r).canReselect,'NOT_EDITABLE');
          const transcript=host.transcripts.get(r.media.src);
          check(transcript?.words?.length,'WORDS_REQUIRED');
          const obs=await host.reselect(r.media,transcript,r.analysis.observation);
          const next=analyse(r.media,transcript,obs);
          check(next.fingerprint!==r.analysis.fingerprint,'SELECTION_UNCHANGED');
          current(r);
          r.pass=(r.pass||0)+1;
          atomic(join(root,r.id+'-pass-'+r.pass+'.archive'),{analysis:r.analysis,versions:r.versions,assets:r.assets});
          r.analysis=next;r.versions=[];delete r.assets;
          r.styles=choose(r.mode,r.style,next,r.reference);
        }else check(action==='resume','REQUEST');
      }
      delete r.error;progress(r,'queued');
      owns=false;
      run(r).catch(e=>{
        r.error=/^[A-Z0-9_:-]+$/.test(e.message)?e.message:'FAILED';
        host.log?.(r.error,e);
        progress(r,'blocked');
      }).finally(()=>{busy=null;});
      answer(202,response(r));
    }catch(e){
      if(e.message==='BUSY')return answer(409,{error:'BUSY'});
      answer(422,{error:/^[A-Z0-9_]+$/.test(e.message)?e.message:'FAILED'});
    }finally{if(owns)busy=null;}
  }
  return handle;
}
