/** HeyGen V3 adapter. No calls are made unless a key is configured. */
const BASE='https://api.heygen.com';
const ENGINES=new Set(['avatar_iii','avatar_iv','avatar_v','heygen-avatar-6','heygen-avatar-6-turbo']);
const ID=/^[a-zA-Z0-9_-]{1,128}$/;
export class HeyGenError extends Error {
 constructor(status){super(status===401||status===403?'HeyGen credentials or entitlement rejected':status===429?'HeyGen rate limit':'HeyGen request failed');this.status=status;}
}
export function createHeyGen({apiKey=process.env.HEYGEN_API_KEY,fetcher=fetch,allowCharge=process.env.HEYGEN_ALLOW_PAID_GENERATION==='true'}={}){
 const required=()=>{if(!apiKey)throw new Error('HeyGen API key not configured');};
 async function request(method,path,payload){
  required();
  const response=await fetcher(BASE+path,{method,headers:{'x-api-key':apiKey,'Accept':'application/json',...(payload?{'Content-Type':'application/json'}:{})},...(payload?{body:JSON.stringify(payload)}:{}) ,signal:AbortSignal.timeout(30000),redirect:'error'});
  if(!response.ok)throw new HeyGenError(response.status);
  return response.json();
 }
 return {
  configured:()=>Boolean(apiKey),
  canGenerate:()=>Boolean(apiKey&&allowCharge),
  async listAvatars(){return request('GET','/v3/avatars');},
  async getProfile(){return request('GET','/v3/users/me');},
  async uploadAudio({bytes,mime,approved=false}){
   if(!approved)throw new Error('Audio transfer requires explicit approval');
   required();
   if(!Buffer.isBuffer(bytes)||bytes.length===0||bytes.length>32000000||!['audio/mpeg','audio/wav'].includes(mime))throw new Error('MP3 or WAV up to 32 MB required');
   const form=new FormData();
   form.append('file',new Blob([bytes],{type:mime}),mime==='audio/wav'?'voice.wav':'voice.mp3');
   const response=await fetcher(BASE+'/v3/assets',{method:'POST',headers:{'x-api-key':apiKey,'Accept':'application/json'},body:form,signal:AbortSignal.timeout(60000),redirect:'error'});
   if(!response.ok)throw new HeyGenError(response.status);
   const id=(await response.json()).data?.asset_id;
   if(!ID.test(id||''))throw new Error('Invalid audio asset response');
   return {asset_id:id};
  },
  async listLooks(){
   const data=[],seen=new Set();let token='';
   for(let i=0;i<30;i++){
    const page=await request('GET','/v3/avatars/looks?avatar_type=digital_twin&ownership=private'+(token?'&token='+encodeURIComponent(token):''));
    if(!Array.isArray(page.data))throw new Error('Invalid looks response');
    data.push(...page.data);
    if(!page.has_more)return {data,has_more:false};
    token=page.next_token;
    if(typeof token!=='string'||!token||seen.has(token))throw new Error('Invalid looks pagination');
    seen.add(token);
   }
   throw new Error('Looks pagination limit');
  },
  async getLook(id){if(!ID.test(id||''))throw new Error('Invalid look ID');return request('GET','/v3/avatars/looks/'+encodeURIComponent(id));},
  async getVideo(id){if(!ID.test(id))throw new Error('Invalid video ID');return request('GET','/v3/videos/'+encodeURIComponent(id));},
  async createVideo({avatarId,script,voiceId,audioUrl,audioAssetId,engine='avatar_iii',approved=false}){
   if(!allowCharge||!approved)throw new Error('Paid generation requires explicit approval');
   if(!ID.test(avatarId||''))throw new Error('Invalid avatar ID');
   if(!ENGINES.has(engine))throw new Error('Unsupported engine');
   const hasAsset=typeof audioAssetId==='string'&&audioAssetId.trim().length>0;
   if(hasAsset&&!ID.test(audioAssetId))throw new Error('Invalid audio asset ID');
   const hasText=typeof script==='string'&&script.trim().length>0;
   const hasAudio=typeof audioUrl==='string'&&audioUrl.trim().length>0;
   if(Number(hasText)+Number(hasAudio)+Number(hasAsset)!==1)throw new Error('Provide exactly one script, audio URL or audio asset ID');
   if(hasText&&(script.length>4000||(voiceId&&!ID.test(voiceId))))throw new Error('Invalid script or voice ID');
   if(hasAudio){const u=new URL(audioUrl);if(u.protocol!=='https:'||u.username||u.password)throw new Error('HTTPS audio URL required');}
   if(engine!=='avatar_iii'){
    const look=(await request('GET','/v3/avatars/looks/'+encodeURIComponent(avatarId))).data;
    if(look?.id!==avatarId||!look.supported_api_engines?.includes(engine)||look.status!=='completed'||look.avatar_type!=='digital_twin')throw new Error('Look not verified for selected engine');
   }
   const input=hasText?{script:script.trim(),...(voiceId?{voice_id:voiceId}:{})}:hasAsset?{audio_asset_id:audioAssetId}:{audio_url:audioUrl};
   return request('POST','/v3/videos',{type:'avatar',avatar_id:avatarId,engine:{type:engine},aspect_ratio:'9:16',resolution:'1080p',output_format:'mp4',...input});
  }
 };
}
