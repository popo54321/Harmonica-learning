// Run after any change in docs/: gives the offline copy a new version, made from the files themselves.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';import {createHash} from 'node:crypto';import {pathToFileURL} from 'node:url';
const D=new URL('../docs/',import.meta.url),sw=()=>readFileSync(new URL('sw.js',D),'utf8');
export const files=(dir='')=>readdirSync(new URL(dir||'.',D),{withFileTypes:true}).flatMap(f=>f.isDirectory()?files(dir+f.name+'/'):[dir+f.name]).filter(f=>f!='sw.js'&&!f.startsWith('.')).sort();
export const version=()=>{const h=createHash('sha256');for(const f of files())h.update(f).update(readFileSync(new URL(f,D)));h.update(sw().replace(/VERSION='[^']*'/,''));return h.digest('hex').slice(0,10)};
if(import.meta.url==pathToFileURL(process.argv[1]).href){const v=version();writeFileSync(new URL('sw.js',D),sw().replace(/VERSION='[^']*'/,`VERSION='${v}'`));console.log('Version',v)}
