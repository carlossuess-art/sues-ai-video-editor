import {createHash} from 'node:crypto';
import {VISUAL_GRAMMAR_158623 as grammar} from '../../visual-grammar.js';

export const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
export const requireThat = (ok, message) => { if (!ok) throw Error(message); };
export const recipes = Object.freeze({
  intimate: {label:'Íntimo', words:5, push:.035, gap:20, motion:'word-slide'},
  editorial: {label:'Editorial', words:3, push:.07, gap:14, motion:'word-pop'},
  explanatory: {label:'Explicativo', words:4, push:.05, gap:17, motion:'word-slide'}
});
const fps=30, sec=f=>f/fps, frame=s=>Math.round(s*fps);
const textOf=ws=>ws.map(w=>w.text).join(' ');
const terminal=/[.?!…][»”"]?$/u;

// File PTS are relative to the first decoded frame. No speed changes or hidden ripple.
export function analyse(media, transcript, observation={}) {
  const n=frame(media.duration);
  requireThat(Number.isInteger(n)&&n>=15&&n<=3600&&media.audioChannels>0,'SOURCE_PROFILE');
  requireThat(Array.isArray(transcript?.words)&&transcript.words.length,'WORDS_REQUIRED');
  const words=[],phrases=[],pauses=[];
  let group=[];
  const seal=()=>{
    const text=textOf(group), first=group[0], last=group.at(-1);
    const role=observation.roles?.[first.id] ??
      (/moraleja|la lección|quédate con|en definitiva|recuerda|aprendí que|como (dijo|decía)|[«“"]/iu.test(text)?'moral':
       /sígueme|comparte|guarda |comenta|escríbeme/iu.test(text)?'cta':
       !phrases.length?'hook':/^(pero|sin embargo|hasta que|en cambio)/iu.test(text)?'turn':'development');
    requireThat(['moral','quote','hook','development','cta','turn'].includes(role),'ROLE_INVALID');
    phrases.push({id:'p'+first.id,role,wordIds:group.map(w=>w.id),start:first.a,end:last.b,text});
    group=[];
  };
  for (const [i,item] of transcript.words.entries()) {
    const [raw,start,end]=Array.isArray(item)?item:[item.text,item.start,item.end];
    const a=frame(start),b=frame(end),prev=words.at(-1);
    requireThat(typeof raw==='string'&&raw.trim()&&raw.length<=42&&Number.isFinite(start)&&Number.isFinite(end)&&
      start>=0&&b>a&&b<=n&&(!prev||a>=prev.b),'WORD_TIMING_'+i);
    if(prev){
      if(a-prev.b>=6)pauses.push({after:prev.id,start:prev.b,end:a});
      if(terminal.test(prev.text)||a-prev.b>=15||observation.roles?.['w'+i])seal();
    }
    const w={id:'w'+i,text:raw.trim(),start,end,a,b};
    words.push(w);group.push(w);
  }
  seal();
  const map=[{sourceStart:0,sourceEnd:media.duration,editIn:0,editOut:n}];
  return {sourceSha256:media.sha256,words,phrases,pauses,map,n,fps,observation,
    fingerprint:hash({media,words,phrases,map,observation})};
}
export function choose(mode,style,a){
  if(mode==='three')return Object.keys(recipes);
  if(mode==='style'&&Object.hasOwn(recipes,style))return [style];
  requireThat(mode==='auto','MODE_INVALID');
  return [a.phrases.some(p=>['moral','quote'].includes(p.role))?'editorial':
    a.words.length/sec(a.n)>2.7?'explanatory':'intimate'];
}

// Preserve the six rhythmic events per tapestry, retimed between actual speech anchors.
export function tapestryTiming(start,pivot,end){
  requireThat(start<pivot&&pivot<end,'PIVOT_REQUIRED');
  return [[start,pivot],[pivot,end]].map(([l,r])=>{
    const frames=[8,24,40,54,68,81].map(x=>l+Math.round((r-l)*x/93));
    requireThat(new Set(frames).size===6&&frames.at(-1)<r,'TAPESTRY_TOO_SHORT');
    return frames;
  });
}
const ramp=(a,b,t)=>[{t:0,v:a},{t,v:b,ease:'ease-in-out'}];
function groups(words,max){
  const out=[];
  for(const w of words){
    const line=out.at(-1);
    if(!line||line.length>=max||textOf([...line,w]).length>24||w.a-line.at(-1).b>=10)out.push([w]);
    else line.push(w);
  }
  return out;
}
function emphasis(list,obs){
  return list.find(w=>obs.emphasis?.includes(w.id)) ??
    list.reduce((best,w)=>w.text.replace(/\p{P}/gu,'').length>best.text.length?w:best);
}
export function direct({a,media,style,assets,sequence,corrections={}}) {
  const recipe=recipes[style],obs=a.observation;
  requireThat(recipe&&a.sourceSha256===media.sha256,'ANALYSIS_MISMATCH');
  const clips=[],roles=[],pairs=[],operations=[],scenes=[],sheet=[];
  const add=(kind,track,from,to,props,role,extra={},info={})=>{
    requireThat(from>=0&&from<to&&to<=a.n,'CLIP_INTERVAL');
    const id=sequence+'_'+clips.length;
    const clip={id,kind,track,start:sec(from),duration:sec(to-from),in:0,props,...extra};
    clips.push(clip);
    if(role)roles.push({clipId:id,role,...info});
    return clip;
  };
  const eye=obs.eyeAnchor, zoom=recipe.push;
  requireThat(obs.kind==='broll'||(obs.kind==='presenter'&&eye?.evidenceRef),'VISUAL_EVIDENCE_REQUIRED');
  const keys=eye?{scale:ramp(1,1+zoom,sec(a.n)),x:ramp(0,(540-eye.x)*zoom,sec(a.n)),y:ramp(0,(960-eye.y)*zoom,sec(a.n))}:{scale:ramp(1,1+zoom,sec(a.n))};
  add('video','V1',0,a.n,{fit:'cover'},eye?'presenter':'broll',
    {name:'Original',mediaId:media.id,keyframes:keys,linkGroup:sequence},{eyeAnchor:eye});
  add('audio','A1',0,a.n,{volume:1},null,{name:'Voz',mediaId:media.id,linkGroup:sequence});
  const sound=(asset,start,end,track,volume)=>{
    requireThat(asset?.rightsRef&&asset.kind==='audio'&&frame(asset.duration)>=end-start,'AUDIO_RIGHTS_OR_LENGTH');
    return add('audio',track,start,end,{volume},null,{name:asset.name,mediaId:asset.id});
  };
  if(assets.music){
    const bed=sound(assets.music,0,a.n,'A2',.12);
    bed.keyframes={volume:[{t:0,v:0},{t:sec(a.n)*.12,v:.12},{t:sec(a.n)*.82,v:.12},{t:sec(a.n),v:0}]};
  }
  const base={font:'Montserrat',bold:true,align:'center',color:'#FFFFFF',bgOpacity:0,
    textShadow:40,glow:22,glowColor:'#000000',boxFit:true,boxW:860,boxH:240};
  const index=new Map(a.words.map(w=>[w.id,w]));
  const cover=textOf(a.words.slice(0,Math.min(3,a.phrases[0].wordIds.length)));
  add('text','V3',0,1,{...base,text:cover,y:-476,fontSize:100,color:'#FFF9B0'},'cover',{name:'Portada'});
  const hookSfx=sound(assets.sfx,1,Math.min(a.n,1+frame(assets.sfx.duration)),'A3',.18);
  operations.push({id:hookSfx.id,track:'sfx',start:hookSfx.start,end:hookSfx.start+hookSfx.duration,resourceRef:assets.sfx.id,sceneId:a.phrases[0].id});
  for(const [i,p] of a.phrases.entries()){
    const start=i?p.start:0,end=a.phrases[i+1]?.start??a.n;
    const hero=['moral','quote'].includes(p.role);
    const zone=obs.zones?.[p.id]??obs.zone??(eye?'below-chin':'full-broll-lower');
    const y={'above-head':-475,'below-chin':386,side:100,'full-broll-lower':335}[zone];
    requireThat(Number.isFinite(y),'ZONE_INVALID');
    scenes.push({id:p.id,start:sec(start),end:sec(end),role:p.role});
    const words=p.wordIds.map(id=>index.get(id)),lines=groups(words,hero?2:recipe.words);
    const mg=assets.motion?.[style+'_'+p.id]??assets.motion?.[p.id];
    const pivot=lines[1]?.[0].a;
    const timing=hero&&pivot&&pivot-start>=12&&end-pivot>=12?tapestryTiming(start,pivot,end):null;
    // Only reuse an exact, prevalidated speech-bound render. Never stretch a fixed 50:50 card.
    const useMG=hero&&timing&&mg?.presetId==='sues-double-tapestry-mg27-v1'&&mg.rightsRef&&
      mg.binding===hash({text:p.text,timing,source:a.sourceSha256,style})&&frame(mg.duration)===end-start;
    if(useMG)add('video','V2',start,end,{volume:0},'motion',{mediaId:mg.id,name:'MG-27',unlinked:true});
    const visual=[];
    for(const [j,line] of lines.entries()){
      const f=Math.max(1,line[0].a),last=line.at(-1),until=lines[j+1]?.[0].a??Math.min(end,last.b+recipe.gap);
      const key=emphasis(line,obs),lead=!i&&!j,focus=hero||lead||p.role==='cta';
      const role=hero?'motion':lead?'title':p.role==='cta'?'cta':'caption';
      const entry=Math.min(grammar.timing.entranceFrames,until-f);
      if(useMG)continue;
      const common={...base,y:lead&&!eye?-460:y,fontSize:focus?100:65,
        color:focus?'#FFF9B0':'#FFFFFF',textAnim:recipe.motion,
        text:textOf(line),wordTimes:line.map(w=>[sec(Math.max(0,w.a-f)),sec(w.b-f)])};
      const k=lead?{y:ramp(-1170,common.y,sec(entry))}:focus?{scale:ramp(.88,1,sec(entry))}:{};
      const make=(from,to,props,suffix,layer='V2',keyframes=k)=>{
        const clip=add('text',layer,from,to,props,role,{name:role+' · '+p.id+suffix,keyframes},{zone,phraseId:p.id});
        if(corrections[clip.id])Object.assign(clip.props,corrections[clip.id]);
        visual.push(clip.id);
        operations.push({id:clip.id,sceneId:p.id,start:sec(from),end:sec(to),track:'text',wordIds:line.map(w=>w.id)});
      };
      if(hero){
        // Each ordered fragment persists. A connector never jumps ahead of its spoken word.
        const ix=line.indexOf(key), rows=[line.slice(0,ix),[key],line.slice(ix+1)].filter(row=>row.length);
        for(const [r,row] of rows.entries()){
          const h=row[0]===key,at=Math.max(f,row[0].a);
          make(at,until,{...common,text:textOf(row),boxW:grammar.type.maxLineWidthPx,boxH:h?125:90,
            y:y+(r-(rows.length-1)/2)*116,fontSize:h?106:65,color:h?'#FFE485':'#FFFFFF',
            wordTimes:row.map(w=>[sec(Math.max(0,w.a-at)),sec(w.b-at)])},'.'+r,'V'+(r+1+1),h?{scale:ramp(.86,1,sec(Math.min(until-at,7)))}:{});
        }
      } else make(f,until,common,'.'+j);
    }
    sheet.push({...p,zone,keyWords:lines.map(l=>emphasis(l,obs).id),visual,recipe:useMG?mg.presetId:hero?grammar.id:style,
      ...(timing?{timing}:{}),audio:media.id});
    if(i){
      const prev=scenes[i-1],cut=sec(start);
      const v=clips.find(c=>c.id===(useMG?clips.find(c=>c.mediaId===mg.id&&c.start===cut)?.id:visual[0]));
      requireThat(v&&Math.abs(v.start-cut)<.034,'TRANSITION_VISUAL_REQUIRED');
      const s=sound(assets.sfx,start,Math.min(end,start+frame(assets.sfx.duration)),'A4',.12);
      operations.push({id:v.id+'_in',sceneId:p.id,track:'transition',clipId:v.id,start:cut,end:cut+Math.min(v.duration,.2)},
        {id:s.id,sceneId:p.id,track:'sfx',resourceRef:assets.sfx.id,start:cut,end:cut+s.duration});
      pairs.push({fromSceneId:prev.id,toSceneId:p.id,boundaryTime:cut,visualOperationId:v.id+'_in',sfxOperationId:s.id,
        direction:recipe.motion,emotion:p.role,syncIntent:'Entrada en '+p.wordIds[0]});
    }
  }
  const story={schema:'sues-master-story/v1',sourceSha256:a.sourceSha256,timeline:{fps,map:a.map},
    narrative:{scenes},operations,recipe:style+'@1',analysis:a.fingerprint};
  return {sequence,style,clips,sheet,story,roles,evidence:{pairs,storyFingerprint:hash(story)}};
}
