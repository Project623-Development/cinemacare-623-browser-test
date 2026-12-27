const CACHE='cc623-test-v018-cache';
const ASSETS=['./','./index.html','./icon.png','./logo.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cc623-test-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin||!e.request.url.startsWith(self.registration.scope))return;
 const url=new URL(e.request.url);
 if(e.request.mode==='navigate'||url.pathname.endsWith('/index.html')){
   e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;
 }
 if(ASSETS.some(a=>new URL(a,self.registration.scope).pathname===url.pathname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
