import {spawn} from 'node:child_process';
import {join} from 'node:path';
import {reviewNativeFirstPass} from '../sues-delivery-gate.js';
import tav from '../sues-mobile-tav01.cjs';
import {hash,requireThat as check} from './director.js';

export async function directorPatch(app,port,args){
  const proc=spawn(process.execPath,[join(app,'mcp-server.js')],{
    cwd:app,env:{...process.env,FABLECUT_PORT:String(port),FABLECUT_NO_AUTOSTART:'1'},
    stdio:['pipe','pipe','ignore'],timeout:60000});
  const msg={jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'fablecut_director_patch_project',arguments:args}};
  const response=new Promise((resolve,reject)=>{
    let buf='';
    proc.stdout.on('data',d=>{buf+=d;});
    proc.once('error',reject);
    proc.stdin.on('error',reject);
    proc.once('close',()=>{try{resolve(JSON.parse(buf.trim()))}catch{reject(Error('PATCH_UNCERTAIN'))}});
  });
  proc.stdin.end(JSON.stringify(msg)+'\n');
  const r=await response;
  check(r.id===1&&r.result&&!r.result.isError,'PATCH_REJECTED');
}

export function preflight(project,plan){
  check(project.sequence===plan.sequence&&project.width===1080&&project.height===1920&&project.fps===30,'SEQUENCE_BINDING');
  const roles={projectFingerprint:hash(project),roles:plan.roles,mattePairs:[]};
  const gate=reviewNativeFirstPass(project,roles);
  check(!gate.issues.length,'FIRST_PASS_'+(gate.issues[0]?.rule||''));
  return roles;
}

// Dedicated native path, one atomic patch per sequence. Keep the experimental ledger separate.
export async function applyNative(host,run,plan,ops,save){
  const before=host.read();
  check(host.active()===run.projectId,'PROJECT_CHANGED');
  if(run.intent&&hash(before)===run.intent.after){
    check(run.intent.ops===hash(ops),'UNCERTAIN_PATCH');
    return commit(before);
  }
  check(hash(before)===run.expected&&before.fps===30,'REVISION_CONFLICT');
  const directorContext={projectId:run.projectId,baseFingerprint:run.expected,
    story:plan.story,evidence:plan.evidence,patchFingerprint:hash(ops)};
  const args={directorContext,baseRevision:before.revision,ops};
  const guard=tav.reviewMobileDirectorContext(directorContext,before,run.projectId,before.revision,ops);
  check(!guard.issues.length,'TAV_BLOCKED');
  const candidate=structuredClone(before);
  host.applyPatch(candidate,structuredClone(ops),{});
  candidate.revision=before.revision+1;
  preflight(candidate,plan);
  await host.authorize('patch',{run,plan,args,candidate});
  check(hash(host.read())===run.expected&&host.active()===run.projectId,'REVISION_CONFLICT');
  run.intent={ops:hash(ops),before:run.expected,after:hash(candidate),revision:candidate.revision};
  save();
  await host.patch(args);
  const after=host.read();
  check(host.active()===run.projectId&&hash(after)===run.intent.after,'PATCH_UNCERTAIN');
  return commit(after);
  function commit(project){
    const roles=preflight(project,plan);
    run.receipts.push({...run.intent,sequence:plan.sequence,operationIds:plan.clips.map(c=>c.id)});
    run.expected=hash(project);
    delete run.intent;
    return roles;
  }
}
