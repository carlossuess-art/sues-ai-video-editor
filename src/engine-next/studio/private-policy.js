// Private, isolated owner adapter. Only works on media uploaded through this run.
// Never look up an existing protected workspace file by path.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {join,isAbsolute} from 'node:path';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import {hash,requireThat as check} from './director.js';
const exec=promisify(execFile);
const offline={timeout:600000,maxBuffer:4*1024*1024,env:{...process.env,HF_HUB_OFFLINE:'1',TRANSFORMERS_OFFLINE:'1'}};
const vision=fileURLToPath(new URL('../../../scripts/vision/face_landmarker.py',import.meta.url));
const whisper=String.raw`import json,sys
from faster_whisper import WhisperModel
engine = WhisperModel(sys.argv[1],device='cpu',compute_type='int8',cpu_threads=2,local_files_only=True)
# Decode only the approved local audio stream, including phone recordings with audio first.
import numpy as np, subprocess
pcm=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-xerror','-protocol_whitelist','file,pipe','-i',sys.argv[2],'-map','0:a:0','-ar','16000','-ac','1','-t','120','-f','f32le','pipe:1'],timeout=90)
segments,info=engine.transcribe(np.frombuffer(pcm,dtype='<f4').copy(),language='es',word_timestamps=True,beam_size=5)
print(json.dumps(dict(model='faster-whisper-local',language=info.language,duration=info.duration,
 words=[[w.word.strip(),w.start,w.end] for s in segments for w in (s.words or [])])))
`;

export function geometry(sample){
  const frames=sample.frames.filter(f=>f.faces.length===1);
  check(frames.length&&frames.length>=.8*sample.frames.length,'EYE_EVIDENCE_REQUIRED');
  const points=frames.map(({frameWidth:w,frameHeight:h,faces:[f]})=>{
    const scale=Math.max(1080/w,1920/h);
    return {x:540+((f.leftEye.x+f.rightEye.x)/2-w/2)*scale,
      y:960+((f.leftEye.y+f.rightEye.y)/2-h/2)*scale,
      top:(f.y-h/2)*scale,bottom:(f.y+f.height-h/2)*scale};
  });
  const median=key=>points.map(p=>p[key]).sort((a,b)=>a-b)[Math.floor(points.length/2)];
  // Keep 90px clearance for hair and the measured push. Move the block up
  // with the detected forehead, never into the top 250px interface strip.
  const limit=Math.min(...points.map(p=>p.top));
  const captionY=Math.min(-475,Math.floor(limit-240));
  const above=captionY>=-574;
  check(above||Math.max(...points.map(p=>p.bottom))<240,'FACE_CLEARANCE_REQUIRED');
  return {kind:'presenter',captionY:above?captionY:386,zone:above?'above-head':'below-chin',
    eyeAnchor:{x:median('x'),y:median('y'),evidenceRef:'landmarks:'+hash(sample)},
    sampleCount:frames.length,timestampFallbacks:sample.timestampFallbacks};
}

export function soundtrack(catalog,a){
  const mood=a.phrases.some(p=>['moral','quote'].includes(p.role))?'reflective':'neutral';
  const audio=catalog.filter(m=>m.kind==='audio'&&m.rightsRef&&m.commercialUse===true&&
    m.status==='registered'&&/^[0-9a-f]{64}$/.test(m.sha256)&&m.creativeScope?.includes(a.sourceSha256));
  const pick=(role,min,max)=>audio.filter(m=>m.role===role&&m.duration>=min&&m.duration<=max)
    .sort((l,r)=>Number(r.mood===mood)-Number(l.mood===mood)||l.id.localeCompare(r.id))[0];
  const music=pick('music',a.n/a.fps,Infinity),sfx=pick('sfx',.06,.45);
  check(music&&sfx&&music.id!==sfx.id,'ASSETS_REQUIRED');
  return {music,sfx};
}

