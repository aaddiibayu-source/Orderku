const AWALAN='orderku-produksi-';
const C=AWALAN+'v5.61';
const BERKAS=['./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.allSettled(BERKAS.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  // mung mbusak cache lawas duweke ORDERKU, cache aplikasi liya neng domain padha ora dientek
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(AWALAN)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET') return;
  if(u.origin!==location.origin) return;
  if(e.request.mode==='navigate'){
    // online: jupuk sing paling anyar lan simpen; offline: pakai salinan pungkasan
    const utama=u.pathname.endsWith('/')||u.pathname.endsWith('/index.html');
    e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{
      if(r.ok&&utama){ const salin=r.clone(); e.waitUntil(caches.open(C).then(c=>c.put('./index.html',salin))); }
      return r;
    }).catch(()=>caches.match('./index.html',{cacheName:C})));
    return;
  }
  e.respondWith(caches.match(e.request,{cacheName:C}).then(h=>h||fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(C).then(ca=>ca.put(e.request,c)); } return r; })));
});
