import test from 'node:test';
import assert from 'node:assert/strict';
import {analyse,choose,direct,hash,tapestryTiming} from '../../src/engine-next/studio/director.js';
import {applyNative,preflight} from '../../src/engine-next/studio/native.js';

const media={id:'source',duration:6.2,sha256:'a'.repeat(64),audioChannels:1};
const observation={kind:'presenter',eyeAnchor:{x:572,y:470,evidenceRef:'fixture eyes 1'},emphasis:['w2']};
const transcript={words:[['Mira.',.1,.7],['Recuerda',1.2,2],['respirar',2.4,3],['sin',3.3,3.8],['prisa.',4.1,5.8]]};
const a=analyse(media,transcript,observation);
const audio={rightsRef:'test',kind:'audio',name:'test'};
const assets={music:{...audio,id:'bed',duration:12},sfx:{...audio,id:'fx',duration:.1}};
const options={a,media,assets,style:'intimate',sequence:'seq_demo'};
const plan=direct(options);
const project={width:1080,height:1920,fps:30,revision:1,sequence:'seq_demo',media:[media,assets.sfx,assets.music],clips:plan.clips};
test('speech positions, pauses, quotation, negation and repeat occurrence are preserved',()=>{
 assert.deepEqual(a.map,[{sourceStart:0,sourceEnd:6.2,editIn:0,editOut:186}]);
 assert.equal(a.pauses[0].end,36);
 assert.equal(a.phrases[1].role,'moral');
 assert.ok(plan.sheet[1].keyWords.includes('w2'));
 assert.ok(plan.sheet[1].visual.some(id=>plan.clips.find(c=>c.id===id).props.text==='sin'));
 assert.equal(plan.clips.find(c=>c.name==='Portada').props.text,'Mira.');
 assert.equal(plan.clips.filter(c=>c.name?.startsWith('caption · pw1')).length,0);
 const quote=analyse(media,{words:[['«Respira»',.1,.4],['respira',.5,.9]]},observation);
 assert.equal(quote.phrases[0].role,'moral');
 assert.notEqual(quote.words[0].id,quote.words[1].id);
});
test('all three choices share the same analysis, duration and source',()=>{
 assert.deepEqual(choose('auto',null,a),['editorial']);
 assert.deepEqual(choose('style','intimate',a),['intimate']);
 assert.throws(()=>choose('style','invented',a));
 const variants=choose('three',null,a).map(style=>direct({...options,style}));
 assert.equal(new Set(variants.map(v=>hash(v.clips))).size,3);
 assert.ok(variants.every(v=>v.story.analysis===a.fingerprint&&v.clips[0].duration===6.2));
});
test('MG27 slots use the speech pivot, not half of the composition',()=>{
 const [dark,light]=tapestryTiming(0,72,186);
 assert.ok(dark.at(-1)<72&&light[0]>72&&light[0]<93);
 assert.throws(()=>tapestryTiming(0,1,2));
});
test('reject missing timing, insufficient speech and unlicensed materials',()=>{
 assert.throws(()=>analyse(media,{words:[]}));
 assert.throws(()=>analyse(media,{words:[['a',0,.4],['b',.3,1]]}));
 assert.throws(()=>direct({...options,assets:{sfx:{...assets.sfx,rightsRef:''}}}));
 assert.throws(()=>direct({...options,a:{...a,observation:{}}}));
 assert.throws(()=>preflight({...project,media:[]},plan));
 assert.equal(preflight(project,plan).projectFingerprint,hash(project));
});
function hostFor(p){
 let project=structuredClone(p);let calls=0;
 const update=obj=>{obj.clips[0].name='Cambiado';};
 const host={read:()=>structuredClone(project),active:()=>'p_test',applyPatch:update,authorize:async()=>true,
  patch:async()=>{calls++;update(project);project.revision++;},count:()=>calls};
 const run={expected:hash(project),projectId:'p_test',receipts:[]};
 return {host,run};
}
const ops=[{op:'updateClip',id:plan.clips[0].id,set:{name:'Cambiado'}}];
test('reject stale revision, invalid TAV or denied authorization before mutation',async()=>{
 for(const issue of ['revision','tav','authorization']){
  const {host,run}=hostFor(project),candidate=structuredClone(plan);
  if(issue==='revision')run.expected='0'.repeat(64);
  if(issue==='tav')candidate.evidence.pairs=[];
  if(issue==='authorization')host.authorize=async()=>{throw Error('denied')};
  await assert.rejects(applyNative(host,run,candidate,ops,()=>{}));
  assert.equal(host.count(),0);
 }
});
test('recover uncertain native ack without replaying the same write',async()=>{
 const {host,run}=hostFor(project),patch=host.patch;
 host.patch=async()=>{await patch();throw Error('lost response');};
 await assert.rejects(applyNative(host,run,plan,ops,()=>{}));
 await applyNative(host,run,plan,ops,()=>{});
 assert.equal(host.count(),1);assert.equal(run.receipts.length,1);assert.equal(run.expected,hash(host.read()));
});
import {geometry,soundtrack} from '../../src/engine-next/studio/private-policy.js';
test('measure eyes in cover coordinates and reject insufficient samples',()=>{
 const face={y:360,height:270,leftEye:{x:240,y:410},rightEye:{x:300,y:410}};
 const frame={frameWidth:540,frameHeight:960,faces:[face]};
 const g=geometry({frames:[frame]});
 assert.equal(g.eyeAnchor.x,540);assert.equal(g.eyeAnchor.y,820);assert.equal(g.zone,'above-head');
 assert.throws(()=>geometry({frames:[frame,{faces:[]}]}));
});
test('catalog excludes assets missing rights, project scope, registration or duration',()=>{
 const item={...audio,status:'registered',sha256:'b'.repeat(64),commercialUse:true,creativeScope:[media.sha256]};
 const catalog=[{...item,role:'music',id:'m',duration:9},{...item,role:'sfx',id:'s',duration:.24}];
 assert.equal(soundtrack(catalog,a).sfx.id,'s');
 for(const change of [{duration:2},{commercialUse:false},{status:'prepared'},{creativeScope:[]},{rightsRef:null}]){
  assert.throws(()=>soundtrack([{...catalog[0],...change},catalog[1]],a));
 }
});
