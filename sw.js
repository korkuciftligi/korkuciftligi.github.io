// Always asks the site for the newest game first; the kept copy is for when there is no connection.
const N='kc-dc6ff32712',F=["./", "manifest.webmanifest", "ikon-180.png", "ikon-192.png", "font/j10.woff2", "font/j10x.woff2", "font/j15.woff2", "font/j15x.woff2", "font/j24.woff2", "font/j24x.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kc-')&&n!==N).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
  if(q.mode!=='navigate')return e.respondWith(caches.match(q).then(r=>r||fetch(q)));
  e.respondWith((async()=>{const net=fetch(q.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(N)).put('./',r.clone());return r}),old=await caches.match('./');
    if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(r,5000,old))])})())});
