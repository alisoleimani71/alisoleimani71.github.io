const key='motat-de-v2';
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./rail-192.png','./rail-512.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==key&&(/^(bahnradar-de-|motat-de-)/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(url.origin!==location.origin||!url.pathname.startsWith('/train/'))return
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="background:#08172d;color:white;font:18px system-ui;padding:10%"><h1>MoTAT</h1>Offline · Für Fahrpläne, Preise und Verfügbarkeit bitte mit dem Internet verbinden.<p><a style="color:#68efd0" href="/train/">Erneut versuchen</a>',{headers:{'Content-Type':'text/html;charset=utf-8'}})))
 else if(/(rail-\d+\.png|manifest\.webmanifest)$/.test(url.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))
})
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{let tab=list.find(c=>new URL(c.url).pathname.startsWith('/train/'));return tab?tab.focus():self.clients.openWindow('/train/')}))})
