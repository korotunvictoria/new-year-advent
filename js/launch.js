"use strict";
// Сначала получаем один комплект на текущий экран. Пакеты содержат обычные
// сжатые файлы. Декодируем картинки и звук по мере использования.
(() => {
 const source=document.currentScript.dataset.main;
 const send=(type,detail={})=>parent.postMessage({channel:"advent-viewport-v125",type,...detail},"*");
 const scale= Math.min(devicePixelRatio||1,3);
 const side=Math.max(innerWidth,innerHeight),short=Math.min(innerWidth,innerHeight);
 const tier=side<=1200||short<=560?"phone":side*scale>2050?"large":"normal";
 const sets=AdventSets;
 const jobs=[...sets.common,...sets[tier],...(tier==="phone"?[]:sets.wide)];
 // Порядок относится только к подготовке. Вход ждёт все пакеты.
 const pending=new Set(jobs.filter(j=>j.boot));
 jobs.sort((a,b)=>Number(!!b.boot)-Number(!!a.boot));
 const total=jobs.reduce((s,b)=>s+b.bytes,0);
 const urls=new Map(),sounds=new Map();
 const key=f=>f.replace(/\/bank-10\/(film-[\w-]+?)-(960|1600|2560)(-v2)?\.webp$/,"/bank-10/$1.webp")
   .replace(/(\/optimized\/(?:office-clean|office-extension-08|cover|cover-compact))-\d+\.webp$/,"$1.webp");
 function get(f){
   if(!f||/^(?:blob|data):/.test(f))return f;
   const url=urls.get(key(f));
   if(!url)throw Error("Отсутствует ресурс "+f);
   return url;
 }
 const base=new URL(".",location.href);
 let cache,finished=0,last=-1,stopped=false;
 const progress=()=>{
   const bytes=jobs.reduce((n,j)=>n+(j.loaded||0),0);
   const pct=Math.floor(960*bytes/total);
   if(!stopped&&pct>last){last=pct;send("package-progress",{fraction:pct/1000})}
 };
 function bytesOf(b64){
   if(typeof Uint8Array.fromBase64==="function")return Uint8Array.fromBase64(b64);
   const raw=atob(b64),data=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)data[i]=raw.charCodeAt(i);
   return data;
 }
 function put(entries){
   for(const [f,type,b64] of entries){
     if(urls.has(key(f)))throw Error("Повтор "+f);
     const blob=new Blob([bytesOf(b64)],{type});
     urls.set(key(f),URL.createObjectURL(blob));
     if(type==="audio/mpeg")sounds.set(f,blob);
   }
 }
 const format="AdventPackage(";
 async function parse(response,job,signal){
   if(!response.ok)throw Error("HTTP "+response.status);
   let b;
   if(response.body?.getReader){
     b=new Uint8Array(job.bytes);let i=0;
     const reader=response.body.getReader();
     while(true){
       const {done,value}=await reader.read();if(done)break;
       b.set(value,i);i+=value.length;job.loaded=i;progress();
       if(signal.aborted)throw Error("Остановлено");
     }
     if(i!==job.bytes)throw Error("Не весь пакет");
   }else b=new Uint8Array(await response.arrayBuffer());
   if(b.length!==job.bytes)throw Error("Размер пакета");
   if(globalThis.crypto?.subtle){
     const digest=await crypto.subtle.digest("SHA-256",b);
     const hex=Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,"0")).join("");
     if(hex!==job.sha)throw Error("Проверка пакета");
   }
   const text=new TextDecoder().decode(b);
   if(!text.startsWith(format)||!text.endsWith(");"))throw Error("Формат пакета");
   return [JSON.parse(text.slice(format.length,-2)),b];
 }
 async function request(job){
   const target=new URL(job.file,base).href;
   for(let n=0;n<3;n++){
     const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),65000);
     try{
       let saved;
       if(!n&&cache)try{saved=await cache.match(target)}catch{}
       const res=saved||await fetch(target,{cache:n?"reload":"default",signal:ctrl.signal});
       const [items,bytes]=await parse(res,job,ctrl.signal);
       if(!saved&&cache)try{await cache.put(target,new Response(bytes))}catch{}
       return items;
     }catch(error){
       job.loaded=0;
       if(cache)try{await cache.delete(target)}catch{}
       if(n===2||stopped)throw error;
       await new Promise(resolve=>setTimeout(resolve,300*(n+1)));
     }finally{clearTimeout(timer)}
   }
 }
 // Обычный двойной щелчок по index.html работает и при запрете fetch(file:).
 function script(src){
   return new Promise((resolve,reject)=>{
     const el=document.createElement("script");
     el.src=src;el.onload=()=>{el.remove();resolve()};el.onerror=()=>reject(Error(src));
     document.head.append(el);
   });
 }
 async function prepareScene(){
   window.AdventFiles={get,tier,sound:key=>sounds.get(key),get count(){return urls.size}};
   for(const [name,f] of Object.entries(sets.css))
     document.documentElement.style.setProperty(name,'url("'+get(f)+'")');
   if(document.fonts&&window.FontFace){
     const font=new FontFace("Montserrat",'url("'+get("assets/fonts/Montserrat-Variable.woff")+'")',{weight:"100 900"});
     await font.load();document.fonts.add(font);
   }
   await script(source);
   if(typeof window.AdventStart!=="function")throw Error("Нет модуля запуска");
   await Promise.all([AdventRoomArt.prepare(),ReindeerGame.preload(2)]);
 }
 async function prepare(){
   const local=location.protocol==="file:";
   const cacheName="advent-sets-"+base.pathname;
   if(!local)try{cache=await caches.open(cacheName)}catch{}
   if(local)window.AdventPackage=put;
   progress();
   let next=0,scene;
   try{
     await Promise.all(Array.from({length:local?2:4},async()=>{
       while(next<jobs.length&&!stopped){
         const job=jobs[next++];
         if(local)await script(job.file);else put(await request(job));
         job.loaded=job.bytes;finished++;progress();
         pending.delete(job);
         if(!pending.size&&!scene){
           scene=prepareScene();
           // Ошибка может прийти до завершения других запросов.
           scene.catch(()=>{stopped=true});
         }
       }
     }));
     await scene;
   }finally{
     if(local)delete window.AdventPackage;
   }
   if(!scene||finished!==jobs.length||urls.size!==sets.count)throw Error("Не все ресурсы готовы");
   if(cache){
     const valid=new Set(Object.values(sets).filter(Array.isArray).flat().map(j=>new URL(j.file,base).href));
     cache.keys().then(keys=>Promise.all(keys.filter(k=>!valid.has(k.url)).map(k=>cache.delete(k)))).catch(()=>{});
   }
   window.AdventStart();
   window.AdventInitialReady=Promise.resolve(AdventMedia.allowMusic());
   await window.AdventInitialReady;
   send("package-progress",{fraction:1});
   send("ready");
 }
 prepare().catch(e=>{stopped=true;console.error("Подготовка курса",e);send("startup-error")});
})();
