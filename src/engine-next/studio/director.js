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

// Only shorten time that both the word alignment and the acoustic detector
// agree is empty. Leave room for breathing and respect expressive holds.
export function pauseCuts(media,words,silences,hold=[]){
  const n=frame(media.duration),remove=[];
  for(const [start,end] of silences){
    const left=Math.max(0,Math.ceil(start*fps)),right=Math.min(n,Math.floor(end*fps));
    if(right-left<26)continue;
    let at=left;
    for(const w of words){
      if(w.b<=left)continue;
      const stop=Math.min(w.a,right);
      if(!hold.includes(w.id)&&stop-at>=26)
        remove.push([at<=1?0:at+9,stop-7]);
      at=Math.max(at,w.b);
      if(at>=right)break;
    }
    if(right-at>=26)remove.push([at+9,n-right<=1?n:right-7]);
  }
  const ranges=[];
  let cursor=0;
  for(const [a,b] of remove){
    if(a>cursor)ranges.push([sec(cursor),sec(a)]);
    cursor=b;
  }
  if(cursor<n)ranges.push([sec(cursor),sec(n)]);
  return ranges;
}

// Keep original word IDs and source seconds. Project all edits onto the
// same 30 Hz grid, rejecting any cut that would discard a spoken word.
export function editMap(duration,cuts){
  if(cuts==null)return [{sourceStart:0,sourceEnd:duration,editIn:0,editOut:frame(duration)}];
  requireThat(Array.isArray(cuts)&&cuts.length>0&&cuts.length<=60,'CUTS_INVALID');
  let offset=0,previous=0;
  return cuts.map(item=>{
    requireThat(Array.isArray(item)&&item.length===2&&item.every(Number.isFinite),'CUTS_INVALID');
    const [start,end]=item.map(frame);
    requireThat(start>=previous&&end<=frame(duration)&&end-start>=6,'CUTS_INVALID');
    const part={sourceStart:sec(start),sourceEnd:sec(end),editIn:offset,editOut:offset+end-start};
    previous=end;offset=part.editOut;
    return part;
  });
}
// File PTS are relative to the first decoded frame. No speed changes or hidden ripple.
export function analyse(media, transcript, observation={}) {
  if(!observation.cuts&&observation.silences?.length){
    const base=analyse(media,transcript,{...observation,silences:undefined});
    const cuts=pauseCuts(media,base.words,observation.silences,observation.hold);
    return analyse(media,transcript,{...observation,cuts});
  }
  const map=editMap(media.duration,observation.cuts),n=map.at(-1).editOut;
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
    if(observation.joins?.includes('w'+(i-1)))continue;
    const [spoken,rawStart,rawEnd]=Array.isArray(item)?item:[item.text,item.start,item.end];
    let start=rawStart,endTime=rawEnd;
    if(observation.joins?.includes('w'+i)){
      const next=transcript.words[i+1];
      requireThat(next&&observation.corrections?.['w'+i]&&!observation.joins.includes('w'+(i+1)),'JOIN_INVALID');
      endTime=Array.isArray(next)?next[2]:next.end;
    }
    const anchor=observation.anchors?.['w'+i];
    if(anchor){
      requireThat(Array.isArray(anchor)&&anchor.length===2&&
        Math.abs(anchor[0]-start)<1.5&&Math.abs(anchor[1]-endTime)<1.5,'ANCHOR_INVALID');
      [start,endTime]=anchor;
    }
    const end=endTime;
    const raw=observation.corrections?.['w'+i]??spoken;
    const match=map.filter(c=>frame(start)<frame(c.sourceEnd)&&frame(end)>frame(c.sourceStart));
    requireThat(match.length===1,'WORD_TIMING_'+i);
    const cut=match[0];
    requireThat(frame(start)>=frame(cut.sourceStart)&&frame(end)<=frame(cut.sourceEnd),'CUT_THROUGH_WORD_'+i);
    const shift=cut.editIn-frame(cut.sourceStart);
    const a=Math.max(cut.editIn,frame(start)+shift),b=Math.min(cut.editOut,frame(end)+shift),prev=words.at(-1);
    requireThat(typeof raw==='string'&&raw.trim()&&raw.length<=42&&Number.isFinite(start)&&Number.isFinite(end)&&
      start>=0&&end<=media.duration+.017&&b>a&&b<=n&&(!prev||a>=prev.b),'WORD_TIMING_'+i);
    if(prev){
      if(a-prev.b>=6)pauses.push({after:prev.id,start:prev.b,end:a});
      // A measured dramatic pause immediately before the final pronoun
      // belongs to the same quote. A trusted role boundary takes precedence.
      const held=observation.hold?.includes('w'+i);
      if(terminal.test(prev.text)||(!held&&a-prev.b>=15)||observation.roles?.['w'+i])seal();
    }
    const w={id:'w'+i,text:raw.trim(),start,end,a,b};
    words.push(w);group.push(w);
  }
  seal();

  return {sourceSha256:media.sha256,words,phrases,pauses,map,n,fps,observation,
    fingerprint:hash({media,words,phrases,map,observation})};
}
export function parseReference(value){
  if(!value)return null;
  const [pace,frame,transition,...extra]=value.split('.');
  requireThat(!extra.length&&['fast','slow','normal'].includes(pace)&&
    ['wide','close','normal'].includes(frame)&&['soft','cut','normal'].includes(transition),'REFERENCE_INVALID');
  return {pace,frame,transition};
}
export function choose(mode,style,a,reference){
  if(mode==='three')return ['editorial','intimate','explanatory'];
  if(mode==='style'&&Object.hasOwn(recipes,style))return [style];
  requireThat(mode==='auto','MODE_INVALID');
  if(reference?.pace==='fast')return ['editorial'];
  if(reference?.pace==='slow')return ['intimate'];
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
export function direct({a,media,style,assets,sequence,corrections={},reference=null}) {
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
  const eye=obs.eyeAnchor;
  // Resolve the brief into existing camera and speech parameters. The face
  // clearance proof bounds all pushes, even for a close-up reference.
  const zoom=Math.min(.07,recipe.push*(reference?.frame==='close'?1.24:reference?.frame==='wide' ? .62 : 1));
  const rhythm=reference?.pace==='fast'?-1:reference?.pace==='slow'?1:0;
  const entryFrames=reference?.transition==='soft'?9:reference?.transition==='cut'?2:5;
  requireThat(obs.kind==='broll'||(obs.kind==='presenter'&&eye?.evidenceRef),'VISUAL_EVIDENCE_REQUIRED');
  const picture=assets.motion?.grade??media;
  const voiceGain=picture!==media?picture.voiceGain??1:1;
  requireThat(Number.isFinite(voiceGain)&&voiceGain>0&&voiceGain<=2,'GAIN_INVALID');
  if(picture!==media)requireThat(picture.kind==='video'&&picture.audioChannels&&
    picture.creativeScope?.includes(media.sha256)&&picture.rightsRef&&
    frame(picture.duration)>=frame(a.map.at(-1).sourceEnd),'GRADE_MISMATCH');
  for(const [i,c] of a.map.entries()){
    const len=sec(c.editOut-c.editIn),push=zoom*Math.min(1,len/5);
    const from=i%2?zoom*.62:0,to=from+push;
    const keys={scale:ramp(1+from,1+to,len)};
    if(eye)for(const [axis,centre] of [['x',540],['y',960]])
      keys[axis]=ramp((centre-eye[axis])*from,(centre-eye[axis])*to,len);
    const linked={mediaId:picture.id,in:c.sourceStart,linkGroup:sequence+'_'+i};
    add('video','V1',c.editIn,c.editOut,{fit:'cover',volume:0},eye?'presenter':'broll',
      {name:picture.name||'Original',...linked,keyframes:keys},{eyeAnchor:eye});
    add('audio','A1',c.editIn,c.editOut,{volume:voiceGain},null,{name:'Voz',...linked});
  }
  const sound=(asset,start,end,track,volume)=>{
    requireThat(asset?.rightsRef&&asset.kind==='audio'&&frame(asset.duration)>=end-start,'AUDIO_RIGHTS_OR_LENGTH');
    return add('audio',track,start,end,{volume},null,{name:asset.name,mediaId:asset.id});
  };
  if(assets.music){
    const bed=sound(assets.music,0,a.n,'A2',.12);
    bed.keyframes={volume:[{t:0,v:.12},{t:sec(a.n)*.18,v:.088},{t:sec(a.n)*.76,v:.095},{t:sec(a.n)*.97,v:.12},{t:sec(a.n),v:0}]};
  }
  const base={font:'Montserrat',bold:true,align:'center',color:'#FFFFFF',bgOpacity:0,
    textShadow:16,glow:6,glowColor:'#000000',boxFit:true,boxW:860,boxH:240};
  const index=new Map(a.words.map(w=>[w.id,w]));
  const firstBreak=a.words.findIndex((w,i)=>i>0&&obs.breaks?.includes(w.id));
  const cover=textOf(a.words.slice(0,Math.min(firstBreak>0?Math.min(firstBreak,5):3,a.phrases[0].wordIds.length)));
  add('text','V3',0,1,{...base,text:cover,y:obs.captionY??-476,fontSize:90,color:'#FFF9B0'},'cover',{name:'Portada'});
  const hookSfx=sound(assets.sfx,1,Math.min(a.n,1+frame(assets.sfx.duration)),'A3',.18);
  operations.push({id:hookSfx.id,track:'sfx',start:hookSfx.start,end:hookSfx.start+hookSfx.duration,resourceRef:assets.sfx.id,sceneId:a.phrases[0].id});
  for(const [i,p] of a.phrases.entries()){
    const start=i?p.start:0,end=a.phrases[i+1]?.start??a.n;
    const hero=['moral','quote'].includes(p.role);
    const zone=obs.zones?.[p.id]??obs.zone??(eye?'below-chin':'full-broll-lower');
    const y={'above-head':obs.captionY??-475,'below-chin':386,side:100,'full-broll-lower':335}[zone];
    requireThat(Number.isFinite(y),'ZONE_INVALID');
    scenes.push({id:p.id,start:sec(start),end:sec(end),role:p.role});
    const words=p.wordIds.map(id=>index.get(id)),lines=obs.breaks?.length?words.reduce((rows,w)=>{
      if(!rows.length||obs.breaks.includes(w.id))rows.push([]);
      rows.at(-1).push(w);
      return rows;
    },[]):groups(words,hero?2:Math.max(2,recipe.words+rhythm));
    const mg=assets.motion?.[style+'_'+p.id]??assets.motion?.[p.id];
    const pivot=lines[1]?.[0].a;
    const timing=hero&&pivot&&pivot-start>=12&&end-pivot>=12?tapestryTiming(start,pivot,end):null;
    // Only reuse an exact, prevalidated speech-bound render. Never stretch a fixed 50:50 card.
    const useMG=hero&&timing&&mg?.presetId==='sues-double-tapestry-mg27-v1'&&mg.rightsRef&&
      mg.binding===hash({text:p.text,timing,source:a.sourceSha256,style})&&frame(mg.duration)===end-start;
    if(useMG)add('video','V2',start,end,{volume:0},'motion',{mediaId:mg.id,name:'MG-27',unlinked:true});
    const visual=[];
    for(const [j,line] of lines.entries()){
      const f=!i&&!j?1:Math.max(1,line[0].a),last=line.at(-1),until=lines[j+1]?.[0].a??Math.min(end,last.b+recipe.gap+rhythm*4);
      const key=emphasis(line,obs),lead=!i&&!j,focus=hero||lead||p.role==='cta';
      const role=hero?'motion':lead?'title':p.role==='cta'?'cta':'caption';
      const entry=Math.min(reference?entryFrames:grammar.timing.entranceFrames,until-f);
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
      const card=picture.cards?.[p.id];
      if(hero&&card){
        // An owner-authored plate carries its own safe centre. Bind it to the
        // approved spoken phrase and cut grid before moving type off the face zone.
        requireThat(picture!==media&&card.textHash===hash(p.text)&&['paper','ink'].includes(card.theme)&&
          card.in===start&&card.out===end&&lines.length<=3,'CARD_BINDING');
        const paper=card.theme==='paper',lastRow=j===lines.length-1;
        const py=[-220,-89,78][j],size=lastRow&&line.length===1?206:lastRow?96:76;
        const time=sec(Math.min(7,until-f));
        make(f,end,{...common,y:py,boxH:size+28,boxW:714,fontSize:size,
          textShadow:0,glow:0,textAnim:'none',weight:lastRow?900:700,
          color:paper?(lastRow?'#8B361A':'#2B1D19'):(lastRow?'#FFD174':'#FFF6E6')},
          '.'+j,'V'+(2+j),{scale:ramp(lastRow ? .73 : .94,1,time),y:ramp(py+26,py,time)});
      }else if(obs.breaks?.length){
        const split=line.findIndex(w=>obs.emphasis?.includes(w.id));
        const rows=split>0&&split===line.length-1&&(until-line.at(-1).a>=12||hero)?[line.slice(0,-1),line.slice(-1)]:[line];
        for(const [r,row] of rows.entries()){
          const big=row.length===1&&obs.emphasis?.includes(row[0].id);
          const at=Math.max(f,row[0].a);
          const py=y+(r-(rows.length-1)/2)*103;
          const props={...common,y:py,boxH:rows.length===1?195:101,boxW:870,weight:big?900:700,
            text:textOf(row),color:big?'#FFD174':'#FFFAF2',fontSize:big?(hero?115:97):style==='intimate'?70:78,
            textAnim:big?'none':style==='intimate'?'none':style==='explanatory'?'karaoke':'highlight',
            highlightColor:'#FFCC73',wordTimes:row.map(w=>[sec(Math.max(0,w.a-at)),sec(w.b-at)])};
          const duration=sec(Math.min(until-at,hero?7:entryFrames));
          const anim=big?{scale:ramp(hero ? .74 : .91,1,duration)}:
            {y:ramp(lead?-1110:py+(reference?.transition==='cut'?0:style==='intimate'?8:22),py,duration)};
          make(at,until,props,'.'+j+'.'+r,'V'+(2+r),anim);
        }
      } else if(hero){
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
      ...(timing?{timing}:{}),audio:picture.id});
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
    narrative:{scenes},operations,recipe:style+'@2',analysis:a.fingerprint,...(reference?{reference}:{})};
  return {sequence,style,clips,sheet,story,roles,evidence:{pairs,storyFingerprint:hash(story)}};
}
