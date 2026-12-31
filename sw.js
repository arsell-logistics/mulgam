// 인터넷이 되면 새 버전을 받고, 안 되면 저장해 둔 파일로 열어요
const NAME='mulgam-1',FILES=["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "font-gowun-dodum-korean.woff2", "font-gowun-dodum-latin.woff2", "font-jua-korean.woff2", "font-jua-latin.woff2", "font-sofia-sans-extra-condensed-latin.woff2"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mulgam-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(x=>x.put(e.request.url,c)))}return r}).catch(()=>caches.match(e.request.url,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
