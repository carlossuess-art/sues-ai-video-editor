// QA-ALL-01. Gate for delivery; a successful technical export is NOT delivery.
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
const HASH=/^[a-f0-9]{64}$/;
const fail=code=>{throw new Error(code)};
const hashFile=file=>execFileSync('sha256sum',[file],{encoding:'utf8',timeout:60000}).split(' ')[0];
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const note=x=>typeof x==='string'&&x.trim().length>=12&&x.length<=4000;
const fileName=i=>'frame-'+String(i).padStart(6,'0')+'.jpg';
const maxFrames=3600;
const safeFile=file=>{const s=fs.lstatSync(file);if(!s.isFile()||s.isSymbolicLink())fail('QA_ALL_REGULAR_FILE_REQUIRED');return s};
const bindingKeys=['sourceSha256','timelineFingerprint','planFingerprint','projectFingerprint','outputSha256','fps','durationFrames'];
function bindingOf(index){
 const native=index?.scope==='native-reel';
 const keys=[...bindingKeys,...(native?['scope','projectId','projectRevision','authorizationRef']:['storyRevision','decisionId'])];
 const b=Object.fromEntries(keys.map(k=>[k,index?.[k]]));
 if(!HASH.test(b.outputSha256??'')||!HASH.test(b.sourceSha256??'')||!HASH.test(b.projectFingerprint??'')||!HASH.test(b.planFingerprint??'')||typeof b.timelineFingerprint!=='string'||!b.timelineFingerprint||b.fps!==30||!Number.isInteger(b.durationFrames)||b.durationFrames<1||b.durationFrames>maxFrames)fail('QA_ALL_BINDING_INVALID');
 if(native){if(!/^p_[a-zA-Z0-9_-]+$/.test(b.projectId??'')||!Number.isInteger(b.projectRevision)||b.projectRevision<0||!note(b.authorizationRef))fail('QA_ALL_NATIVE_BINDING_INVALID')}
 else if(!HASH.test(b.storyRevision??'')||!HASH.test(b.decisionId??''))fail('QA_ALL_STORY_BINDING_INVALID');
 return b;
}
export const MANDATORY_CHECKS=Object.freeze([
 'COVER-F0','HOOK-DROP','SUB-SHADOW-01','LUZ-01','MG-01','TAV-01',
 'NARRATIVE-SEMANTIC','CAPTIONS-EXACT','FACE-SAFE','COMPOSITION-MASKS','BROLL-CONTINUITY',
 'MOTION-LEGIBILITY','MUSIC-SFX-AUDIBLE','AUDIO-DNA','SOURCE-CONTINUITY',
 'COLOR-BRAND','ASSETS-RIGHTS','EDITABLE-ROLLBACK','PLAN-OPERATION-PARITY'
]);
export const RULE_CHECKS=Object.freeze([...Array.from({length:20},(_,i)=>'R'+String(i+1).padStart(2,'0')),...Array.from({length:77},(_,i)=>'D'+String(i+1).padStart(2,'0')),...MANDATORY_CHECKS]);
function probeFrames(file,n,fps){
 const raw=execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_frames','-show_entries','frame=best_effort_timestamp_time','-of','json',file],{encoding:'utf8',timeout:180000,maxBuffer:8*1024*1024});
 const frames=JSON.parse(raw).frames;
 if(!Array.isArray(frames)||frames.length!==n)fail('QA_ALL_FRAME_COUNT_MISMATCH');
 for(let i=0;i<n;i++){const t=Number(frames[i].best_effort_timestamp_time);if(!Number.isFinite(t)||Math.abs(t-i/fps)>0.00001)fail('QA_ALL_FRAME_PTS_GAP:'+i)}
 return frames.map(f=>Number(f.best_effort_timestamp_time));
}
function privateDir(dir){const s=fs.lstatSync(dir);if(!s.isDirectory()||s.isSymbolicLink()||(s.mode&0o077)!==0)fail('QA_ALL_PRIVATE_DIR_REQUIRED')}
function manifestShape(m,b){
 if(m?.schema!=='sues-all-frame-evidence/v1'||JSON.stringify(m.binding)!==JSON.stringify(b)||m.status!=='DECODED_ALL_FRAMES_REVIEW_REQUIRED'||!Array.isArray(m.frames)||m.frames.length!==b.durationFrames)fail('QA_ALL_MANIFEST_INVALID');
 for(let i=0;i<m.frames.length;i++){const f=m.frames[i];if(f.frame!==i||f.file!==fileName(i)||!HASH.test(f.sha256??'')||!Number.isFinite(f.pts)||Math.abs(f.pts-i/b.fps)>0.00001||!Number.isInteger(f.bytes)||f.bytes<1)fail('QA_ALL_MANIFEST_FRAME_INVALID:'+i)}
 if(m.manifestSha256!==digest({binding:m.binding,frames:m.frames}))fail('QA_ALL_MANIFEST_DIGEST_MISMATCH');
}
export function prepareFullFrameEvidence({renderFile,dir,index}){
 const b=bindingOf(index);safeFile(renderFile);
 if(hashFile(renderFile)!==b.outputSha256)fail('QA_ALL_RENDER_SHA_MISMATCH');
 fs.mkdirSync(dir,{mode:0o700});privateDir(dir);
 const pts=probeFrames(renderFile,b.durationFrames,b.fps);
 // Retain every decoded picture in a private directory. No sampling or frame dropping.
 execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-xerror','-threads','2','-i',renderFile,'-map','0:v:0','-an','-sn','-dn','-vf','scale=540:960:flags=lanczos','-fps_mode','passthrough','-start_number','0','-q:v','3','-threads','2',path.join(dir,'frame-%06d.jpg')],{timeout:180000,maxBuffer:4*1024*1024});
 const files=fs.readdirSync(dir).sort();if(files.length!==b.durationFrames||files.some((f,i)=>f!==fileName(i)))fail('QA_ALL_EXTRACTED_FRAME_GAP');
 const frames=files.map((file,frame)=>{const p=path.join(dir,file),s=safeFile(p);fs.chmodSync(p,0o600);return{frame,pts:pts[frame],file,bytes:s.size,sha256:createHash('sha256').update(fs.readFileSync(p)).digest('hex')}});
 if(hashFile(renderFile)!==b.outputSha256)fail('QA_ALL_RENDER_CHANGED');
 const m={schema:'sues-all-frame-evidence/v1',status:'DECODED_ALL_FRAMES_REVIEW_REQUIRED',binding:b,frames,manifestSha256:digest({binding:b,frames})};
 fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(m),{mode:0o600,flag:'wx'});
 return m;
}
export function verifyFullFrameEvidence({renderFile,dir,index}){
 privateDir(dir);const b=bindingOf(index),p=path.join(dir,'manifest.json');safeFile(p);const m=JSON.parse(fs.readFileSync(p,'utf8'));manifestShape(m,b);
 if(hashFile(renderFile)!==b.outputSha256)fail('QA_ALL_RENDER_SHA_MISMATCH');
 const files=fs.readdirSync(dir).filter(x=>x!=='manifest.json').sort();if(files.length!==m.frames.length)fail('QA_ALL_EVIDENCE_FILE_COUNT');
 for(const f of m.frames){const file=path.join(dir,f.file),s=safeFile(file);if(s.size!==f.bytes||createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==f.sha256)fail('QA_ALL_FRAME_BYTES_CHANGED:'+f.frame)}
 return m;
}
function rangesValid(r,n){return Number.isInteger(r?.startFrame)&&Number.isInteger(r?.endFrame)&&r.startFrame>=0&&r.endFrame>r.startFrame&&r.endFrame<=n}
export function validateAllFrameReview(index,manifest,review){
 const b=bindingOf(index);manifestShape(manifest,b);const n=b.durationFrames;
 if(!review||Object.keys(b).some(k=>k!=='fps'&&k!=='durationFrames'&&review[k]!==b[k])||review.passes?.length!==2)fail('QA_ALL_REVIEW_BINDING');
 const issues=[],ids=new Set();
 const bad=(passId,rule,r)=>issues.push({passId,rule,startFrame:r?.startFrame??0,endFrame:r?.endFrame??n,operationId:r?.operationId??null,observation:r?.observation??'Evidence missing',correction:r?.correction??'Complete the missing evidence and repeat QA'});
 for(const pass of review.passes){
  if(typeof pass.id!=='string'||!pass.id||ids.has(pass.id)||!note(pass.reviewer)||!Number.isFinite(Date.parse(pass.reviewedAt))||pass.fullPlaybackReviewed!==true||pass.fullAudioReviewed!==true||pass.frameManifestSha256!==manifest.manifestSha256||!Array.isArray(pass.frameChecks)||!Array.isArray(pass.deliveryChecks))fail('QA_ALL_INDEPENDENT_PASS_REQUIRED');ids.add(pass.id);
  let next=0;
  for(const r of pass.frameChecks){
   if(!rangesValid(r,n)||r.startFrame!==next||r.endFrame-r.startFrame>30||!['PASS','FAIL'].includes(r.status)||!note(r.observation))fail('QA_ALL_FRAME_REVIEW_GAP:'+next);
   if(r.status==='FAIL'){if(!note(r.correction)||typeof r.operationId!=='string'||!r.operationId)fail('QA_ALL_CORRECTION_REQUIRED');bad(pass.id,'frame-review',r)}
   next=r.endFrame;
  }
  if(next!==n)fail('QA_ALL_FRAME_REVIEW_INCOMPLETE:'+next);
  const rows=new Map(pass.deliveryChecks.map(x=>[x.rule,x]));
  if(rows.size!==RULE_CHECKS.length||pass.deliveryChecks.length!==RULE_CHECKS.length)fail('QA_ALL_CHECKLIST_COVERAGE');
  for(const rule of RULE_CHECKS){const r=rows.get(rule);if(!r||!['PASS','FAIL','N/A'].includes(r.status)||!note(r.observation)||!Array.isArray(r.evidence)||!r.evidence.length||r.evidence.some(x=>x!=='render'&&x!=='audio'&&x!=='project'&&!(Number.isInteger(x)&&x>=0&&x<n)))fail('QA_ALL_CHECKLIST_EVIDENCE:'+rule);
   if(MANDATORY_CHECKS.includes(rule)&&(r.status==='N/A'||!r.evidence.some(x=>Number.isInteger(x))))fail('QA_ALL_MANDATORY_EVIDENCE:'+rule);
   if(r.status==='N/A'&&!note(r.reason))fail('QA_ALL_NA_REASON:'+rule);
   if(r.status==='FAIL'){if(!rangesValid(r,n)||!note(r.correction)||typeof r.operationId!=='string'||!r.operationId)fail('QA_ALL_CORRECTION_REQUIRED:'+rule);bad(pass.id,rule,r)}
  }
 }
 return{schema:'sues-all-frame-review-result/v1',status:issues.length?'QA_RECHAZADO_CORREGIR':'TWO_ALL_FRAME_REVIEWS_RECORDED_NOT_CREATIVE_APPROVAL',outputSha256:b.outputSha256,manifestSha256:manifest.manifestSha256,framesPerPass:n,passIds:[...ids],issues,final:false,creativeApproval:false,publicationAuthorized:false,limitations:['trusted-reviewer-observations-required','frame-decode-and-review-coverage-not-machine-semantic-proof']};
}
export async function verifyMobilePreview({file,index,renderFile,privateRangeUrl}){
 const b=bindingOf(index),s=safeFile(file);if(s.size>10000000||s.size<1)fail('DEL_540_SIZE');
 const raw=execFileSync('ffprobe',['-v','error','-show_streams','-of','json',file],{encoding:'utf8',timeout:30000,maxBuffer:1024*1024});
 const streams=JSON.parse(raw).streams??[],v=streams.filter(x=>x.codec_type==='video'),a=streams.filter(x=>x.codec_type==='audio');
 if(v.length!==1||a.length!==1||v[0].codec_name!=='h264'||v[0].width!==540||v[0].height!==960||v[0].avg_frame_rate!=='30/1'||a[0].codec_name!=='aac')fail('DEL_540_FORMAT');
 // Preview MP4 may have an encoder-delay time offset. Check frame count and relative PTS.
 const q=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_frames','-show_entries','frame=best_effort_timestamp_time','-of','json',file],{encoding:'utf8',timeout:120000,maxBuffer:8*1024*1024})).frames;
 if(!Array.isArray(q)||q.length!==b.durationFrames)fail('DEL_540_FRAME_COUNT');
 const t0=Number(q[0].best_effort_timestamp_time);
 for(let i=0;i<q.length;i++)if(!Number.isFinite(t0)||Math.abs(Number(q[i].best_effort_timestamp_time)-t0-i/b.fps)>0.0001)fail('DEL_540_TIMING');
 execFileSync('ffmpeg',['-v','error','-xerror','-threads','2','-i',file,'-f','null','-'],{timeout:120000,maxBuffer:1024*1024});
 if(!renderFile||hashFile(renderFile)!==b.outputSha256)fail('DEL_540_MASTER_BINDING');
 const scores=execFileSync('ffmpeg',['-v','error','-xerror','-threads','2','-i',renderFile,'-threads','2','-i',file,'-filter_complex_threads','1','-filter_complex','[0:v]scale=540:960:flags=lanczos,setpts=PTS-STARTPTS[ref];[1:v]setpts=PTS-STARTPTS[preview];[ref][preview]ssim=stats_file=-:shortest=1:repeatlast=0[out]','-map','[out]','-an','-f','null','-'],{encoding:'utf8',timeout:180000,maxBuffer:4*1024*1024}).trim().split('\n').map(line=>{const m=line.match(/n:(\d+).* All:([0-9.]+)/);return m?{frame:Number(m[1]),ssim:Number(m[2])}:null});
 if(scores.length!==b.durationFrames||scores.some((x,i)=>!x||x.frame!==i+1||!Number.isFinite(x.ssim)))fail('DEL_540_PARITY_COVERAGE');
 const minSSIM=Math.min(...scores.map(x=>x.ssim)),meanSSIM=scores.reduce((a,x)=>a+x.ssim,0)/scores.length;
 if(minSSIM<.80||meanSSIM<.93)fail('DEL_540_VISUAL_PARITY');
 const url=new URL(privateRangeUrl);if(url.protocol!=='http:'||url.hostname!=='127.0.0.1'||!['17898','7797'].includes(url.port)||!/^\/(media|exports)\//.test(url.pathname)||url.username||url.password||url.search||url.hash)fail('DEL_540_PRIVATE_RANGE_URL');
 const response=await fetch(url,{headers:{Range:'bytes=0-1023'},redirect:'error',signal:AbortSignal.timeout(10000)});
 const body=Buffer.from(await response.arrayBuffer()),prefix=Buffer.alloc(1024),fd=fs.openSync(file,'r');try{fs.readSync(fd,prefix,0,1024,0)}finally{fs.closeSync(fd)}
 if(response.status!==206||response.headers.get('content-range')!=='bytes 0-1023/'+s.size||body.length!==1024||!body.equals(prefix))fail('DEL_540_RANGE_PROOF');
 return{schema:'sues-mobile-preview-proof/v1',status:'PREVIEW_540_VERIFIED',outputSha256:b.outputSha256,previewSha256:hashFile(file),bytes:s.size,width:540,height:960,frames:q.length,minSSIM,meanSSIM,range206:true,final:false};
}

// Ready for Carlos to REVIEW is separate from creative approval and publication.
export function deliveryDecision({index,qa,preview,mobileReview}){
 const b=bindingOf(index);
 if(qa?.status!=='TWO_ALL_FRAME_REVIEWS_RECORDED_NOT_CREATIVE_APPROVAL'||qa.outputSha256!==b.outputSha256||qa.framesPerPass!==b.durationFrames||qa.passIds?.length!==2||qa.issues?.length!==0||preview?.status!=='PREVIEW_540_VERIFIED'||preview.outputSha256!==b.outputSha256||preview.frames!==b.durationFrames||preview.width!==540||preview.height!==960||preview.bytes>10000000||preview.range206!==true||!HASH.test(preview.previewSha256??'')||mobileReview?.previewSha256!==preview.previewSha256||mobileReview.fullPlaybackReviewed!==true||mobileReview.fullAudioReviewed!==true||mobileReview.legible!==true||!note(mobileReview.reviewer)||!note(mobileReview.observation))fail('DELIVERY_GATE_NOT_READY');
 return {status:'LISTO_PARA_REVISION_CARLOS',deliveryReady:true,primary:'540x960',outputSha256:b.outputSha256,previewSha256:preview.previewSha256,creativeApproval:false,publicationAuthorized:false,final:false};
}
