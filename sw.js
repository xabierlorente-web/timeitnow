const V="timeit-v3",SHELL=["/","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.startsWith("/music/"))return; // el audio lo sirve la red (soporta Range)
  if(r.mode==="navigate"){
    if(self.navigator.onLine!==false){if(u.pathname==="/")e.waitUntil(fetch("/",{cache:"no-store"}).then(x=>{if(x.ok)return caches.open(V).then(h=>h.put("/",x))}).catch(()=>{}));return} // con red: carga normal del navegador, sin interceptar
    const home=u.pathname==="/";e.respondWith(fetch(r).then(x=>{if(home&&x.ok){const c=x.clone();caches.open(V).then(h=>h.put("/",c))}return x}).catch(()=>caches.match(home?"/":r).then(m=>m||caches.match("/"))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x})));
});
