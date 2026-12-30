const V='recetas-848ae503',F=['./','productos-1.json?v=4ef1498d','productos-2.json?v=4ef1498d','manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('recetas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
