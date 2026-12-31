// Keeps the app on the phone so it opens without internet. Online visits refresh the copy.
const C='expenses-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const mine=new URL(e.request.url).origin===location.origin;
 const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
 e.respondWith(caches.match(e.request,{ignoreSearch:mine}).then(h=>{if(h){e.waitUntil(net.catch(()=>{}));return h}return net}))});
