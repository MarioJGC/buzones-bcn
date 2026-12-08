const C='buzones-v1';const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname.endsWith('tile.openstreetmap.org')){e.respondWith(caches.open('tiles').then(async c=>{const r=await c.match(e.request);if(r)return r;const n=await fetch(e.request);c.put(e.request,n.clone());return n}));return}
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&ASSETS.some(a=>e.request.url.endsWith(a.replace('./',''))))caches.open(C).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>caches.match(e.request)))});
