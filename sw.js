// Offline-Cache für den Satz-Tracker. Trainingsdaten liegen NICHT hier, sondern nur im Speicher des Geräts.
const CACHE='satztracker-v10';
const FILES=['./','index.html','fonts.css','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png',"fonts/Barlow-400.woff2","fonts/Barlow-500.woff2","fonts/Barlow-600.woff2","fonts/BarlowCondensed-600.woff2","fonts/BarlowCondensed-600i.woff2","fonts/BarlowCondensed-700.woff2","fonts/BarlowCondensed-700i.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);if(url.origin!==location.origin)return;
  // Seite: erst Netz (für Updates), sonst Cache. Rest: Cache zuerst.
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
