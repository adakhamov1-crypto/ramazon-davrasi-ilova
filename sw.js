const K='rd-b0807c0f',BU=new URL('./',location.href).href;
const ol=async()=>{const r=await fetch(BU+'?v=b0807c0f',{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes('data-v="b0807c0f"'))throw Error('eski sahifa keldi');await(await caches.open(K)).put(BU,r)};
const tozala=async()=>{let eski=0;for(const k of await caches.keys())if(k!=K&&k!='rd-rasm'){const r=await caches.match(BU,{cacheName:k});if(r&&!(await r.text()).includes('data-v="'))eski=1;await caches.delete(k)}
 await clients.claim();if(eski&&performance.now()<5e3)for(const c of await clients.matchAll({type:'window'})){const u=new URL(c.url);u.searchParams.set('v','b0807c0f');if(u.hash)c.navigate(u.href).catch(()=>0)}};
addEventListener('install',e=>e.waitUntil(ol().then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(tozala()));
const saqla=async(nom,q)=>{const c=await caches.open(nom),r=await c.match(q);if(r)return r;const y=await fetch(q);if(y.ok)c.put(q,y.clone());return y};
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
 if(q.mode=='navigate'&&u.origin+u.pathname==BU)e.respondWith(caches.open(K).then(c=>c.match(BU)).then(r=>r||fetch(q)));
 else if(u.href.startsWith(BU+'s/')||u.host=='fonts.gstatic.com')e.respondWith(saqla('rd-rasm',q))});