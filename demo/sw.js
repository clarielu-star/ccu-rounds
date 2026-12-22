const C='ccu-demo-v1';
const FILES=['./','index.html','manifest.webmanifest','../xlsx.full.min.js','../icon-180.png','../icon-512.png','../tess/tesseract.min.js','../tess/worker.min.js','../tess/tesseract-core-lstm.wasm.js','../tess/tesseract-core-simd-lstm.wasm.js','../tess/eng.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('ccu-demo-v')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>new Response('',{status:504}))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>m);return m||net}));
});
