const C='orderku-produksi-v5.53';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['./index.html','./manifest.json','./icon-192.png','./icon-512.png'].map(u=>c.add(u)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.origin!==location.origin) return;
  if(e.request.mode==='navigate'){ e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html'))); return; }
  e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(C).then(ca=>ca.put(e.request,c)); } return r; }).catch(()=>h)));
});
