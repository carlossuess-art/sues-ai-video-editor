import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
import {studio} from './flow.js';
import {directorPatch} from './native.js';
import {requireThat as check} from './director.js';

export async function mount(env){
  const {app,data,port,projects}=env;
  check(env.bind==='127.0.0.1'&&[7797,17898].includes(port)&&data!==app&&
    process.env.SUES_TAKE_ISOLATED==='1','ISOLATED_ONLY');
  const config=resolve(process.env.SUES_TAKE_POLICY);
  const st=fs.lstatSync(config);
  check(st.isFile()&&!(st.mode&0o077)&&st.uid===process.getuid()&&!config.startsWith(app+'/')&&!config.startsWith(data+'/'),'PRIVATE_POLICY_REQUIRED');
  const policy=(await import(pathToFileURL(config))).default;
  check(policy.data===fs.realpathSync(data)&&policy.policyVersion&&policy.maxBytes>0&&policy.maxBytes<=2147483648,'BAD_POLICY');
  const native=createRequire(join(app,'server.js'));
  const handler=studio({...policy,...env,active:()=>projects.activeId(),
    async authorize(step,context){
      const ref=await policy.authorize(step,context);
      check(typeof ref==='string'&&ref.trim().length>=12,'AUTHORITY_REQUIRED');
      return ref;
    },
    read:()=>projects.readRoot(),applyPatch:native('./project-ops').applyPatch,
    probe:native('./media-probe').probeFile,
    patch:args=>directorPatch(app,port,args)});
  return handler;
}
