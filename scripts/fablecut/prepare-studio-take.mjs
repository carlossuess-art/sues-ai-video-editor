// Generate a patch on a disposable native checkout only. Never edit a running installation.
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

const dir=fs.realpathSync(process.argv[2]);
const code=fileURLToPath(new URL('../../src/engine-next/studio/',import.meta.url));
if(!fs.existsSync(join(dir,'.sues-isolated-qa'))||fs.existsSync(join(dir,'project.json'))||
  !fs.existsSync(join(dir,'sues-mobile.js')))throw Error('Disposable V1.1 QA checkout required');
const read=name=>fs.readFileSync(join(dir,name),'utf8');
const replace=(s,before,after)=>{
  if(s.split(before).length!==2)throw Error('Native anchor missing or ambiguous '+before);
  return s.replace(before,()=>after);
};
const marker='  /* API: project */';
const server=replace(read('server.js'),marker,`
  if(p==='/api/sues-take'){
    try{
      if (!process.env.SUES_TAKE_POLICY) throw Error('UNCONFIGURED');
      const module=await import(${JSON.stringify(pathToFileURL(join(code,'mount.js')).href)});
      server.suesTake ??= module.mount({app:APP_DIR,data:DATA_DIR,media:MEDIA_DIR,exports:EXPORTS_DIR,
        bind:HOST,port:Number(PORT),projects,resolveSrc,jobs:exportJobs,transcripts,body:readBody});
      return await (await server.suesTake)(req,res,url);
    }catch{sendJSON(res,503,{error:'UNCONFIGURED'});return;}
  }
`+marker);
let html=read('index.html');
if(!html.includes('sues-mobile.js')){
  html=replace(html,'</head>','<link rel="stylesheet" href="sues-mobile.css"></head>');
  html=replace(html,'</body>', ['catalog','base','search','ui-command','gestures','controls','text'].map(n=>
   '<script src="sues-mobile'+(n==='base'?'':'-'+n)+'.js"></script>').join('')+'</body>');
}
html=replace(html,'</body>','<script src="sues-take.js"></script></body>');
if(!read('mcp-server.js').includes('fablecut_director_patch_project'))throw Error('Native TAV director required');
for(const [name,content] of Object.entries({'server.js':server,'index.html':html,'sues-take.js':readFromRepo()})){
  fs.writeFileSync(join(dir,name),content);
}
function readFromRepo(){return fs.readFileSync(join(code,'mobile.js'),'utf8');}
