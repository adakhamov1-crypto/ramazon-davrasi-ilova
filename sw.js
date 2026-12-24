const K='rd-48af3579',BU=new URL('./',location.href).href;
addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.add(new Request(BU,{cache:'reload'}))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(a=>Promise.all(a.filter(k=>k!=K&&k!='rd-rasm').map(k=>caches.delete(k)))).then(()=>clients.claim())));
const saqla=async(nom,q)=>{const c=await caches.open(nom),r=await c.match(q);if(r)return r;const y=await fetch(q);if(y.ok)c.put(q,y.clone());return y};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
 if(q.mode=='navigate'&&u.origin+u.pathname==BU)e.respondWith(caches.open(K).then(c=>c.match(BU)).then(r=>r||fetch(q)));
 else if(u.href.startsWith(BU+'s/')||u.host=='fonts.gstatic.com')e.respondWith(saqla('rd-rasm',q))});