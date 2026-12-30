const cacheName = 'tabel-sktb-3.3-v1';
const files = ['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(p => new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method !== 'GET') return;
 if(e.request.mode==='navigate' && e.request.url.startsWith(self.registration.scope)){
  e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(files[0]))));
 } else if(files.includes(e.request.url)) {
  e.respondWith(caches.open(cacheName).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
 }
});