// Loaded by the isolated FableCut V1.1 page, not the renderer's headless tab.
(()=>{
 if(new URLSearchParams(location.search).has('exportJob')||document.getElementById('suesTake'))return;
 const box=document.createElement('div');
 box.id='suesTake';
 const toolbar=document.querySelector('.topbar');
 (toolbar||document.body).prepend(box);
 const touch=document.createElement('style');
 touch.textContent=`
 #suesTake{flex:none}
 @media(max-width:760px){
 .app .topbar{min-height:60px;flex-basis:60px}
 .topbar #btnProjectsDash,.topbar #btnExport{min-height:48px;padding-inline:7px;font-size:16px}
 .app #suesMobileDock{overflow-x:auto;scroll-snap-type:x proximity;min-height:60px;flex-basis:60px}
 .app #suesMobileDock button,.app #suesToolRail button{flex:none;min-height:50px;font-size:18px;padding-inline:12px;scroll-snap-align:start}
 .app #suesToolRail{flex-basis:60px}
 .app .timeline-toolbar{flex-basis:54px;min-height:54px}
 .app .timeline-toolbar button{min-height:44px;font-size:16px}
 #vuMeter{max-height:100px;transform:scale(.68);transform-origin:bottom right}
 }`;
 document.head.append(touch);
 const root=box.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{--ink:#201d26;--paper:#fbf8f2;--accent:#ff783d;color:var(--ink);font:500 20px/1.36 system-ui,sans-serif;letter-spacing:-.024em;color-scheme:light}
 *{box-sizing:border-box;min-width:0} [hidden]{display:none!important}
 dialog{width:100%;height:100dvh;max-width:none;max-height:none;position:fixed;inset:0;margin:0;border:0;white-space:normal;text-align:left;color:inherit;background:var(--paper);overflow:auto;padding:max(18px,env(safe-area-inset-top)) clamp(16px,5vw,50px) max(36px,env(safe-area-inset-bottom))}
 main{max-width:810px;margin:auto}header,nav,.line{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}
 header{border-bottom:1px solid #d6cfca;padding-bottom:14px}
 strong{display:flex;gap:10px;align-items:center;font-size:22px}
 i{display:inline-block;width:29px;height:29px;background:repeating-linear-gradient(110deg,var(--accent) 0 6px,transparent 6px 10px);border-radius:50%}
 h1,h2,p{margin:0;overflow-wrap:anywhere}h1{font-size:clamp(37px,7vw,57px);line-height:1.03;letter-spacing:-.054em;margin:32px 0 14px;font-weight:790}
 nav{justify-content:flex-start;margin:16px 0}nav select{width:100%} .cols .stack{margin-top:0}.links{gap:8px;display:flex;flex-wrap:wrap;justify-content:space-between;margin-top:18px} h2{font-size:27px;letter-spacing:-.045em;margin:26px 0 12px}
 p{color:#544d55;margin-bottom:18px}
 textarea{resize:vertical}input[type=checkbox]{width:30px;min-height:30px;height:30px;vertical-align:middle}input[type=file]{font-size:18px}label{min-height:56px}details p{margin-bottom:0}
 button,a,select,input,textarea{font:inherit;letter-spacing:inherit;color:inherit;min-height:56px;max-width:100%;border:1px solid #b6ada7;border-radius:17px;padding:12px 16px;background:white;overflow-wrap:anywhere;touch-action:manipulation}
 button,a{cursor:pointer;font-weight:690;text-align:center;text-decoration:none;display:inline-flex;justify-content:center;gap:12px;align-items:center}
 :focus-visible{outline:4px solid #1862c9;outline-offset:3px}
 .main{width:100%;background:var(--accent);color:#201710;border:0;font-size:23px;min-height:68px}
 .action{background:var(--ink);border:none;color:white}
 .flat{border:none;padding:8px;background:transparent;text-decoration:underline;text-underline-offset:5px}
 .hero{border-radius:28px;padding:22px;overflow:hidden;position:relative;color:white;background:radial-gradient(ellipse at 105% 0%,#874431,transparent 59%),linear-gradient(127deg,#292532,#171620)}
 .hero p{color:#e4dadd}.hero .line{align-items:center;margin:0 0 20px}
 .stamp{width:100px;height:76px;flex:none;transform:rotate(-9deg)}
 .hero b{font-size:22px;max-width:54%;line-height:1.14}
 .empty{border-top:1px solid #dbd5ce;padding:15px 0}
 .stack{display:grid;gap:13px;margin:12px 0}.stack>*{width:100%}
 .choice{justify-content:flex-start;text-align:left}
 .choice:before{content:'';border:2px solid #938b85;border-radius:50%;width:18px;height:18px;flex:none}
 .choice[aria-pressed=true]{background:#ffeadf;border:2px solid #b4410f}
 .choice[aria-pressed=true]:before{border:6px solid #a83b0c;width:10px;height:10px}
 .tag{color:#743213;font-weight:750}
 .error{padding:16px;background:#ffe1d3;border-left:5px solid #ac3704;border-radius:10px;color:#712300;margin:16px 0}
 progress{width:100%;height:18px;accent-color:#a53a12}
 video{display:block;background:#16141b;aspect-ratio:9/16;max-height:40dvh;max-width:100%;margin:auto;border-radius:18px}
 summary{cursor:pointer;padding:16px 0;font-weight:740;min-height:56px}
 #return{border:0;background:var(--accent);color:#201710;font-size:18px;min-height:50px;padding:10px 12px;white-space:nowrap}
 @media(min-width:680px){.cols{display:grid;gap:28px;grid-template-columns:1fr 1fr;align-items:start}.hero{padding:30px}.hero .line{margin-bottom:35px}video{max-height:65dvh}h1{margin-top:52px}}
 </style>
 <button id="return" class="action">Mis reels</button>
 <dialog aria-label="SUES Studio"><main>
 <header><strong><i></i>SUES Studio</strong><button id="advanced" class="flat">Editor</button></header>
 <input type="file" id="file" accept="video/mp4,video/quicktime" hidden>
 <section id="content"></section><p id="status" role="status" aria-live="polite"></p>
 <div id="error" class="error" role="alert" hidden></div>
 </main></dialog>`;
 const $=id=>root.getElementById(id),panel=root.querySelector('dialog'),main=$('content');
 const storage='sues.take.v1',labels={queued:'Preparando',upload:'Subiendo vídeo',analysis:'Analizando la voz',assets:'Buscando recursos',direct:'Preparando el guion',apply:'Montando las capas',export:'Exportando en HD',qa:'Comprobando imagen y audio'};
 let id=localStorage.getItem(storage),file,mode='auto',style='intimate',timer,pending=false,selected,shown;
 const btn=(label,fn,cls='')=>{const el=document.createElement('button');el.textContent=label;el.className=cls;el.onclick=fn;return el;};
 const el=(tag,text='',cls='')=>{const node=document.createElement(tag);node.className=cls;node.textContent=text;return node;};
 const showError=msg=>{$('error').hidden=!msg;$('error').textContent=msg||'';};
 const problems={SELECTION_UNCHANGED:'El director aún no ha cambiado los cortes. Se conservan tus versiones.',REVISION_CONFLICT:'El montaje cambió en el editor. He conservado tus cambios. Abre el editor para revisarlos.',
   ASSETS_REQUIRED:'Faltan recursos con derechos verificados.',OFFLINE_ASR_REQUIRED:'La transcripción local no está disponible.',
   KEEP_WORD_COUNT:'Conserva el número de palabras para mantener los tiempos. Para cambiar la frase completa, abre el editor.',
   SOURCE_PROFILE:'Usa un vídeo de hasta dos minutos con sonido.',UNCONFIGURED:'Falta conectar el entorno privado de edición.',
   BUSY:'Hay otra edición en curso. Vuelve a comprobar su progreso.',RECONCILE_JOB:'El trabajo se interrumpió. Comprueba la exportación antes de repetirla.',
   RESELECT_SOURCE:'Vuelve a elegir el vídeo para completar la subida.'};
 function reset(title){
   clearTimeout(timer);showError();$('status').textContent='';
   main.replaceChildren(el('h1',title));panel.scrollTop=0;
 }
 function pick(){ $('file').value='';$('file').click(); }
 // Only a coarse profile leaves this device. No reference audio, frames, URL,
 // free text or supplied names are sent to the project server.
 let reference=localStorage.getItem(storage+'.reference')||'';
 function brief(text){
   const t=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
   const pace=/rapid|agil|energ|dinamic/.test(t)?'fast':/lent|calm|pausa|seren/.test(t)?'slow':'normal';
   const frame=/primer plano|cerca|cerrado|detalle/.test(t)?'close':/abierto|general|amplio/.test(t)?'wide':'normal';
   const transition=/suave|fundid|gradual/.test(t)?'soft':/seco|directo|brusco/.test(t)?'cut':'normal';
   if([pace,frame,transition].every(v=>v==='normal'))throw Error('Escribe cómo quieres el ritmo, el plano o las transiciones.');
   return [pace,frame,transition].join('.');
 }
 async function observeReference(blob){
   if(!blob||blob.size>256*1024*1024)throw Error('Elige un vídeo propio de hasta 256 MB.');
   const v=el('video'),canvas=el('canvas'),src=URL.createObjectURL(blob);
   const next=name=>new Promise((resolve,reject)=>{
     const done=ok=>{clearTimeout(timer);v['on'+name]=v.onerror=null;ok?resolve():reject(Error('No pude leer el vídeo. Prueba con un MP4 local.'));};
     const timer=setTimeout(()=>done(false),10000);
     v['on'+name]=()=>done(true);v.onerror=()=>done(false);
   });
   try{
     v.muted=true;v.playsInline=true;v.preload='auto';
     const loaded=next('loadeddata');v.src=src;await loaded;
     if(!Number.isFinite(v.duration)||v.duration<1)throw Error('Necesito al menos un segundo de vídeo.');
     canvas.width=40;canvas.height=40;
     const ctx=canvas.getContext('2d',{willReadFrequently:true});
     let last,edges=0,centre=0,cuts=0,soft=0;
     const span=Math.min(36,v.duration),count=Math.min(48,Math.ceil(span*3));
     for(let i=0;i<count;i++){
       if(i){const done=next('seeked');v.currentTime=i*span/count;await done;}
       ctx.drawImage(v,0,0,40,40);
       const rgba=ctx.getImageData(0,0,40,40).data;
       let diff=0;
       for(let j=1;j<1600;j++){
         const k=j*4+1,x=j%40;
         if(last)diff+=Math.abs(rgba[k]-last[k]);
         const contrast=x?Math.abs(rgba[k]-rgba[k-4]):0;
         edges+=contrast;if(x>=10&&x<30&&Math.floor(j/40)>=8&&Math.floor(j/40)<32)centre+=contrast;
       }
       if(diff/1600>36)cuts++;else if(diff/1600>14)soft++;
       last=rgba;
     }
     return [cuts/span>.42?'fast':(cuts+soft)/span<.24?'slow':'normal',
       centre/edges>.43?'close':centre/edges<.22?'wide':'normal',
       cuts>soft?'cut':soft>cuts?'soft':'normal'].join('.');
   }finally{v.removeAttribute('src');v.load();URL.revokeObjectURL(src);}
 }
 async function remoteReference(value){
   let url;
   try{url=new URL(value);}catch{throw Error('Usa un enlace HTTPS directo al vídeo autorizado.');}
   const h=url.hostname.toLowerCase();
   if(url.protocol!=='https:'||url.username||url.password||url.port||!/^([a-z0-9-]+\.)+[a-z]{2,}$/.test(h)||/\.(local|internal|home|test|invalid|localhost)$/.test(h))
     throw Error('Usa un vídeo propio o una URL pública HTTPS directa.');
   const response=await fetch(url,{credentials:'omit',redirect:'error',mode:'cors',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(25000)});
   const size=Number(response.headers.get('Content-Length'));
   if(!response.ok||!response.headers.get('Content-Type')?.startsWith('video/')||!size||size>256*1024*1024){
     await response.body?.cancel();
     throw Error('Necesito un enlace directo a vídeo con tamaño conocido y acceso público. También puedes usar un archivo.');
   }
   const stream=response.body.getReader(),chunks=[];
   let bytes=0;
   try{
     for(;;){
       const {done,value}=await stream.read();if(done)break;
       bytes+=value.byteLength;
       if(bytes>256*1024*1024)throw Error('La referencia supera 256 MB.');
       chunks.push(value);
     }
   }finally{await stream.cancel();}
   return observeReference(new Blob(chunks,{type:response.headers.get('Content-Type')}));
 }
 function referencePanel(){
   const details=el('details'),body=el('div','','stack'),state=el('p','','tag');
   const label={normal:'natural',fast:'ágil',slow:'pausado',close:'cercano',wide:'abierto',soft:'suave',cut:'directa'};
   const describe=()=>{
     const [pace,frame,entry]=reference.split('.');
     state.textContent=reference?'Ritmo '+label[pace]+' · plano '+label[frame]+' · entrada '+label[entry]:'Se usará el ritmo de la voz.';
   };
   describe();state.setAttribute('role','status');
   details.append(el('summary','Estilos y referencias'),body);
   const text=el('textarea'),url=el('input'),video=el('input'),consent=el('input'),labelOk=el('label');
   text.maxLength=400;text.rows=3;text.placeholder='Pausado, primer plano y entradas suaves';text.setAttribute('aria-label','Instrucciones de estilo');
   url.type='url';url.placeholder='https://…';url.setAttribute('aria-label','Enlace directo autorizado');
   video.type='file';video.accept='video/*';video.setAttribute('aria-label','Vídeo propio');
   consent.type='checkbox';labelOk.append(consent,' Tengo permiso para analizar esta referencia.');
   const apply=btn('Aplicar estilo',async()=>{
     const start=main.querySelector('#createReel');
     apply.disabled=true;
     if(start)start.disabled=true;
     try{
       const selected=video.files[0],link=url.value.trim(),note=text.value.trim();
       if([!!selected,!!link,!!note].filter(Boolean).length!==1)throw Error('Elige una sola fuente de estilo.');
       if(!note&&!consent.checked)throw Error('Confirma el permiso de uso primero.');
       state.textContent='Leyendo el ritmo…';
       const profile=note?brief(note):selected?await observeReference(selected):await remoteReference(link);
       if(!details.isConnected)return;
       localStorage.setItem(storage+'.reference',profile);reference=profile;describe();
       text.value=url.value=video.value='';consent.checked=false;
     }catch(e){state.textContent=(e instanceof TypeError?'No se pudo abrir el enlace. Usa un MP4 propio.':e.message)+' El estilo anterior se mantiene.';}
     finally{apply.disabled=false;if(start)start.disabled=false;}
   },'action');
   body.append(el('p','Elige una opción. Solo se guarda una estimación de ritmo, encuadre y entrada. No se copian imágenes, texto ni sonido.'),
     el('b','Instrucciones'),text,el('b','Vídeo propio'),video,el('b','URL pública de vídeo'),url,
     el('p','El navegador contacta con el origen al aplicar el enlace. Requiere acceso directo y permiso de lectura.'),labelOk,
     apply,state,btn('Quitar estilo',()=>{reference='';localStorage.removeItem(storage+'.reference');describe();},'flat'));
   return details;
 }
 function home(){
   reset('Crea tu reel');
   main.insertAdjacentHTML('beforeend',`<p>Empieza con una sola grabación.</p>
    <div class="cols"><div class="hero">
    <div class="line"><b>De tu cámara al montaje</b>
    <svg class="stamp" viewBox="0 0 110 82" aria-hidden="true"><rect x="30" y="9" width="72" height="67" rx="13" fill="#f3976c" transform="rotate(14 64 42)"/><rect x="6" y="9" width="78" height="65" rx="14" fill="#fff2df"/><path fill="#2a222a" d="M36 23L62 41 36 58Z"/><path stroke="#bf4c1f" stroke-width="4" stroke-dasharray="6 5" d="M16 15H73M16 68H73"/></svg></div>
    <button class="main" id="upload">↑ &nbsp; Subir bruto</button></div>
    <section><h2>Versiones y descarga</h2><div id="history" class="empty"></div></section></div>`);
   $('upload').onclick=pick;main.append(referencePanel());
   const list=JSON.parse(localStorage.getItem(storage+'.list')||'[]');
   if(!list.length)$('history').append(el('p','Aquí podrás ver, ajustar y descargar tus montajes.'));
   for(const item of list)$('history').append(btn(item.label,()=>{id=item.id;localStorage.setItem(storage,id);query();},'flat'));
 }
 $('file').onchange=()=>{
   if(!$('file').files.length)return;
   file=$('file').files[0]; choices();
 };
 function choices(){
   reset('Elige el montaje');
   main.append(el('p',file.name));
   const stack=el('div','','stack');
   for(const [key,title] of [['auto','Automático'],['style','Elegir estilo'],['three','Tres versiones']]){
     const b=btn(title,()=>{mode=key;choices();},'choice');
     b.setAttribute('aria-pressed',String(key===mode));stack.append(b);
   }
   if(mode==='style'){
     const s=el('select');s.setAttribute('aria-label','Estilo');
     for(const [k,v] of Object.entries({intimate:'Íntimo',editorial:'Editorial',explanatory:'Explicativo'}))s.add(new Option(v,k));
     s.value=style;s.onchange=()=>{style=s.value;};stack.append(s);
   }
   stack.append(referencePanel(),el('p',mode==='three'?'Compara tres ritmos y encuadres con el mismo audio.':'La voz marca el ritmo. Podrás ajustar el resultado.'),
    btn('Crear reel',()=>{
      if(pending)return;
      id=crypto.randomUUID();selected=null;localStorage.setItem(storage,id);
      const list=JSON.parse(localStorage.getItem(storage+'.list')||'[]');
      localStorage.setItem(storage+'.list',JSON.stringify([{id,label:new Date().toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})},...list].slice(0,20)));
      reset('Subiendo vídeo');main.append(el('progress'));query('upload',{mode,style,reference},file);
    },'main'),btn('Cambiar vídeo',pick,'flat'));
   stack.querySelector('.main').id='createReel';
   main.append(stack);
 }
 function paint(r){
   shown=r;
   if(r.active||labels[r.stage]){
     reset(labels[r.stage]||'Preparando');
     const bar=el('progress');bar.setAttribute('aria-label','Progreso');
     if(r.progress>0)bar.value=r.progress;
     if(r.count>1&&r.versions.length){
       const active=r.versions.find(v=>!v.preview)||r.versions.at(-1);
       main.append(el('p',(r.versions.indexOf(active)+1)+' de '+r.count+' · '+active.label+
        (Number.isFinite(r.progress)?' · '+Math.floor(r.progress*100)+' %':''),'tag'));
     }
     main.append(bar,el('p',r.background&&r.stage!=='upload'?'Puedes cerrar esta pantalla. Vuelve a Mis reels para seguir el montaje.':'Mantén esta pestaña abierta durante el montaje.'));
     if(!r.active)main.append(btn('Reanudar',()=>query('resume'),'main'));
     else timer=setTimeout(()=>query(),900);
     return;
   }
   const valid=r.versions.filter(v=>v.preview);
   const v=valid.find(v=>v.style===selected)||valid[0];
   reset(v?'Tus versiones':'Montaje en pausa');
   if(v){
     const nav=el('nav'),switcher=el('select');
     switcher.setAttribute('aria-label','Versión');
     for(const [i,opt] of valid.entries())switcher.add(new Option((i+1)+' de '+valid.length+' · '+opt.label,opt.style));
     switcher.value=v.style;switcher.onchange=()=>{selected=switcher.value;paint(r);};nav.append(switcher);
     const cols=el('div','','cols'),video=el('video'),side=el('div','','stack');
     video.src=v.preview;video.controls=true;video.playsInline=true;video.preload='metadata';
     const link=el('a',v.ready?'Descargar HD':'Descargar vista previa','main');
     link.href=v.download||v.preview;link.download='';
     side.append(el('b',v.ready?'Listo para revisar':'Revisión pendiente','tag'),link);
     if(!v.ready)side.append(el('p','La descarga HD se habilita tras las dos revisiones y la comprobación móvil.'));
     const details=el('details'),select=el('select'),input=el('input'),form=el('div','','stack');
     details.append(el('summary','Corregir un texto'));
     select.setAttribute('aria-label','Texto en el vídeo');input.setAttribute('aria-label','Corrección');input.maxLength=42;
     for(const c of v.texts)select.add(new Option(c.at.toFixed(1)+' s · '+c.text,c.id));
     select.onchange=()=>{const c=v.texts[select.selectedIndex];input.value=c.text;video.currentTime=c.at;};
     if(v.texts.length)input.value=v.texts[0].text;
     form.append(select,input,btn('Aplicar corrección',()=>query('edit',{style:v.style,clip:select.value},input.value),'action'));
     details.append(form);
     if(!r.error)side.append(details,btn('Editar capas',()=>query('open',{style:v.style})));
     cols.append(video,side);main.append(nav,cols);
   }
   if(r.error)showError(problems[r.error]||'No se ha completado el montaje. Código '+r.error);
   const links=el('div','','links');main.append(links);
   if(!v||!v.ready||r.error)links.append(btn(v&&!r.error?'Comprobar revisión':'Reanudar',()=>query('resume'),'flat'));
   if(r.canReselect)links.append(btn('Aplicar cortes revisados',()=>query('reselect'),'flat'));
   links.append(btn('Todos mis reels',home,'flat'),btn('Subir otro bruto',pick,'flat'));
 }
 async function query(action,params={},body){
   if(pending)return;
   pending=true;clearTimeout(timer);showError();
   $('status').textContent=action?'Procesando…':'';
   try{
     const res=await fetch('/api/sues-take?'+new URLSearchParams({id,action:action||'',...params}),
       {method:action?'POST':'GET',headers:{'X-Sues-Transaction':'mobile'},body});
     const r=await res.json();
     if(!res.ok)throw Error(r.error||'ERROR');
     if(action==='open'){panel.close();return;}
     paint(r);
   }catch(e){
     const why=problems[e.message]||'No se pudo completar la operación. Comprueba la conexión y vuelve a intentarlo.';
     if(!shown||action==='upload'||!action){
       reset('Montaje en pausa');main.append(btn('Comprobar progreso',()=>query(),'main'),btn('Mis reels',home,'flat'));
     }
     showError(why);$('error').scrollIntoView({block:'nearest'});
   }finally{pending=false;$('status').textContent='';}
 }
 $('advanced').onclick=()=>panel.close();
 $('return').onclick=()=>{panel.showModal();if(id)query();else home();};
 panel.onclose=()=>{clearTimeout(timer);root.querySelector('video')?.pause();};
 panel.addEventListener('keydown',e=>e.stopPropagation());
 panel.showModal();panel.focus();home();if(id)query();
})();
