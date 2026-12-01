// QA-ALL-01 entrypoint for the existing mobile FableCut MCP path (no parallel editor).
// Trusted private operator only. Reads the current editor and its real export receipt.
import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';import {execFileSync} from 'node:child_process';
import {prepareFullFrameEvidence,verifyFullFrameEvidence,validateAllFrameReview,verifyMobilePreview,deliveryDecision,reviewNativeFirstPass} from '../../src/engine-next/sues-delivery-gate.js';
const [mode,dirArg]=process.argv.slice(2);
if(!['preflight','prepare','verify','preview','deliver'].includes(mode)||!dirArg)throw Error('Use preflight|prepare|verify|preview|deliver PRIVATE_QA_DIR');
const dir=fs.realpathSync(dirArg),st=fs.lstatSync(dirArg);
if(!st.isDirectory()||st.isSymbolicLink()||(st.mode&0o077)!==0)throw Error('PRIVATE_QA_DIR_REQUIRED');
const read=f=>{const s=fs.lstatSync(f);if(!s.isFile()||s.isSymbolicLink()||(s.mode&0o077)!==0||s.size>4*1024*1024)throw Error('PRIVATE_JSON_REQUIRED');return JSON.parse(fs.readFileSync(f,'utf8'))};
const write=(name,x)=>fs.writeFileSync(path.join(dir,name),JSON.stringify(x,null,2),{mode:0o600,flag:'wx'});
const hash=f=>execFileSync('sha256sum',[f],{encoding:'utf8'}).split(' ')[0];
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
// Validate a proposed compiled snapshot before the first native write. The role map is part of the bound native plan.
if(mode==='preflight'){
 const candidate=read(path.join(dir,'native-preflight-project.json')),plan=read(path.join(dir,'native-plan.json'));
 const check=reviewNativeFirstPass(candidate,plan.firstPassRoles);
 write('first-pass-preflight.json',check);console.log(JSON.stringify(check));
 if(check.issues.length)process.exitCode=2;
}else{
const cfg=read(path.join(dir,'native-binding.json')),root='/var/lib/private/sues-v11-preview',base='http://127.0.0.1:17898';
const get=async p=>{let last;for(let i=0;i<3;i++){try{const r=await fetch(base+p,{headers:{Connection:'close'},redirect:'error',signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('NATIVE_EDITOR_READ_FAILED');return await r.json()}catch(e){last=e}}throw last};
const within=(f,area)=>{const a=fs.realpathSync(root+'/'+area),v=fs.realpathSync(f);if(path.dirname(v)!==a||fs.lstatSync(f).isSymbolicLink()||!fs.statSync(v).isFile())throw Error('NATIVE_MEDIA_BINDING_INVALID');return v};
if(!/^x_[a-zA-Z0-9]+$/.test(cfg.job??'')||!/^p_[a-zA-Z0-9_-]+$/.test(cfg.projectId??''))throw Error('NATIVE_JOB_BINDING_INVALID');
const state=await get('/api/projects'),project=await get('/api/project'),job=await get('/api/export/job?id='+encodeURIComponent(cfg.job));
if(state.active!==cfg.projectId||project.revision!==cfg.projectRevision||project.fps!==30||project.width!==1080||project.height!==1920||job.status!=='done'||!job.src?.startsWith('/exports/'))throw Error('NATIVE_REVISION_OR_RENDER_CHANGED');
const source=within(cfg.sourceFile,'media'),render=within(cfg.renderFile,'exports');
if(path.basename(render)!==decodeURIComponent(job.src.slice('/exports/'.length))||hash(render)!==cfg.outputSha256||hash(source)!==cfg.sourceSha256||!project.media.some(m=>m.src==='/media/'+path.basename(source)))throw Error('NATIVE_RENDER_SOURCE_HASH');
const planPath=path.join(dir,'native-plan.json'),plan=read(planPath);
const durationFrames=Math.round(Math.max(...project.clips.map(c=>c.start+c.duration))*30);
if(plan.projectId!==cfg.projectId||plan.durationFrames!==durationFrames||plan.fps!==30||!Array.isArray(plan.ops))throw Error('NATIVE_PLAN_BINDING');
const firstPass=reviewNativeFirstPass(project,plan.firstPassRoles);
if(firstPass.issues.length){console.error(JSON.stringify(firstPass));throw Error('FIRST_PASS_NATIVE_PROJECT_BLOCKED')}
const index={scope:'native-reel',projectId:cfg.projectId,projectRevision:project.revision,authorizationRef:cfg.authorizationRef,sourceSha256:cfg.sourceSha256,timelineFingerprint:digest(project.clips.map(c=>[c.id,c.track,c.start,c.in,c.duration])),planFingerprint:hash(planPath),projectFingerprint:digest(project),outputSha256:cfg.outputSha256,fps:30,durationFrames};
const assertUnchanged=async()=>{const p=await get('/api/project'),s=await get('/api/projects');if(s.active!==cfg.projectId||digest(p)!==index.projectFingerprint||hash(render)!==index.outputSha256||hash(source)!==index.sourceSha256||hash(planPath)!==index.planFingerprint)throw Error('NATIVE_QA_BINDING_CHANGED')};
const framesDir=path.join(dir,'all-frames');
if(mode==='prepare'){if(fs.existsSync(path.join(dir,'index.json')))throw Error('NATIVE_QA_ALREADY_PREPARED');const m=fs.existsSync(path.join(framesDir,'manifest.json'))?verifyFullFrameEvidence({renderFile:render,dir:framesDir,index}):prepareFullFrameEvidence({renderFile:render,dir:framesDir,index});await assertUnchanged();write('index.json',index);console.log(JSON.stringify({status:m.status,frames:m.frames.length,manifestSha256:m.manifestSha256,deliveryReady:false}));}
else{
 const prior=read(path.join(dir,'index.json'));if(JSON.stringify(prior)!==JSON.stringify(index))throw Error('NATIVE_QA_INDEX_CHANGED');
 const manifest=verifyFullFrameEvidence({renderFile:render,dir:framesDir,index});
 if(mode==='preview'||mode==='deliver'){
  const area=path.dirname(fs.realpathSync(cfg.previewFile))===fs.realpathSync(root+'/exports')?'exports':'media';
  const file=within(cfg.previewFile,area);
  const preview=await verifyMobilePreview({file,index,renderFile:render,privateRangeUrl:base+'/'+area+'/'+encodeURIComponent(path.basename(file))});
  if(mode==='preview'){await assertUnchanged();write('preview-proof.json',preview);console.log(JSON.stringify(preview));}
  else{
   const review=read(path.join(dir,'qa-review.json')),qa=validateAllFrameReview(index,manifest,review);
   const decision=deliveryDecision({index,qa,preview,mobileReview:read(path.join(dir,'mobile-review.json'))});await assertUnchanged();write('delivery-proof.json',{...decision,qa,preview});console.log(JSON.stringify(decision));
  }
 }else{
  const review=read(path.join(dir,'qa-review.json')),qa=validateAllFrameReview(index,manifest,review);await assertUnchanged();write('qa-result.json',qa);console.log(JSON.stringify(qa));if(qa.issues.length)process.exitCode=2;
 }
}

}

