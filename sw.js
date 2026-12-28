// অ্যাপের ফাইল ফোনে রাখে; রোগীর তথ্য বা Supabase-এর অনুরোধ এখানে জমা হয় না
const C='rx-v1',HOSTS=['cdnjs.cloudflare.com','fonts.googleapis.com','fonts.gstatic.com'];
const PAGES=['/','/manifest.json','/icon-192.png','/icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(PAGES.map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!=='GET'||(u.origin!==location.origin&&!HOSTS.includes(u.hostname)))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r})
.catch(()=>caches.match(e.request,{ignoreSearch:true})))});
