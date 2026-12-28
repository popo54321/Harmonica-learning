// Keeps a whole copy of the app on the device. Change VERSION with every release: tests check that it matches the files.
const VERSION='c9ffd7305a';
const FILES=['./','app.js','content.js','listen.js','fluency.js','goals.js','keys.js','theory.js','music.js','scales.js','scaleui.js','meter.js','notes.js','tunes.js','guide.js','store.js','trains.js','style.css','manifest.webmanifest','fonts/rokkitt.woff2','fonts/figtree.woff2','fonts/signs.woff2','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
const CACHE='harmonica-practice-'+VERSION;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
// The old copy is removed only once this version has taken over.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('harmonica-practice-')&&x!=CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data=='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request.mode=='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});
