const C="mr-safety-8b428742bf",FILES=["./","three.min.js","manifest.webmanifest","icon-192.png","icon-512.png","fonts/archivo.woff2","fonts/atk400.woff2","fonts/atk700.woff2","fonts/mono500.woff2"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("mr-safety-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* the page: newest version when online, saved copy when offline; everything else: saved copy first */
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;
  if(q.mode==="navigate")e.respondWith(fetch(q.url,{cache:"no-cache"}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put("./",k));}return r;}).catch(()=>caches.match("./")));
  else e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q,k));}return r;})));});
