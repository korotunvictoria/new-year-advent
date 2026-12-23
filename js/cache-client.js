"use strict";
// HTTP-кеш дополняется локальным кешем статических файлов. file:// работает без service worker.
(() => {
  if (!/^https?:$/.test(location.protocol) || !("serviceWorker" in navigator)) return;
  const install = () => navigator.serviceWorker.register("./sw.js", { scope: "./", updateViaCache: "none" }).catch(() => {});
  let started = false;
  addEventListener("message", event => {
    if (started || event.source !== document.getElementById("project-frame")?.contentWindow || event.data?.channel !== "advent-viewport-v125" || event.data.type !== "cache-ready") return;
    started = true;
    if ("requestIdleCallback" in window) requestIdleCallback(install, { timeout: 3000 });
    else setTimeout(install, 1500);
  });
})();
