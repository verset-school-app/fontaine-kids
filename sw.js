// Hors connexion, pour Fontaine Kids seulement : aucun autre cache n'est lu ni effacé.
const NOM="fontaine-kids-v2",F=["./","index.html","app.js","art.js","lecons.js","illus.js","fiches.js","eq.js","nunito.woff2","manifest.json","icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(NOM).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("fontaine-kids-")&&x!==NOM).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!u.href.startsWith(self.registration.scope))return;e.respondWith((async()=>{const c=await caches.open(NOM);try{const r=await fetch(e.request);if(r.ok)c.put(u.origin+u.pathname,r.clone());return r}catch(x){return await c.match(u.origin+u.pathname)||await c.match("index.html")}})())});
