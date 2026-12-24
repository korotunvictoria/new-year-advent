"use strict";
const version="web-151b32ad56d1",files=["index.html","desktop.html","css/base.css?v=web-151b32ad56d1","css/viewport.css?v=web-151b32ad56d1","css/phone.css?v=web-151b32ad56d1","css/adaptive.css?v=web-151b32ad56d1","css/project.css?v=web-151b32ad56d1","js/project.js?v=web-151b32ad56d1","js/portrait-room.js?v=web-151b32ad56d1","js/vendor/fflate.js","js/scorm-codec.js","js/scorm.js?v=web-151b32ad56d1","js/viewport-host.js?v=web-151b32ad56d1","js/cache-client.js?v=web-151b32ad56d1","js/launch.js?v=web-151b32ad56d1","js/sets.js?v=web-151b32ad56d1","assets/layers/snow-globe.webp"];
const base=new URL("./",self.location.href);
const prefix="advent-"+base.pathname.replace(/[^a-z0-9]/gi,"-")+"-";
const name=prefix+version;
const core=new Set(files.map(path=>new URL(path,base).href));
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const cache=await caches.open(name);
 await Promise.all([...core].map(async url=>{
   const res=await fetch(url,{cache:url.endsWith(".html")?"no-cache":"force-cache"});
   if(!res.ok)throw Error(url);
   await cache.put(url,res);
 }));
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=="GET"||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 if(url.pathname.endsWith("/"))url.pathname+="index.html";
 const page=e.request.mode==="navigate";
 if(page)url.search="";
 if(!core.has(url.href))return;
 e.respondWith((async()=>{
   const cached=await (await caches.open(name)).match(url.href);
   if(!page)return cached||fetch(e.request);
   try{
     const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),4000);
     try{const r=await fetch(e.request,{signal:ctrl.signal,cache:"no-cache"});if(r.ok||!cached)return r}
     finally{clearTimeout(timer)}
   }catch{if(!cached)throw Error("Нет соединения")}
   return cached;
 })());
});
