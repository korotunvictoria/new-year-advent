"use strict";
// Область курса равна доступной области плеера. Масштабирование осталось только у предметных сцен.
(() => {
  const channel = "advent-viewport-v125";
  const frame = document.getElementById("project-frame"), loading = document.getElementById("viewer-loading");
  const loadingText = document.getElementById("viewer-loading-text"), retry = document.getElementById("viewer-retry");
  let pending = 0;
  const track=loading.querySelector(".load-track"), meter=loading.querySelector(".load-meter");
  const value=loading.querySelector(".load-value"), snow=loading.querySelector(".globe-flakes");
  let roomRetry=false, fraction=null, ready=false, timeout;
  for(let i=0;i<42;i++){
    const flake=document.createElement("i");
    flake.style.cssText="left:"+(i*37%99)+"%;--rest:"+(i*47%93)+"%;width:"+(1.4+i%4*.52)+"px;animation-duration:"+(3+i%7*.67)+"s;animation-delay:-"+(i*.73)+"s";
    snow.append(flake);
  }
  // Неопределённая шкала до первого измеримого этапа, затем фактическая доля.
  function progress(n){
    value.hidden=!Number.isFinite(n);
    if(value.hidden){
      track.removeAttribute("aria-valuenow");
      track.firstElementChild.style.transform="";
    }else{
      const pct=Math.max(0,Math.min(100,Math.floor(n*100)));
      track.setAttribute("aria-valuenow",pct);
      track.firstElementChild.style.transform="scaleX("+(pct/100)+")";
      value.textContent=pct+"%";
    }
  }
  function show(text,error=false){
    loadingText.textContent=text;
    retry.hidden=!error; meter.hidden=error;
    frame.inert=true;loading.hidden=false;
    loading.focus({preventScroll:true});
    if(error)clearTimeout(timeout);
  }
  function hide(){
    clearTimeout(timeout);
    const restore=document.activeElement===loading||document.activeElement===retry;
    frame.inert=false;loading.hidden=true;retry.hidden=true;
    if(restore){
      frame.focus({preventScroll:true});
      // При медленном повороте inert временно снимает фокус внутри iframe.
      frame.contentWindow?.postMessage({channel,type:"viewer-restored"},"*");
    }
  }
  function watch(){
    clearTimeout(timeout);
    timeout=setTimeout(()=>show("Не удалось открыть адвент",true),90000);
  }
  function launch(){
    fraction=null;ready=false;roomRetry=false;
    progress(null);show("Загружаем адвент…");
    watch();
    frame.src=url.href;
  }
  function tellFrame() { frame.contentWindow?.postMessage({channel,type:"presentation",scaled:false,blocked:false},"*"); }
  function layout() {
    pending = 0;
    document.documentElement.dataset.profile=innerWidth<=1200||innerHeight<=680?"mobile":"desktop";
    // Внутри LMS размеры фрейма задаёт сам плеер. 100dvh отслеживает его даже во время загрузки.
    if(window.self!==window.top)return;
    const visual = window.visualViewport;
    // Нативное увеличение страницы не обнуляет масштаб приложения.
    if (!visual || Math.abs(visual.scale - 1) < 0.01) {
      document.documentElement.style.setProperty("--screen-width", (visual?.width || innerWidth) + "px");
      document.documentElement.style.setProperty("--screen-height", (visual?.height || innerHeight) + "px");
      document.documentElement.style.setProperty("--screen-left", (visual?.offsetLeft || 0) + "px");
      document.documentElement.style.setProperty("--screen-top", (visual?.offsetTop || 0) + "px");
    }
  }
  function scheduleLayout() { if (!pending) pending = requestAnimationFrame(layout); }
  addEventListener("message", event => {
    const message = event.data;
    if (event.source !== frame.contentWindow || message?.channel !== channel) return;
    if (message.type === "bridge-ready") { tellFrame(); return; }
    if (message.type === "ready") {ready=true;hide();return;}
    if (message.type === "room-progress"){
      fraction=message.fraction;
      if(!loading.hidden&&retry.hidden){
        if(!ready)watch();
        loadingText.textContent="Загружаем комнату…";
        progress(fraction);
      }
      return;
    }
    if(message.type==="enter-room"){roomRetry=true;progress(fraction);show("Загружаем комнату…");return;}
    if(message.type==="room-failed"){roomRetry=true;show("Не удалось загрузить комнату",true);return;}
    if(message.type==="room-ready"){hide();return;}
    if (message.type === "startup-error" && !loading.hidden) {
      show("Не удалось открыть адвент",true);
      return;
    }
  });
  addEventListener("resize", scheduleLayout);
  visualViewport?.addEventListener("resize", scheduleLayout);
  visualViewport?.addEventListener("scroll", scheduleLayout);
  const url = new URL("desktop.html", location.href);
  url.search = location.search;
  retry.addEventListener("click", () => {
    if(!ready||!roomRetry){launch();return;}
    progress(null);show("Загружаем комнату…");
    frame.contentWindow.postMessage({channel,type:"room-retry"},"*");
  });
  layout();
  // Только демонстрация оформления для отдельной страницы просмотра.
  if(location.hash==="#globe-preview"){
    progress(.64);show("Загружаем комнату…");
  }else launch();
})();
