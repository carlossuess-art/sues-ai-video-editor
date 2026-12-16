import test from 'node:test';
import assert from 'node:assert/strict';
import {createHeyGen,HeyGenError} from '../src/heygen-avatar.js';
test('paid calls are disabled by default',async()=>{
 const client=createHeyGen({apiKey:'fake',fetcher:()=>{throw Error('Network called')}});
 await assert.rejects(client.createVideo({avatarId:'avatar1',script:'Hola',voiceId:'voice1',approved:true}),/Paid generation/);
});
test('explicit approved request uses V3 avatar iii and server-only key',async()=>{
 let req;
 const client=createHeyGen({apiKey:'private',allowCharge:true,fetcher:async(url,options)=>{req={url,options};return {ok:true,json:async()=>({data:{id:'vid1'}})};}});
 await client.createVideo({avatarId:'avatar1',script:'Hola',voiceId:'voice1',approved:true});
 assert.equal(req.url,'https://api.heygen.com/v3/videos');
 assert.equal(req.options.headers['x-api-key'],'private');
 assert.equal(JSON.parse(req.options.body).engine.type,'avatar_iii');
 assert.equal(JSON.parse(req.options.body).voice_id,'voice1');
});
test('reject invalid and ambiguous inputs and prevent network',async()=>{
 const client=createHeyGen({apiKey:'x',allowCharge:true,fetcher:()=>{throw Error('Network called')}});
 for(const args of [{avatarId:'../x',script:'Hi',voiceId:'v'}, {avatarId:'a',script:'x',audioUrl:'https://example.com/a.mp3'}, {avatarId:'a',audioUrl:'http://example.com/a.mp3'}]){
  await assert.rejects(client.createVideo({...args,approved:true}));
 }
});
test('sanitizes upstream failure, verifies video ID and permits safe polling',async()=>{
 const bad=createHeyGen({apiKey:'secret',fetcher:async()=>({ok:false,status:401})});
 await assert.rejects(bad.getVideo('valid'),e=>e instanceof HeyGenError&&e.status===401&&!e.message.includes('secret'));
 await assert.rejects(bad.getVideo('../../foo'),/Invalid video ID/);
 const ok=createHeyGen({apiKey:'x',fetcher:async(url)=>({ok:true,json:async()=>({data:{status:'completed',video_url:'https://cdn.test/v.mp4',requested:url}})})});
 assert.equal((await ok.getVideo('v1')).data.status,'completed');
});
test('Digital Twin looks list uses documented endpoint and optional avatar default voice',async()=>{
 const calls=[];const client=createHeyGen({apiKey:'fake',allowCharge:true,fetcher:async(url,opts)=>{calls.push({url,opts});return {ok:true,json:async()=>({data:[]})}}});
 await client.listLooks();assert.equal(calls[0].url,'https://api.heygen.com/v3/avatars/looks?avatar_type=digital_twin&ownership=private');
 await client.createVideo({avatarId:'lk_123',script:'Texto breve',approved:true});
 assert.equal(JSON.parse(calls[1].opts.body).voice_id,undefined);
});
test('Avatar V and 6 require a verified compatible Digital Twin look and send asset audio',async()=>{
 for(const engine of ['avatar_v','heygen-avatar-6','heygen-avatar-6-turbo']){
  const calls=[];
  const client=createHeyGen({apiKey:'fake',allowCharge:true,fetcher:async(url,opts)=>{
   calls.push({url,opts});return {ok:true,json:async()=>opts.method==='GET'?{data:{id:'lk1',avatar_type:'digital_twin',status:'completed',supported_api_engines:[engine]}}:{data:{video_id:'vid1'}}};
  }});
  await client.createVideo({avatarId:'lk1',audioAssetId:'asset1',engine,approved:true});
  assert.equal(calls.length,2);
  assert.equal(calls[0].opts.method,'GET');
  const body=JSON.parse(calls[1].opts.body);
  assert.deepEqual(body.engine,{type:engine});
  assert.equal(body.audio_asset_id,'asset1');
  assert.equal(body.script,undefined);
  assert.equal(body.aspect_ratio,'9:16');
 }
});
test('incompatible or unfinished looks never reach a billable POST',async()=>{
 for(const look of [{id:'lk1',status:'processing',avatar_type:'digital_twin',supported_api_engines:['avatar_v']},{id:'lk1',status:'completed',avatar_type:'digital_twin',supported_api_engines:['avatar_iii']},{}]){
  const calls=[];
  const client=createHeyGen({apiKey:'fake',allowCharge:true,fetcher:async(url,opts)=>{calls.push(opts.method);return {ok:true,json:async()=>({data:look})}}});
  await assert.rejects(client.createVideo({avatarId:'lk1',script:'Hola',engine:'avatar_v',approved:true}),/Look not verified/);
  assert.deepEqual(calls,['GET']);
 }
});
test('account preflight and paginated looks use only GET',async()=>{
 const calls=[];
 const client=createHeyGen({apiKey:'fake',fetcher:async(url,opts)=>{calls.push({url,method:opts.method});return {ok:true,json:async()=>url.endsWith('users/me')?{data:{billing_type:'wallet'}}:url.includes('token=')?{data:[{id:'lk2'}],has_more:false}:{data:[{id:'lk1'}],has_more:true,next_token:'a+b'}}}});
 assert.equal((await client.getProfile()).data.billing_type,'wallet');
 assert.deepEqual((await client.listLooks()).data.map(l=>l.id),['lk1','lk2']);
 assert.ok(calls.every(c=>c.method==='GET'));
 assert.ok(calls[2].url.endsWith('token=a%2Bb'));
});
test('ambiguous asset inputs and unapproved Avatar V are blocked offline',async()=>{
 const client=createHeyGen({apiKey:'fake',allowCharge:true,fetcher:()=>{throw Error('Network called')}});
 for(const args of [{script:'Hola',audioAssetId:'asset1',approved:true},{audioAssetId:'../asset',approved:true},{script:'Hola',approved:false}]){
  await assert.rejects(client.createVideo({avatarId:'lk1',engine:'avatar_v',...args}),e=>!e.message.includes('Network called'));
 }
});
test('audio upload is multipart, bounded, and requires separate transfer approval',async()=>{
 const calls=[];const bytes=Buffer.from('RIFF synthetic fixture');
 const client=createHeyGen({apiKey:'fake',fetcher:async(url,opts)=>{calls.push({url,opts});return {ok:true,json:async()=>({data:{asset_id:'asset123',url:'https://test.invalid/private'}})}}});
 await assert.rejects(client.uploadAudio({bytes,mime:'audio/wav'}),/approval/);
 await assert.rejects(client.uploadAudio({bytes,mime:'text/plain',approved:true}),/MP3 or WAV/);
 assert.equal(calls.length,0);
 assert.deepEqual(await client.uploadAudio({bytes,mime:'audio/wav',approved:true}),{asset_id:'asset123'});
 assert.equal(calls[0].url,'https://api.heygen.com/v3/assets');
 assert.equal(calls[0].opts.body.get('file').name,'voice.wav');
 assert.deepEqual(Buffer.from(await calls[0].opts.body.get('file').arrayBuffer()),bytes);
});