export function privatePolicy({data,projectId,sourceSha256,policyVersion,allow,catalog,
  whisperPython,whisperModel,visionPython,faceModel,reviewProvider,select,authorizedMotion,exportWhere='auto'}){
  check([data,whisperPython,whisperModel,visionPython,faceModel].every(isAbsolute)&&
    /^[0-9a-f]{64}$/.test(sourceSha256)&&typeof allow==='function','PRIVATE_SCOPE_REQUIRED');
  function local(m){
    check(m.src==='/media/sues_'+sourceSha256+'.mp4'&&m.sha256===sourceSha256,'SOURCE_SCOPE');
    return join(data,'media','sues_'+sourceSha256+'.mp4');
  }
  async function selected(media,words,measured){
    const d=await select(media,words);
    check(d?.sourceSha256===sourceSha256&&['confirmed','delegated'].includes(d.selection)&&
      d.evidenceRef,'SELECTION_REQUIRED');
    let silences;
    if(!d.cuts&&d.trimSilence===true){
      const {stderr}=await exec('ffmpeg',['-nostdin','-hide_banner','-nostats','-xerror',
        '-protocol_whitelist','file,pipe','-i',local(media),'-map','0:a:0','-vn',
        '-af','silencedetect=n=-39dB:d=0.85','-f','null','-'],offline);
      silences=[...stderr.matchAll(/silence_start: ([-.\de+]+)[\s\S]*?silence_end: ([-.\de+]+)/gi)]
        .map(m=>[Number(m[1]),Number(m[2])]).filter(pair=>pair.every(Number.isFinite));
    }
    return {...measured,silences,cuts:d.cuts,joins:d.joins,corrections:d.corrections,breaks:d.breaks,
      hold:d.hold,anchors:d.anchors,roles:d.roles,emphasis:d.emphasis,selection:d.selection,evidence:d.evidenceRef};
  }
  return {
    data,policyVersion,exportWhere,maxBytes:2**31,
    async authorize(step,context){
      check((context.run?.projectId??context.projectId)===projectId,'PROJECT_SCOPE');
      if(context.sha256)check(context.sha256===sourceSha256,'SOURCE_SCOPE');
      // The installation's trusted owner/Director authority must check this specific operation.
      const r=await allow(step,context);
      check(r?.allowed===true&&r.expiresAt>Date.now()&&r.projectId===projectId&&
        r.sourceSha256===sourceSha256&&r.spend===false&&r.publish===false&&
        typeof r.authorizationRef==='string'&&r.authorizationRef.length>=12,'AUTHORITY_REQUIRED');
      return r.authorizationRef;
    },
    async transcribe(media){
      const {stdout}=await exec(whisperPython,['-B','-c',whisper,whisperModel,local(media)],offline);
      return JSON.parse(stdout);
    },
    async observe(media,words){
      const dir=await fs.mkdtemp(join(data,'.sues-runs','vision-'));
      const file=join(dir,'sample.json');
      await exec(visionPython,['-B',vision,local(media),'--model',faceModel,'--out',file,'--sample-fps','4'],offline);
      const measured=geometry(JSON.parse(await fs.readFile(file,'utf8')));
      return selected(media,words,measured);
    },
    async reselect(media,words,observation){
      const {kind,zone,captionY,eyeAnchor,sampleCount,timestampFallbacks}=observation;
      return selected(media,words,{kind,zone,captionY,eyeAnchor,sampleCount,timestampFallbacks});
    },
    async resolveAssets(a,styles){
      const audio=soundtrack(await catalog(),a);
      return {...audio,motion:await authorizedMotion?.(a,styles)};
    },
    async verifyAsset(m){
      return (await catalog()).some(c=>c.id===m.id&&c.src===m.src&&c.sha256===m.sha256&&c.status==='registered'&&
        c.commercialUse===true&&c.rightsRef===m.rightsRef&&c.creativeScope?.includes(sourceSha256));
    },
    reviews:reviewProvider
  };
}
