const CACHE='mi-garaje-def-v48-profit-click-table';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icons/icon.svg','./icons/icon-64.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(x=>x!==CACHE).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request).then(r=>{let c=r.clone();caches.open(CACHE).then(z=>z.put(e.request,c));return r}).catch(()=>caches.match('./index.html'))))});

self.addEventListener('push',event=>{
 let data={title:'Mi Garaje',body:'Tienes un recordatorio pendiente.',url:'./'};
 try{if(event.data)data={...data,...event.data.json()}}catch(_){}
 event.waitUntil(self.registration.showNotification(data.title||'Mi Garaje',{body:data.body||'Tienes un recordatorio pendiente.',icon:'./icons/icon-192.png',badge:'./icons/icon-64.png',data:{url:data.url||'./'}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();const target=event.notification.data?.url||'./';
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const client of list){if('focus' in client)return client.focus()}return clients.openWindow(target)}));
});
