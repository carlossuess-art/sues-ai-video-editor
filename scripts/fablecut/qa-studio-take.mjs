// Synthetic integration fixture ONLY. Add native Director guard to a clean upstream test checkout.
// Never apply this fixture to an installed app or a project.
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,copyFileSync,existsSync,realpathSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {createHash} from 'node:crypto';
import {join,resolve} from 'node:path';
import {execFileSync as exec} from 'node:child_process';
import {createRequire} from 'node:module';
const dir=realpathSync(process.argv[2]);
const native=createRequire(join(dir,'server.js'));
if(existsSync(join(dir,'project.json'))||!existsSync(join(dir,'sues-mobile.js'))||
 exec('git',['-C',dir,'rev-parse','HEAD'],{encoding:'utf8'}).trim()!=='61bf46babca82214c162c0650e47a81c3530982c')throw Error('Wrong QA host');
const path=join(dir,'mcp-server.js');
let s=readFileSync(path,'utf8');
if(!s.includes('fablecut_director_patch_project')){
 if(exec('git',['-C',dir,'diff','HEAD','--','mcp-server.js']).length)throw Error('Expected clean test MCP');
 copyFileSync('src/engine-next/sues-mobile-tav01.cjs',join(dir,'sues-mobile-tav01.cjs'));
 s=s.replace('    case "fablecut_patch_project": {',`    case "fablecut_director_patch_project":
    case "fablecut_patch_project": {
      const gate = doc => {
        if(name !== "fablecut_director_patch_project")return;
        const active = createProjects({dataDir:DATA_DIR,projectFile:PROJECT_FILE,libraryDir:LIBRARY_DIR}).activeId();
        const decision = require("./sues-mobile-tav01.cjs").reviewMobileDirectorContext(args.directorContext,doc,active,args.baseRevision,args.ops);
        if(decision.issues.length)throw Error("TAV_BLOCKED");
      };
      gate(readProject());`).replace('      proj.revision = readRev + 1;', '      gate(readProject());\\n      proj.revision = readRev + 1;'.replace('\\n','\n'));
 writeFileSync(path,s);
 writeFileSync(join(dir,'.sues-isolated-qa'),'synthetic',{flag:'wx'});
 exec(process.execPath,['scripts/fablecut/prepare-studio-take.mjs',dir]);
}
if(!existsSync(join(dir,'.sues-isolated-qa'))||readFileSync(join(dir,'.sues-isolated-qa'),'utf8')!=='synthetic')throw Error('Not a synthetic test copy');
copyFileSync('src/engine-next/studio/mobile.js',join(dir,'sues-take.js'));
const root=mkdtempSync(join(tmpdir(),'take-qa-')),data=join(root,'data'),media=join(data,'media');
mkdirSync(media,{recursive:true});
const sha=file=>createHash('sha256').update(readFileSync(file)).digest('hex');
const source=join(root,'clip.mp4');
exec('ffmpeg',['-v','error','-f','lavfi','-i','testsrc2=s=360x640:r=30:d=3','-f','lavfi','-i','sine=frequency=330:duration=3',
  '-pix_fmt','yuv420p','-c:v','libx264','-c:a','aac','-movflags','+faststart',source]);
const assets={};
for(const [key,duration] of [['music',4],['sfx',.12]]){
 const path=join(media,key+'.wav');
 exec('ffmpeg',['-v','error','-f','lavfi','-i','anoisesrc=color=pink:amplitude=0.1:duration='+duration,path]);
 assets[key]={id:key,src:'/media/'+key+'.wav',name:'Noise test '+key,kind:'audio',duration,sha256:sha(path),rightsRef:'local QA noise'};
}
const project={name:'QA',revision:0,width:1080,height:1920,fps:30,panSchema:1,media:[],clips:[]};
const projectFile=join(data,'project.json');
writeFileSync(projectFile,JSON.stringify(project));
const projectId=native('./projects').createProjects({dataDir:data,projectFile,libraryDir:join(data,'library')}).activeId();
const policy=join(root,'fixture.mjs');
writeFileSync(policy,`
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const data=${JSON.stringify(data)},assets=${JSON.stringify(assets)};
export default {
 data,maxBytes:5000000,policyVersion:'fixture-1',
 authorize(step,{projectId,run,sha256}){
   if((projectId||run?.projectId)!=='${projectId}'||(sha256&&sha256!=='${sha(source)}'))throw Error('FIXTURE_SCOPE');
   return 'Synthetic integration only';
 },
 transcribe(m){
   fs.appendFileSync(data+'/observed','ASR\\n');
   return {src:m.src,model:'fixture',language:'es',duration:3,
     words:[['Una',.1,.36],['pausa.',.42,.92],['Recuerda',1.5,2],['respirar.',2.05,2.85]]};
 },
 observe(){return {kind:'broll'};},
 resolveAssets(){return assets;},
 verifyAsset(m){return createHash('sha256').update(fs.readFileSync(data+m.src)).digest('hex')===m.sha256;},
 log(code,e){console.error(code,e.stack);}
};`,{mode:0o600});
console.log(JSON.stringify({root,data,policy,source}));
