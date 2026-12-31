import fs from 'node:fs';
import {join,basename} from 'node:path';
import {execFileSync} from 'node:child_process';
import {parentPort,workerData} from 'node:worker_threads';
import {prepareFullFrameEvidence,verifyFullFrameEvidence,validateAllFrameReview,
  verifyMobilePreview,deliveryDecision} from '../sues-delivery-gate.js';
import {requireThat as check} from './director.js';

function cmd(tool,args){return execFileSync(tool,args,{timeout:300000,encoding:'utf8',maxBuffer:2**23});}
function verify(file,probe){
  const [video]=probe.streams.filter(s=>s.codec_type==='video');
  check(video?.codec_name==='h264'&&video.width===1080&&video.height===1920&&video.avg_frame_rate==='30/1'&&
    probe.streams.some(s=>s.codec_name==='aac'),'HD_FORMAT');
  cmd('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-']);
}
async function inspect({renderFile,previewFile,port,dir,index}){
  verify(renderFile,JSON.parse(cmd('ffprobe',['-v','error','-show_streams','-of','json',renderFile])));
  const frames=join(dir,'frames');
  const manifest=(fs.existsSync(join(frames,'manifest.json'))?verifyFullFrameEvidence:prepareFullFrameEvidence)({renderFile,dir:frames,index});
  const kbps=Math.min(2400,Math.floor(74000*30/index.durationFrames)-112);
  cmd('ffmpeg',['-v','error','-y','-threads','2','-i',renderFile,'-vf','scale=540:960:flags=lanczos',
    '-c:v','libx264','-pix_fmt','yuv420p','-threads','2','-b:v',kbps+'k','-maxrate',kbps+'k','-bufsize',kbps*2+'k',
    '-c:a','aac','-b:a','96k','-movflags','+faststart',previewFile]);
  const preview=await verifyMobilePreview({file:previewFile,index,renderFile,privateRangeUrl:'http://127.0.0.1:'+port+'/exports/'+basename(previewFile)});
  return {preview,manifestSha256:manifest.manifestSha256};
}
export function review({dir,index,renderFile,previewFile,preview,review,mobileReview}){
  const manifest=verifyFullFrameEvidence({renderFile,dir:join(dir,'frames'),index});
  const qa=validateAllFrameReview(index,manifest,review);
  check(new Set(review.passes.map(p=>p.reviewer.trim().toLowerCase())).size===2,'REVIEWERS_REQUIRED');
  check(cmd('sha256sum',[previewFile]).split(' ')[0]===preview.previewSha256,'PREVIEW_CHANGED');
  return deliveryDecision({index,qa,preview,mobileReview});
}
if(parentPort&&workerData?.renderFile)inspect(workerData).then(r=>parentPort.postMessage(r)).catch(e=>parentPort.postMessage({error:e.message.split('\n')[0].slice(0,80)}));
