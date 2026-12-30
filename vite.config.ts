import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
export default defineConfig({base:'./',plugins:[react(),tailwindcss(),{
 name:'xilon-offline',apply:'build',closeBundle(){
  const root='dist';
  function walk(dir:string):string[]{return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(join(dir,d.name)):[join(dir,d.name)])}
  const files=walk(root).filter(p=>!p.endsWith('/sw.js')).sort();
  const hash=createHash('sha256');for(const f of files)hash.update(f).update(readFileSync(f));
  const paths=files.map(f=>'./'+f.slice(root.length+1));
  writeFileSync(join(root,'sw.js'),`const PREFIX='xilonai-'+self.registration.scope+'-';const CACHE=PREFIX+${JSON.stringify(hash.digest('hex').slice(0,20))};
const FILES=${JSON.stringify(paths)};
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;event.respondWith(caches.open(CACHE).then(cache=>cache.match(r)).then(hit=>hit||fetch(r).catch(err=>r.mode==='navigate'?caches.open(CACHE).then(cache=>cache.match('./index.html')):Promise.reject(err))));});
`);
 }
}]});
