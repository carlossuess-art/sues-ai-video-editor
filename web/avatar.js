
const $=x=>document.getElementById(x);
const headers={'x-sues-request':'editor'};
async function api(path,body){const r=await fetch('/api/avatar/heygen/'+path,{headers:{...headers,...(body?{'Content-Type':'application/json'}:{})},...(body?{method:'POST',body:JSON.stringify(body)}:{})});const x=await r.json();if(!r.ok)throw Error(x.error||'Error de API');return x}
function fail(e){$('status').textContent=e.message}
let looks=[];
function refreshLooks(){const el=$('looks');el.options.length=1;$('avatar').value='';for(const look of looks){if(look.status!=='completed'||!look.supported_api_engines?.includes($('engine').value))continue;const option=document.createElement('option');option.value=look.id;option.textContent=look.name||look.id;el.append(option)}}
$('engine').onchange=refreshLooks;
api('capabilities').then(x=>{$('health').textContent=x.configured?(x.generationEnabled?'HeyGen preparado para pruebas con autorización':'HeyGen configurado, generación bloqueada por seguridad'):'Falta configurar la clave HeyGen en el servidor';$('generate').disabled=!x.generationEnabled;$('uploadAudio').disabled=!x.configured;if(x.configured){api('looks').then(y=>{looks=y.data||[];refreshLooks()}).catch(fail)}}).catch(fail);
$('looks').onchange=()=>{$('avatar').value=$('looks').value};
$('generate').onclick=async()=>{try{$('status').textContent='Enviando…';const x=await api('generate',{avatarId:$('avatar').value,script:$('script').value,voiceId:$('voice').value||undefined,audioUrl:$('audio').value||undefined,audioAssetId:$('audioAsset').value||undefined,engine:$('engine').value,approved:$('approve').checked});$('videoId').value=x.data?.video_id||x.data?.id||'';$('status').textContent='Solicitud recibida. Comprueba el estado.'}catch(e){fail(e)}};
$('check').onclick=async()=>{try{const x=await api('videos/'+encodeURIComponent($('videoId').value));const data=x.data||x;$('status').textContent='Estado: '+(data.status||'sin especificar');$('result').replaceChildren();if(data.video_url){const u=new URL(data.video_url);if(u.protocol!=='https:')throw Error('URL de vídeo no segura');const a=document.createElement('a');a.textContent='Abrir / descargar MP4';a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';$('result').append(a)}}catch(e){fail(e)}};

$('uploadAudio').onclick=async()=>{const btn=$('uploadAudio');try{
 const file=$('audioFile').files[0];
 if(!file||file.size>32000000||!$('audioConsent').checked)throw Error('Selecciona MP3/WAV de hasta 32 MB y autoriza el envío');
 const mime=/[.]wav$/i.test(file.name)?'audio/wav':/[.]mp3$/i.test(file.name)?'audio/mpeg':'';
 if(!mime)throw Error('Formato no admitido');
 btn.disabled=true;
 const r=await fetch('/api/avatar/heygen/audio',{method:'POST',headers:{...headers,'Content-Type':mime,'x-sues-audio-consent':'yes'},body:file});
 const x=await r.json();if(!r.ok||!x.asset_id)throw Error(x.error||'No se pudo subir');
 $('audioAsset').value=x.asset_id;$('script').value='';$('audio').value='';$('status').textContent='Audio subido. La generación sigue requiriendo autorización.';
}catch(e){fail(e)}finally{btn.disabled=false;$('audioConsent').checked=false}};
