// Ao publicar uma versão nova do app, aumente o número abaixo.
const V='viagem-1';
const F=['./','index.html','manifest.json','leaflet.js','leaflet.css','pdf.min.js','pdf.worker.min.js','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('viagem-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:!font}).then(r=>r||fetch(e.request).then(x=>{
    if(x.ok||x.type==='opaque'){const c=x.clone();caches.open(V).then(k=>k.put(e.request,c))}
    return x;
  })));
});
