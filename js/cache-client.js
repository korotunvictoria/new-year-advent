"use strict";
// Пакеты живут отдельно. Рабочий процесс сохраняет только оболочку курса.
if(/^https?:$/.test(location.protocol)&&"serviceWorker" in navigator)
  navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{});
