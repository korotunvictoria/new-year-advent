/* js/mobile-gestures.js */
"use strict";
// Листаем только при уверенном поперечном движении. Вертикальное оставляем браузеру.
function AdventSwipe(surface,turn) {
  let start=null;
  surface.addEventListener("pointerdown",event=>{
    start=null;
    if(event.pointerType==="mouse" || !event.isPrimary || event.target.closest("button,a,input"))return;
    start={id:event.pointerId,x:event.clientX,y:event.clientY};
    surface.setPointerCapture(event.pointerId);
  });
  const reset=()=>{start=null};
  surface.addEventListener("pointercancel",reset);
  surface.addEventListener("lostpointercapture",reset);
  surface.addEventListener("pointerup",event=>{
    if(start?.id!==event.pointerId)return;
    const dx=event.clientX-start.x,dy=event.clientY-start.y;
    reset();
    if(Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)*1.5)turn(dx<0?1:-1);
  });
}

;
/* js/viewport-bridge.js */
"use strict";
// Обмен только с родительским просмотрщиком. Работает и у локальных file:// с opaque origin.
(() => {
  if (window.parent === window) return;
  const channel = "advent-viewport-v125";
  const state = window.AdventHostViewport = { blocked: false, scaled: false };
  let ready=false, failed=false;
  const send = (type, detail = {}) => parent.postMessage({ channel, type, ...detail }, "*");
  document.addEventListener("DOMContentLoaded", async () => {
    try { await window.AdventInitialReady; }
    catch { send("startup-error"); return; }
    if (failed || !window.AdventApp) { send("startup-error"); return; }
    ready = true; send("ready");
  });
  addEventListener("error", event => {
    if (!ready && typeof event.message === "string") { failed = true; send("startup-error"); }
  });
  send("bridge-ready");
})();

;
/* js/data/mobile-images.js */
"use strict";
// Лёгкие копии при неизменной геометрии.
window.AdventMobileImages = {"assets/gifts-atlas.webp":"assets/mobile/gifts-atlas.webp","assets/images/clean-background.webp":"assets/mobile/images/clean-background.webp","assets/images/day-01/bells.webp":"assets/mobile/images/day-01/bells.webp","assets/images/day-01/cabin.webp":"assets/mobile/images/day-01/cabin.webp","assets/images/day-01/cat.webp":"assets/mobile/images/day-01/cat.webp","assets/images/day-01/cover-scene-phone.webp":"assets/mobile/images/day-01/cover-scene-phone.webp","assets/images/day-01/cover-scene.webp":"assets/mobile/images/day-01/cover-scene.webp","assets/images/day-01/day-background.webp":"assets/mobile/images/day-01/day-background.webp","assets/images/day-01/deer-left.webp":"assets/mobile/images/day-01/deer-left.webp","assets/images/day-01/deer-right.webp":"assets/mobile/images/day-01/deer-right.webp","assets/images/day-01/deer.webp":"assets/mobile/images/day-01/deer.webp","assets/images/day-01/distance.webp":"assets/mobile/images/day-01/distance.webp","assets/images/day-01/finish-at-cabin-compact.webp":"assets/mobile/images/day-01/finish-at-cabin-compact.webp","assets/images/day-01/finish-at-cabin-warning.webp":"assets/mobile/images/day-01/finish-at-cabin-warning.webp","assets/images/day-01/finish-at-cabin.webp":"assets/mobile/images/day-01/finish-at-cabin.webp","assets/images/day-01/finish-gate.webp":"assets/mobile/images/day-01/finish-gate.webp","assets/images/day-01/fir-clean.webp":"assets/mobile/images/day-01/fir-clean.webp","assets/images/day-01/fir.webp":"assets/mobile/images/day-01/fir.webp","assets/images/day-01/pit.webp":"assets/mobile/images/day-01/pit.webp","assets/images/day-01/ramp-forward.webp":"assets/mobile/images/day-01/ramp-forward.webp","assets/images/day-01/ramp.webp":"assets/mobile/images/day-01/ramp.webp","assets/images/day-01/stump.webp":"assets/mobile/images/day-01/stump.webp","assets/images/day-01/track-clean.webp":"assets/mobile/images/day-01/track-clean.webp","assets/layers/base.webp":"assets/mobile/layers/base.webp","assets/layers/book.webp":"assets/mobile/layers/book.webp","assets/layers/cat-eyes.webp":"assets/mobile/layers/cat-eyes.webp","assets/layers/cat.webp":"assets/mobile/layers/cat.webp","assets/layers/chest-body.webp":"assets/mobile/layers/chest-body.webp","assets/layers/chest-lid.webp":"assets/mobile/layers/chest-lid.webp","assets/layers/chest-open-lid.webp":"assets/mobile/layers/chest-open-lid.webp","assets/layers/chest-tray.webp":"assets/mobile/layers/chest-tray.webp","assets/layers/door-back-green.webp":"assets/mobile/layers/door-back-green.webp","assets/layers/door-back-red.webp":"assets/mobile/layers/door-back-red.webp","assets/layers/door-front-green.webp":"assets/mobile/layers/door-front-green.webp","assets/layers/door-front-red.webp":"assets/mobile/layers/door-front-red.webp","assets/layers/flame.webp":"assets/mobile/layers/flame.webp","assets/layers/giftbox-dark.webp":"assets/mobile/layers/giftbox-dark.webp","assets/layers/giftbox-light.webp":"assets/mobile/layers/giftbox-light.webp","assets/layers/house.webp":"assets/mobile/layers/house.webp","assets/layers/lights-1.webp":"assets/mobile/layers/lights-1.webp","assets/layers/lights-2.webp":"assets/mobile/layers/lights-2.webp","assets/layers/lights-3.webp":"assets/mobile/layers/lights-3.webp","assets/layers/niche.webp":"assets/mobile/layers/niche.webp","assets/layers/record.webp":"assets/mobile/layers/record.webp","assets/layers/settings.webp":"assets/mobile/layers/settings.webp","assets/layers/stand.webp":"assets/mobile/layers/stand.webp","assets/layers/tag-bell.webp":"assets/mobile/layers/tag-bell.webp","assets/layers/tag-glasses.webp":"assets/mobile/layers/tag-glasses.webp","assets/layers/tag-heart.webp":"assets/mobile/layers/tag-heart.webp","assets/layers/tag-reindeer.webp":"assets/mobile/layers/tag-reindeer.webp","assets/layers/tag-tree.webp":"assets/mobile/layers/tag-tree.webp","assets/layers/tonearm.webp":"assets/mobile/layers/tonearm.webp","assets/layers/tree.webp":"assets/mobile/layers/tree.webp","assets/layers/window-frame.webp":"assets/mobile/layers/window-frame.webp","assets/layers/window-frost.webp":"assets/mobile/layers/window-frost.webp","assets/layers/window-landscape.webp":"assets/mobile/layers/window-landscape.webp","assets/images/modal-tags.webp":"assets/mobile/images/modal-tags.webp","assets/images/tracker-growth-atlas.webp":"assets/mobile/images/tracker-growth-atlas.webp","assets/images/room-proof.jpg":"assets/mobile/images/room-proof.webp"};




window.AdventMobilePacks = {"day1":{"parts":["assets/packs/race-183c453ef6-0.bin","assets/packs/race-183c453ef6-1.bin","assets/packs/race-183c453ef6-2.bin","assets/packs/race-183c453ef6-3.bin","assets/packs/race-183c453ef6-4.bin"]}};
// v144
window.PhoneResources = {
  "assets/images/modal-tags.webp": "assets/displays/small/v144/images/modal-tags.webp",
  "assets/images/day-background.webp": "assets/displays/small/v144/images/day-background.webp",
  "assets/images/day-06/cover-phone.jpg": "assets/displays/small/v144/images/day-06/cover-phone.webp",
  "assets/images/day-06/paper.jpg": "assets/displays/small/v144/images/day-06/paper.webp",
  "assets/images/day-09/cover-phone.jpg": "assets/displays/small/v144/images/day-09/cover-phone.webp",
  "assets/images/day-09/vinyl.webp": "assets/displays/small/v144/images/day-09/vinyl.webp",
  "assets/images/day-09/music-paper.jpg": "assets/displays/small/v144/images/day-09/music-paper.webp",
  "assets/images/day-09/music-paper-phone.jpg": "assets/displays/small/v144/images/day-09/music-paper-phone.webp",
  "assets/images/day-07/decorations/heart.webp": "assets/displays/small/v144/images/day-07/decorations/heart.webp",
  "assets/images/day-07/decorations/star.webp": "assets/displays/small/v144/images/day-07/decorations/star.webp",
  "assets/images/day-07/decorations/tree.webp": "assets/displays/small/v144/images/day-07/decorations/tree.webp",
  "assets/images/day-07/ingredients/baking-powder.webp": "assets/displays/small/v144/images/day-07/ingredients/baking-powder.webp",
  "assets/images/day-07/ingredients/butter.webp": "assets/displays/small/v144/images/day-07/ingredients/butter.webp",
  "assets/images/day-07/ingredients/cinnamon-teaspoon.webp": "assets/displays/small/v144/images/day-07/ingredients/cinnamon-teaspoon.webp",
  "assets/images/day-07/ingredients/eggs.webp": "assets/displays/small/v144/images/day-07/ingredients/eggs.webp",
  "assets/images/day-07/ingredients/flour.webp": "assets/displays/small/v144/images/day-07/ingredients/flour.webp",
  "assets/images/day-07/ingredients/ginger.webp": "assets/displays/small/v144/images/day-07/ingredients/ginger.webp",
  "assets/images/day-07/ingredients/sugar.webp": "assets/displays/small/v144/images/day-07/ingredients/sugar.webp",
  "assets/downloads/day-03/01-dekabrskiy-vecher.jpg": "assets/displays/small/v144/downloads/day-03/01-dekabrskiy-vecher.webp",
  "assets/downloads/day-03/02-zimnyaya-skazka.jpg": "assets/displays/small/v144/downloads/day-03/02-zimnyaya-skazka.webp",
  "assets/downloads/day-03/03-bez-lishnego.jpg": "assets/displays/small/v144/downloads/day-03/03-bez-lishnego.webp",
  "assets/downloads/day-03/04-mandarinovyy-rezerv.jpg": "assets/displays/small/v144/downloads/day-03/04-mandarinovyy-rezerv.webp",
  "assets/downloads/day-03/05-bumazhnaya-zima.jpg": "assets/displays/small/v144/downloads/day-03/05-bumazhnaya-zima.webp",
  "assets/downloads/day-03/06-zima-na-otkrytke.jpg": "assets/displays/small/v144/downloads/day-03/06-zima-na-otkrytke.webp",
  "assets/downloads/day-03/07-plastilinovyy-prazdnik.jpg": "assets/displays/small/v144/downloads/day-03/07-plastilinovyy-prazdnik.webp"
};

;
/* js/resource-loader.js */
"use strict";
// Общая очередь картинок: один запрос на файл, приоритет входа и ограниченное ожидание.
window.AdventLoad = (() => {
  const pending = new Map(), queue = [], blobs = new Map(), packs = new Map();
  let active = 0;
  const progress = {};
  // Повтор только временных сетевых сбоев. Отменённые действия не возобновляем.
  async function receive(file,signal,touch){
    for(let attempt=0;;attempt++){
      try{
        const response=await fetch(file,{signal,cache:attempt?"reload":"force-cache"});
        const bytes=await read(response,touch);
        return {bytes,type:response.headers.get("content-type")};
      }catch(error){
        if(signal.aborted || attempt || /Resource: 4(?!08|29)/.test(error.message))throw error;
        await new Promise(r=>setTimeout(r,220));
      }
    }
  }
  async function read(response, touch) {
    if (!response.ok) throw new Error("Resource: " + response.status);
    touch();
    if (!response.body) return response.arrayBuffer();
    const reader = response.body.getReader(), chunks = []; let size = 0;
    for (;;) {
      const part = await reader.read(); if (part.done) break;
      if (part.value.length) { touch(part.value.length); chunks.push(part.value); size += part.value.length; }
    }
    const bytes = new Uint8Array(size); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    return bytes.buffer;
  }
  const mobile = matchMedia("(pointer: coarse)").matches || Math.max(innerWidth,innerHeight)<=1200;
  const imageURL = file => {
    const url = mobile ? window.AdventMobileImages?.[file] || file : file;
    return window.AdventPackedImages?.[url] || url;
  };
  function pack(name, priority = 1) {
    if(name==="day1" && location.protocol==="file:")return Promise.resolve();
    if ((!mobile && name!=="shared") || !window.AdventMobilePacks?.[name]) return Promise.resolve();
    if (packs.has(name)) return packs.get(name);
    const entry = window.AdventMobilePacks[name];
    if (location.protocol !== "file:") {
      const controller = new AbortController(); let timer;
      progress[name] = 0;
      const touch = (bytes = 0) => {
        progress[name] += bytes;
        if (bytes && name === "shared") window.dispatchEvent(new CustomEvent("advent:room-bytes",{detail:progress[name]}));
        clearTimeout(timer); timer = setTimeout(() => controller.abort(), 60000);
      };
      touch();
      const promise = (async () => {
        const files = entry.parts || [entry.binary], buffers = new Array(files.length); let next = 0;
        await Promise.all(Array.from({ length: Math.min(6, files.length) }, async () => {
          while (next < files.length) {
            const index = next++;
            buffers[index]=(await receive(files[index],controller.signal,touch)).bytes;
          }
        }));
        const merged = new Uint8Array(buffers.reduce((total, buffer) => total + buffer.byteLength, 0)); let offset = 0;
        for (const buffer of buffers) { merged.set(new Uint8Array(buffer), offset); offset += buffer.byteLength; }
        const bytes = merged.buffer, length = new DataView(bytes).getUint32(0, true);
        if (length > bytes.byteLength - 4) throw new Error("Image package index");
        const index = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, length)));
        window.AdventPackedImages ||= {}; window.AdventPackedAudio ||= {};
        for (const item of index) {
          const start = 4 + length + item.offset, end = start + item.length;
          if (start < 4 + length || end > bytes.byteLength) throw new Error("Image package entry");
          const url = URL.createObjectURL(new Blob([bytes.slice(start, end)], { type: item.type }));
          if (item.key.startsWith("audio:")) window.AdventPackedAudio[item.key.slice(6)] = url;
          else window.AdventPackedImages[item.key] = url;
        }
      })().catch(error => { controller.abort(); packs.delete(name); throw error; }).finally(() => clearTimeout(timer));
      packs.set(name, promise); return promise;
    }
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timer = setTimeout(() => fail(), 90000);
      function fail() { clearTimeout(timer); script.remove(); packs.delete(name); reject(new Error("Image package: " + name)); }
      script.src = entry.script; script.fetchPriority = priority > 0 ? "high" : "low";
      script.onload = () => { clearTimeout(timer); script.remove(); resolve(); };
      script.onerror = fail; document.head.append(script);
    });
    packs.set(name, promise); return promise;
  }
  function pump() {
    queue.sort((a, b) => b.priority - a.priority);
    while (active < (mobile ? 3 : 6) && queue.length) {
      const job = queue.shift();
      active++;
      const image = new Image();
      let settled = false, timer, objectURL = null;
      const controller = new AbortController();
      const touch = () => { clearTimeout(timer); timer = setTimeout(() => finish(new Error("Image timeout: " + job.file)), 60000); };
      touch();
      function finish(error) {
        if (settled) return;
        settled = true; clearTimeout(timer); image.onload = image.onerror = null;
        active--; if (error) { controller.abort(); image.src = ""; if (objectURL) URL.revokeObjectURL(objectURL); pending.delete(job.file); job.reject(error); }
        else { if (objectURL) (window.AdventPackedImages ||= {})[job.file] = objectURL; job.resolve(image); }
        pump();
      }
      image.onload = () => image.decode().then(() => finish(), finish);
      image.onerror = () => finish(new Error("Image: " + job.file));
      image.decoding = "async";
      if (location.protocol !== "file:" && !/^(blob:|data:)/.test(job.file)) {
        receive(job.file,controller.signal,touch).then(({bytes,type})=>{
          if(settled)return;
          objectURL=URL.createObjectURL(new Blob([bytes],{type:type||"image/webp"}));
          image.src = objectURL;
        }).catch(finish);
      } else image.src = job.file;
    }
  }
  function image(file, priority = 1, exact = false) {
    if(!exact)file = mobile ? window.AdventMobileImages?.[file] || file : file;
    if(!pending.has(file))file = window.AdventPackedImages?.[file] || file;
    if (pending.has(file)) {
      const queued = queue.find(job => job.file === file);
      if (queued) queued.priority = Math.max(queued.priority, priority);
      return pending.get(file);
    }
    const promise = new Promise((resolve, reject) => queue.push({ file, priority, resolve, reject }));
    pending.set(file, promise); pump(); return promise;
  }
  function images(files, priority = 1) { return Promise.all(files.map(file => image(file, priority))); }
  function activate(root) {
    for (const node of root.querySelectorAll("[data-src]")) {
      const url = imageURL(node.dataset.src);
      node.setAttribute(node.tagName.toLowerCase() === "image" ? "href" : "src", url);
      node.removeAttribute("data-src");
    }
  }
  // Музыка получает полностью загруженный Blob; это исключает повторную потоковую загрузку при каждом play.
  async function audioURL(file, signal, touch = () => {}) {
    if (location.protocol === "file:") return file;
    if (blobs.has(file)) return blobs.get(file);
    const {bytes,type}=await receive(file,signal,touch);
    const url=URL.createObjectURL(new Blob([bytes],{type:type||"audio/mpeg"}));
    blobs.set(file, url); return url;
  }
  return { imageURL, image, images, activate, pack, audioURL, stats: () => ({ active, queued: queue.length, images: pending.size, audio: blobs.size, bytes: { ...progress } }) };
})();


;
/* js/data/assets.js */
window.RoomAssets = {
  "lights-3": {
    box: [1338, 153, 320, 584],
    source: "warm-emission-56",
    file: "assets/layers/lights-3.webp",
  },
  "tag-bell": {
    box: [1220, 541, 86, 100],
    source: "symmetric-paper-original-print-56",
    file: "assets/layers/tag-bell.webp",
  },
  "window-frame": {
    box: [1126, 88, 345, 431],
    source: "frame-clean",
    file: "assets/layers/window-frame.webp",
  },
  "cat-eyes": {
    box: [313, 742, 72, 22],
    source: "cat-eyes",
    file: "assets/layers/cat-eyes.webp",
  },
  record: {
    box: [282, 495, 167, 34],
    source: "record-clean",
    file: "assets/layers/record.webp",
  },
  settings: {
    box: [1476, 764, 65, 65],
    source: "room",
    file: "assets/layers/settings.webp",
  },
  cat: {
    box: [85, 620, 351, 201],
    source: "room",
    file: "assets/layers/cat.webp",
  },
  "tag-tree": {
    box: [414, 265, 77, 106],
    source: "symmetric-paper-original-print-56",
    file: "assets/layers/tag-tree.webp",
  },
  tree: {
    box: [1310, 140, 362, 611],
    source: "tree-composite",
    file: "assets/layers/tree.webp",
  },
  "tag-heart": {
    box: [366, 586, 77, 98],
    source: "symmetric-paper-original-print-56",
    file: "assets/layers/tag-heart.webp",
  },
  "door-back-green": {
    box: [896, 201, 40, 150],
    source: "edge-repaired-56",
    file: "assets/layers/door-back-green.webp",
  },
  "tag-glasses": {
    box: [1374, 599, 75, 91],
    source: "symmetric-paper-original-print-56",
    file: "assets/layers/tag-glasses.webp",
  },
  "tag-reindeer": {
    box: [150, 260, 86, 97],
    source: "symmetric-paper-original-print-56",
    file: "assets/layers/tag-reindeer.webp",
  },
  "door-back-red": {
    box: [896, 201, 40, 150],
    source: "edge-repaired-56",
    file: "assets/layers/door-back-red.webp",
  },
  "chest-open-lid": {
    box: [1181, 600, 182, 105],
    source: "chest-open",
    file: "assets/layers/chest-open-lid.webp",
  },
  "door-front-red": {
    box: [686, 346, 125, 130],
    source: "knob-repaired-56",
    file: "assets/layers/door-front-red.webp",
  },
  book: {
    box: [1399, 764, 65, 65],
    source: "room",
    file: "assets/layers/book.webp",
  },
  "lights-2": {
    box: [1338, 153, 320, 584],
    source: "warm-emission-56",
    file: "assets/layers/lights-2.webp",
  },
  stand: {
    box: [1374, 784, 192, 67],
    source: "stand-clean",
    file: "assets/layers/stand.webp",
  },
  flame: {
    box: [391, 101, 15, 34],
    source: "room",
    file: "assets/layers/flame.webp",
  },
  tonearm: {
    box: [406, 490, 64, 43],
    source: "room",
    file: "assets/layers/tonearm.webp",
  },
  "giftbox-dark": {
    box: [1325, 565, 156, 189],
    source: "dark-clean",
    file: "assets/layers/giftbox-dark.webp",
  },
  "lights-1": {
    box: [1338, 153, 320, 584],
    source: "warm-emission-56",
    file: "assets/layers/lights-1.webp",
  },
  "chest-tray": {
    box: [1157, 695, 203, 45],
    source: "chest-open",
    file: "assets/layers/chest-tray.webp",
  },
  house: {
    box: [480, 20, 716, 831],
    source: "house-repaired-56",
    file: "assets/layers/house.webp",
  },
  "door-front-green": {
    box: [767, 199, 132, 132],
    source: "knob-repaired-56",
    file: "assets/layers/door-front-green.webp",
  },
  "chest-body": {
    box: [1158, 699, 207, 102],
    source: "room",
    file: "assets/layers/chest-body.webp",
  },
  "chest-lid": {
    box: [1157, 652, 209, 66],
    source: "room",
    file: "assets/layers/chest-lid.webp",
  },
  "giftbox-light": {
    box: [1165, 492, 216, 259],
    source: "light-clean",
    file: "assets/layers/giftbox-light.webp",
  },
  niche: {
    box: [757, 187, 151, 149],
    source: "niche-clean",
    file: "assets/layers/niche.webp",
  },
};

;
/* js/data/window-panes.js */
window.RoomWindowPanes = [
  [1173, 127, 1295, 128, 1295, 233, 1173, 233],
  [1306, 127, 1423, 128, 1423, 233, 1306, 233],
  [1173, 242, 1295, 242, 1295, 378, 1173, 378],
  [1306, 242, 1423, 242, 1423, 378, 1306, 378],
  [1173, 386, 1295, 386, 1295, 482, 1173, 482],
  [1306, 386, 1422, 386, 1422, 482, 1306, 482],
];

;
/* js/data/retained-metadata.js */
window.LayerAssetMetadata = {
  "window-frost": {
    width: 1269,
    height: 1240,
    bounds: [199, 81, 873, 1081],
    alphaMin: 0,
    alphaMax: 255,
    corners: [0, 0, 1, 0],
  },
  "window-landscape": {
    width: 1060,
    height: 1484,
    bounds: [0, 0, 1060, 1484],
    alphaMin: 255,
    alphaMax: 255,
    corners: [255, 255, 255, 255],
  },
};

;
/* js/data/layout.js */
"use strict";
// Единый размер и арка — по исходной нише; центры сохраняют композицию 35.
window.RoomLayout = {
  niches: [
    [833, 262],
    [741, 410],
    [920, 410],
    [664, 556],
    [831, 556],
    [1003, 556],
    [619, 705],
    [764, 705],
    [910, 705],
    [1055, 705],
  ],
  nicheSize: [136, 142],
  redDays: [2, 5, 7, 9],
  groups: [
    ["landscape", "Вид за окном"],
    ["snow", "Снег"],
    ["frost", "Иней"],
    ["window", "Рама окна"],
    ["tree", "Ёлка"],
    ["lights-1", "Огоньки: группа 1"],
    ["lights-2", "Огоньки: группа 2"],
    ["lights-3", "Огоньки: группа 3"],
    ["giftboxes", "Коробки перед ёлкой"],
    ["house", "Домик"],
    ["niches", "Ниши"],
    ["gifts", "10 подарков"],
    ["doors", "Створки"],
    ["cat-shadow", "Неподвижная тень кошки"],
    ["cat", "Кошка"],
    ["tags", "5 бирок"],
    ["record", "Пластинка"],
    ["tonearm", "Тонарм"],
    ["glow", "Свет свечи"],
    ["flame", "Пламя"],
    ["chest", "Шкатулка"],
    ["stand", "Подставка"],
    ["buttons", "Книга и настройки"],
  ],
};

;
/* js/data/gifts.js */
"use strict";
window.GIFT_STATE_ITEMS = [
  {
    id: 1,
    title: "Бубенчики",
    crop: [24, 20, 392, 384],
    center: [831, 258],
    size: [98, 98],
  },
  {
    id: 2,
    title: "Мандарин",
    crop: [424, 48, 322, 360],
    center: [739, 411],
    size: [98, 98],
  },
  {
    id: 3,
    title: "Снежный шар",
    crop: [796, 28, 328, 376],
    center: [922, 411],
    size: [98, 98],
  },
  {
    id: 4,
    title: "Закладка",
    crop: [1184, 15, 306, 390],
    center: [653, 568],
    size: [96, 103],
  },
  {
    id: 5,
    title: "Снежинка",
    crop: [1520, 24, 352, 380],
    center: [831, 568],
    size: [98, 98],
  },
  {
    id: 6,
    title: "Кинохлопушка",
    crop: [30, 440, 332, 350],
    center: [1007, 568],
    size: [96, 100],
  },
  {
    id: 7,
    title: "Имбирное печенье",
    crop: [418, 444, 300, 360],
    center: [602, 730],
    size: [92, 102],
  },
  {
    id: 8,
    title: "Салатник",
    crop: [746, 476, 376, 320],
    center: [754, 730],
    size: [101, 96],
  },
  {
    id: 9,
    title: "Кассета",
    crop: [1144, 506, 356, 254],
    center: [906, 730],
    size: [96, 83],
  },
  {
    id: 10,
    title: "Портретная рамка",
    crop: [1540, 424, 328, 384],
    center: [1058, 730],
    size: [93, 104],
  },
];

;
/* js/data/gift-clips.js */
"use strict";
window.GIFT_STATE_CLIPS = [
  {
    id: 1,
    path: "M118 32h12v1h-12ZM306 32h6v1h-6ZM114 33h22v1h-22ZM301 33h20v1h-20ZM111 34h29v1h-29ZM298 34h27v1h-27ZM110 35h32v1h-32ZM295 35h32v1h-32ZM109 36h35v1h-35ZM292 36h36v1h-36ZM108 37h38v1h-38ZM290 37h40v1h-40ZM107 38h41v1h-41ZM288 38h43v1h-43ZM106 39h43v1h-43ZM286 39h46v1h-46ZM105 40h46v1h-46ZM285 40h48v1h-48ZM104 41h49v1h-49ZM282 41h52v1h-52ZM103 42h51v1h-51ZM281 42h54v1h-54ZM102 43h53v1h-53ZM280 43h56v1h-56ZM101 44h56v1h-56ZM279 44h57v1h-57ZM100 45h58v1h-58ZM277 45h60v1h-60ZM100 46h60v1h-60ZM276 46h62v1h-62ZM99 47h62v1h-62ZM274 47h64v1h-64ZM98 48h64v1h-64ZM273 48h66v1h-66ZM97 49h66v1h-66ZM272 49h68v1h-68ZM96 50h68v1h-68ZM271 50h69v1h-69ZM96 51h69v1h-69ZM270 51h71v1h-71ZM95 52h71v1h-71ZM269 52h72v1h-72ZM94 53h73v1h-73ZM268 53h74v1h-74ZM94 54h74v1h-74ZM267 54h76v1h-76ZM93 55h76v1h-76ZM266 55h77v1h-77ZM93 56h77v1h-77ZM265 56h79v1h-79ZM92 57h79v1h-79ZM264 57h80v1h-80ZM91 58h81v1h-81ZM263 58h82v1h-82ZM91 59h82v1h-82ZM262 59h84v1h-84ZM90 60h84v1h-84ZM262 60h84v1h-84ZM90 61h85v1h-85ZM261 61h86v1h-86ZM89 62h86v1h-86ZM260 62h87v1h-87ZM88 63h88v1h-88ZM259 63h89v1h-89ZM88 64h89v1h-89ZM258 64h91v1h-91ZM87 65h91v1h-91ZM257 65h93v1h-93ZM86 66h93v1h-93ZM256 66h94v1h-94ZM85 67h95v1h-95ZM255 67h96v1h-96ZM85 68h95v1h-95ZM254 68h97v1h-97ZM84 69h97v1h-97ZM254 69h98v1h-98ZM83 70h99v1h-99ZM253 70h99v1h-99ZM83 71h100v1h-100ZM252 71h101v1h-101ZM82 72h102v1h-102ZM252 72h101v1h-101ZM82 73h102v1h-102ZM251 73h103v1h-103ZM81 74h104v1h-104ZM250 74h105v1h-105ZM81 75h105v1h-105ZM250 75h105v1h-105ZM80 76h107v1h-107ZM249 76h107v1h-107ZM80 77h108v1h-108ZM248 77h108v1h-108ZM79 78h110v1h-110ZM247 78h110v1h-110ZM78 79h112v1h-112ZM247 79h111v1h-111ZM77 80h113v1h-113ZM246 80h113v1h-113ZM77 81h114v1h-114ZM245 81h114v1h-114ZM76 82h116v1h-116ZM244 82h116v1h-116ZM75 83h117v1h-117ZM244 83h117v1h-117ZM74 84h119v1h-119ZM243 84h118v1h-118ZM74 85h120v1h-120ZM242 85h120v1h-120ZM73 86h121v1h-121ZM242 86h120v1h-120ZM72 87h123v1h-123ZM241 87h122v1h-122ZM72 88h124v1h-124ZM240 88h124v1h-124ZM71 89h125v1h-125ZM239 89h125v1h-125ZM71 90h126v1h-126ZM239 90h126v1h-126ZM70 91h128v1h-128ZM238 91h127v1h-127ZM70 92h129v1h-129ZM217 92h15v1h-15ZM237 92h129v1h-129ZM69 93h131v1h-131ZM201 93h165v1h-165ZM69 94h298v1h-298ZM68 95h299v1h-299ZM68 96h300v1h-300ZM67 97h301v1h-301ZM67 98h301v1h-301ZM67 99h302v1h-302ZM66 100h303v1h-303ZM66 101h303v1h-303ZM66 102h303v1h-303ZM66 103h303v1h-303ZM66 104h303v1h-303ZM66 105h303v1h-303ZM66 106h303v1h-303ZM66 107h303v1h-303ZM66 108h303v1h-303ZM66 109h303v1h-303ZM66 110h303v1h-303ZM66 111h303v1h-303ZM66 112h303v1h-303ZM66 113h303v1h-303ZM66 114h303v1h-303ZM66 115h303v1h-303ZM66 116h302v1h-302ZM67 117h301v1h-301ZM67 118h300v1h-300ZM67 119h300v1h-300ZM68 120h298v1h-298ZM68 121h298v1h-298ZM69 122h296v1h-296ZM69 123h295v1h-295ZM70 124h293v1h-293ZM71 125h291v1h-291ZM71 126h290v1h-290ZM72 127h289v1h-289ZM74 128h286v1h-286ZM75 129h283v1h-283ZM77 130h279v1h-279ZM78 131h277v1h-277ZM77 132h276v1h-276ZM77 133h279v1h-279ZM76 134h282v1h-282ZM75 135h284v1h-284ZM72 136h288v1h-288ZM71 137h289v1h-289ZM71 138h289v1h-289ZM71 139h289v1h-289ZM71 140h289v1h-289ZM71 141h289v1h-289ZM71 142h289v1h-289ZM71 143h289v1h-289ZM72 144h288v1h-288ZM72 145h287v1h-287ZM72 146h287v1h-287ZM72 147h287v1h-287ZM71 148h288v1h-288ZM71 149h288v1h-288ZM70 150h289v1h-289ZM69 151h291v1h-291ZM68 152h293v1h-293ZM67 153h295v1h-295ZM65 154h299v1h-299ZM64 155h301v1h-301ZM62 156h305v1h-305ZM60 157h310v1h-310ZM57 158h316v1h-316ZM53 159h325v1h-325ZM48 160h337v1h-337ZM43 161h344v1h-344ZM42 162h347v1h-347ZM41 163h349v1h-349ZM40 164h350v1h-350ZM40 165h350v1h-350ZM40 166h350v1h-350ZM40 167h350v1h-350ZM40 168h350v1h-350ZM41 169h349v1h-349ZM41 170h348v1h-348ZM42 171h346v1h-346ZM43 172h344v1h-344ZM43 173h343v1h-343ZM44 174h342v1h-342ZM45 175h340v1h-340ZM46 176h339v1h-339ZM46 177h338v1h-338ZM47 178h337v1h-337ZM46 179h338v1h-338ZM46 180h339v1h-339ZM46 181h339v1h-339ZM45 182h341v1h-341ZM45 183h341v1h-341ZM45 184h341v1h-341ZM44 185h343v1h-343ZM44 186h343v1h-343ZM43 187h345v1h-345ZM43 188h345v1h-345ZM42 189h347v1h-347ZM42 190h349v1h-349ZM41 191h351v1h-351ZM40 192h354v1h-354ZM40 193h356v1h-356ZM39 194h358v1h-358ZM38 195h360v1h-360ZM38 196h361v1h-361ZM37 197h362v1h-362ZM36 198h363v1h-363ZM36 199h363v1h-363ZM35 200h365v1h-365ZM34 201h367v1h-367ZM34 202h368v1h-368ZM33 203h369v1h-369ZM32 204h371v1h-371ZM32 205h372v1h-372ZM31 206h374v1h-374ZM30 207h376v1h-376ZM29 208h378v1h-378ZM29 209h378v1h-378ZM29 210h378v1h-378ZM29 211h378v1h-378ZM29 212h378v1h-378ZM29 213h19v1h-19ZM61 213h319v1h-319ZM384 213h23v1h-23ZM29 214h15v1h-15ZM63 214h313v1h-313ZM391 214h16v1h-16ZM29 215h11v1h-11ZM63 215h310v1h-310ZM394 215h13v1h-13ZM29 216h8v1h-8ZM64 216h307v1h-307ZM65 217h304v1h-304ZM65 218h303v1h-303ZM64 219h304v1h-304ZM64 220h303v1h-303ZM64 221h303v1h-303ZM63 222h305v1h-305ZM63 223h305v1h-305ZM63 224h305v1h-305ZM63 225h306v1h-306ZM62 226h307v1h-307ZM62 227h307v1h-307ZM62 228h308v1h-308ZM62 229h308v1h-308ZM62 230h308v1h-308ZM61 231h310v1h-310ZM61 232h310v1h-310ZM60 233h311v1h-311ZM59 234h313v1h-313ZM58 235h315v1h-315ZM57 236h317v1h-317ZM57 237h318v1h-318ZM56 238h320v1h-320ZM56 239h320v1h-320ZM55 240h321v1h-321ZM55 241h322v1h-322ZM55 242h322v1h-322ZM55 243h322v1h-322ZM55 244h322v1h-322ZM55 245h322v1h-322ZM55 246h322v1h-322ZM55 247h322v1h-322ZM55 248h322v1h-322ZM55 249h322v1h-322ZM55 250h322v1h-322ZM55 251h322v1h-322ZM55 252h322v1h-322ZM55 253h322v1h-322ZM56 254h321v1h-321ZM56 255h321v1h-321ZM56 256h321v1h-321ZM57 257h319v1h-319ZM58 258h318v1h-318ZM58 259h318v1h-318ZM58 260h317v1h-317ZM58 261h317v1h-317ZM58 262h316v1h-316ZM58 263h316v1h-316ZM58 264h316v1h-316ZM58 265h316v1h-316ZM58 266h316v1h-316ZM58 267h316v1h-316ZM58 268h316v1h-316ZM58 269h315v1h-315ZM58 270h315v1h-315ZM59 271h314v1h-314ZM59 272h314v1h-314ZM59 273h314v1h-314ZM59 274h313v1h-313ZM59 275h313v1h-313ZM59 276h313v1h-313ZM60 277h311v1h-311ZM60 278h311v1h-311ZM60 279h311v1h-311ZM60 280h311v1h-311ZM61 281h309v1h-309ZM61 282h309v1h-309ZM61 283h309v1h-309ZM61 284h308v1h-308ZM62 285h307v1h-307ZM62 286h307v1h-307ZM62 287h306v1h-306ZM63 288h305v1h-305ZM63 289h304v1h-304ZM63 290h304v1h-304ZM64 291h302v1h-302ZM64 292h302v1h-302ZM65 293h300v1h-300ZM65 294h299v1h-299ZM66 295h298v1h-298ZM66 296h297v1h-297ZM67 297h296v1h-296ZM68 298h294v1h-294ZM68 299h293v1h-293ZM69 300h292v1h-292ZM69 301h291v1h-291ZM70 302h289v1h-289ZM71 303h287v1h-287ZM71 304h287v1h-287ZM72 305h285v1h-285ZM73 306h283v1h-283ZM74 307h281v1h-281ZM75 308h280v1h-280ZM76 309h278v1h-278ZM76 310h277v1h-277ZM77 311h275v1h-275ZM78 312h273v1h-273ZM79 313h271v1h-271ZM80 314h269v1h-269ZM81 315h267v1h-267ZM82 316h265v1h-265ZM83 317h263v1h-263ZM84 318h260v1h-260ZM85 319h258v1h-258ZM86 320h255v1h-255ZM88 321h251v1h-251ZM90 322h248v1h-248ZM91 323h246v1h-246ZM93 324h242v1h-242ZM96 325h237v1h-237ZM97 326h235v1h-235ZM99 327h231v1h-231ZM101 328h227v1h-227ZM104 329h221v1h-221ZM106 330h216v1h-216ZM110 331h209v1h-209ZM113 332h203v1h-203ZM119 333h193v1h-193ZM137 334h154v1h-154ZM294 334h9v1h-9ZM138 335h152v1h-152ZM140 336h150v1h-150ZM140 337h149v1h-149ZM140 338h149v1h-149ZM141 339h148v1h-148ZM141 340h147v1h-147ZM141 341h147v1h-147ZM141 342h147v1h-147ZM141 343h146v1h-146ZM141 344h146v1h-146ZM142 345h145v1h-145ZM142 346h144v1h-144ZM142 347h144v1h-144ZM142 348h143v1h-143ZM142 349h143v1h-143ZM143 350h142v1h-142ZM143 351h141v1h-141ZM144 352h140v1h-140ZM144 353h139v1h-139ZM145 354h138v1h-138ZM145 355h137v1h-137ZM146 356h135v1h-135ZM146 357h135v1h-135ZM147 358h133v1h-133ZM147 359h133v1h-133ZM148 360h131v1h-131ZM148 361h130v1h-130ZM149 362h129v1h-129ZM150 363h127v1h-127ZM150 364h126v1h-126ZM151 365h125v1h-125ZM152 366h123v1h-123ZM152 367h122v1h-122ZM153 368h120v1h-120ZM154 369h118v1h-118ZM155 370h116v1h-116ZM156 371h115v1h-115ZM157 372h113v1h-113ZM158 373h111v1h-111ZM158 374h110v1h-110ZM159 375h107v1h-107ZM160 376h105v1h-105ZM161 377h103v1h-103ZM162 378h101v1h-101ZM163 379h99v1h-99ZM164 380h96v1h-96ZM166 381h93v1h-93ZM167 382h90v1h-90ZM169 383h87v1h-87ZM170 384h84v1h-84ZM172 385h80v1h-80ZM174 386h76v1h-76ZM175 387h73v1h-73ZM177 388h69v1h-69ZM179 389h65v1h-65ZM181 390h61v1h-61ZM184 391h56v1h-56ZM187 392h50v1h-50ZM190 393h43v1h-43ZM193 394h37v1h-37ZM199 395h25v1h-25ZM209 396h7v1h-7Z",
    viewBox: [28, 31, 380, 367],
  },
  {
    id: 2,
    path: "M640 63h18v1h-18ZM635 64h28v1h-28ZM631 65h37v1h-37ZM627 66h45v1h-45ZM625 67h50v1h-50ZM623 68h54v1h-54ZM621 69h58v1h-58ZM619 70h62v1h-62ZM617 71h66v1h-66ZM615 72h71v1h-71ZM613 73h74v1h-74ZM612 74h76v1h-76ZM611 75h79v1h-79ZM609 76h82v1h-82ZM560 77h11v1h-11ZM608 77h85v1h-85ZM558 78h15v1h-15ZM606 78h88v1h-88ZM555 79h19v1h-19ZM605 79h91v1h-91ZM553 80h22v1h-22ZM604 80h93v1h-93ZM552 81h23v1h-23ZM603 81h96v1h-96ZM550 82h25v1h-25ZM602 82h98v1h-98ZM550 83h26v1h-26ZM601 83h100v1h-100ZM549 84h27v1h-27ZM599 84h103v1h-103ZM549 85h28v1h-28ZM598 85h105v1h-105ZM549 86h28v1h-28ZM597 86h107v1h-107ZM549 87h28v1h-28ZM596 87h109v1h-109ZM549 88h29v1h-29ZM595 88h111v1h-111ZM549 89h29v1h-29ZM594 89h113v1h-113ZM549 90h30v1h-30ZM593 90h114v1h-114ZM549 91h31v1h-31ZM592 91h116v1h-116ZM549 92h33v1h-33ZM590 92h119v1h-119ZM549 93h162v1h-162ZM550 94h161v1h-161ZM551 95h161v1h-161ZM554 96h159v1h-159ZM556 97h158v1h-158ZM557 98h158v1h-158ZM558 99h158v1h-158ZM558 100h158v1h-158ZM559 101h158v1h-158ZM559 102h158v1h-158ZM560 103h158v1h-158ZM560 104h158v1h-158ZM561 105h158v1h-158ZM561 106h159v1h-159ZM562 107h158v1h-158ZM562 108h22v1h-22ZM594 108h127v1h-127ZM555 109h28v1h-28ZM597 109h124v1h-124ZM546 110h47v1h-47ZM598 110h124v1h-124ZM541 111h182v1h-182ZM537 112h186v1h-186ZM534 113h190v1h-190ZM530 114h194v1h-194ZM526 115h199v1h-199ZM524 116h201v1h-201ZM521 117h205v1h-205ZM519 118h207v1h-207ZM517 119h210v1h-210ZM515 120h212v1h-212ZM514 121h214v1h-214ZM512 122h216v1h-216ZM511 123h217v1h-217ZM509 124h220v1h-220ZM507 125h222v1h-222ZM505 126h225v1h-225ZM504 127h226v1h-226ZM502 128h229v1h-229ZM500 129h231v1h-231ZM499 130h233v1h-233ZM497 131h235v1h-235ZM496 132h236v1h-236ZM495 133h238v1h-238ZM494 134h239v1h-239ZM492 135h242v1h-242ZM490 136h244v1h-244ZM489 137h245v1h-245ZM488 138h246v1h-246ZM487 139h248v1h-248ZM485 140h250v1h-250ZM484 141h251v1h-251ZM483 142h253v1h-253ZM482 143h254v1h-254ZM482 144h254v1h-254ZM480 145h256v1h-256ZM479 146h258v1h-258ZM478 147h259v1h-259ZM478 148h197v1h-197ZM679 148h58v1h-58ZM476 149h198v1h-198ZM691 149h46v1h-46ZM475 150h200v1h-200ZM697 150h41v1h-41ZM474 151h202v1h-202ZM701 151h37v1h-37ZM474 152h203v1h-203ZM704 152h34v1h-34ZM473 153h204v1h-204ZM707 153h31v1h-31ZM472 154h206v1h-206ZM709 154h30v1h-30ZM471 155h208v1h-208ZM711 155h28v1h-28ZM470 156h210v1h-210ZM713 156h26v1h-26ZM469 157h212v1h-212ZM715 157h24v1h-24ZM468 158h214v1h-214ZM716 158h23v1h-23ZM467 159h216v1h-216ZM718 159h21v1h-21ZM466 160h218v1h-218ZM719 160h20v1h-20ZM466 161h219v1h-219ZM721 161h18v1h-18ZM465 162h220v1h-220ZM722 162h17v1h-17ZM464 163h222v1h-222ZM724 163h15v1h-15ZM463 164h223v1h-223ZM725 164h14v1h-14ZM462 165h225v1h-225ZM727 165h12v1h-12ZM462 166h225v1h-225ZM728 166h11v1h-11ZM461 167h227v1h-227ZM730 167h8v1h-8ZM460 168h229v1h-229ZM731 168h6v1h-6ZM460 169h229v1h-229ZM459 170h231v1h-231ZM458 171h232v1h-232ZM458 172h233v1h-233ZM457 173h235v1h-235ZM456 174h236v1h-236ZM456 175h237v1h-237ZM455 176h238v1h-238ZM454 177h240v1h-240ZM454 178h241v1h-241ZM453 179h242v1h-242ZM453 180h243v1h-243ZM452 181h244v1h-244ZM452 182h245v1h-245ZM451 183h246v1h-246ZM451 184h246v1h-246ZM450 185h248v1h-248ZM450 186h248v1h-248ZM450 187h249v1h-249ZM449 188h250v1h-250ZM449 189h250v1h-250ZM448 190h252v1h-252ZM448 191h252v1h-252ZM447 192h253v1h-253ZM447 193h254v1h-254ZM446 194h255v1h-255ZM446 195h255v1h-255ZM446 196h255v1h-255ZM445 197h257v1h-257ZM445 198h257v1h-257ZM445 199h257v1h-257ZM444 200h258v1h-258ZM444 201h258v1h-258ZM444 202h259v1h-259ZM443 203h260v1h-260ZM443 204h260v1h-260ZM443 205h260v1h-260ZM442 206h261v1h-261ZM442 207h261v1h-261ZM442 208h261v1h-261ZM441 209h262v1h-262ZM441 210h263v1h-263ZM441 211h263v1h-263ZM441 212h263v1h-263ZM440 213h264v1h-264ZM440 214h264v1h-264ZM440 215h264v1h-264ZM440 216h264v1h-264ZM440 217h264v1h-264ZM440 218h264v1h-264ZM439 219h265v1h-265ZM439 220h265v1h-265ZM439 221h265v1h-265ZM439 222h265v1h-265ZM439 223h265v1h-265ZM439 224h265v1h-265ZM439 225h265v1h-265ZM439 226h265v1h-265ZM439 227h265v1h-265ZM439 228h265v1h-265ZM438 229h266v1h-266ZM438 230h266v1h-266ZM438 231h266v1h-266ZM438 232h266v1h-266ZM438 233h266v1h-266ZM438 234h266v1h-266ZM438 235h266v1h-266ZM438 236h266v1h-266ZM438 237h266v1h-266ZM438 238h266v1h-266ZM438 239h266v1h-266ZM438 240h266v1h-266ZM438 241h266v1h-266ZM438 242h266v1h-266ZM438 243h265v1h-265ZM438 244h265v1h-265ZM438 245h265v1h-265ZM438 246h265v1h-265ZM438 247h266v1h-266ZM438 248h271v1h-271ZM438 249h274v1h-274ZM438 250h278v1h-278ZM439 251h280v1h-280ZM439 252h282v1h-282ZM439 253h283v1h-283ZM439 254h284v1h-284ZM439 255h285v1h-285ZM439 256h286v1h-286ZM439 257h287v1h-287ZM440 258h287v1h-287ZM440 259h288v1h-288ZM440 260h289v1h-289ZM440 261h290v1h-290ZM440 262h290v1h-290ZM441 263h290v1h-290ZM441 264h291v1h-291ZM441 265h291v1h-291ZM441 266h292v1h-292ZM441 267h292v1h-292ZM442 268h292v1h-292ZM442 269h292v1h-292ZM442 270h293v1h-293ZM442 271h293v1h-293ZM443 272h293v1h-293ZM443 273h293v1h-293ZM443 274h293v1h-293ZM444 275h292v1h-292ZM444 276h293v1h-293ZM444 277h293v1h-293ZM445 278h292v1h-292ZM445 279h292v1h-292ZM446 280h291v1h-291ZM446 281h291v1h-291ZM446 282h291v1h-291ZM447 283h290v1h-290ZM447 284h290v1h-290ZM447 285h291v1h-291ZM448 286h290v1h-290ZM448 287h290v1h-290ZM449 288h289v1h-289ZM450 289h288v1h-288ZM450 290h287v1h-287ZM451 291h286v1h-286ZM452 292h285v1h-285ZM452 293h285v1h-285ZM453 294h284v1h-284ZM453 295h284v1h-284ZM454 296h283v1h-283ZM454 297h283v1h-283ZM455 298h282v1h-282ZM455 299h282v1h-282ZM456 300h281v1h-281ZM457 301h280v1h-280ZM457 302h279v1h-279ZM458 303h278v1h-278ZM459 304h277v1h-277ZM459 305h277v1h-277ZM460 306h275v1h-275ZM460 307h275v1h-275ZM461 308h273v1h-273ZM461 309h273v1h-273ZM461 310h273v1h-273ZM462 311h271v1h-271ZM462 312h271v1h-271ZM462 313h271v1h-271ZM463 314h269v1h-269ZM463 315h269v1h-269ZM463 316h268v1h-268ZM464 317h267v1h-267ZM464 318h266v1h-266ZM465 319h265v1h-265ZM465 320h264v1h-264ZM465 321h264v1h-264ZM466 322h262v1h-262ZM466 323h262v1h-262ZM467 324h260v1h-260ZM467 325h260v1h-260ZM468 326h258v1h-258ZM469 327h256v1h-256ZM469 328h255v1h-255ZM470 329h254v1h-254ZM470 330h253v1h-253ZM471 331h251v1h-251ZM471 332h251v1h-251ZM472 333h249v1h-249ZM473 334h248v1h-248ZM473 335h247v1h-247ZM474 336h245v1h-245ZM475 337h243v1h-243ZM476 338h241v1h-241ZM476 339h240v1h-240ZM477 340h238v1h-238ZM478 341h236v1h-236ZM479 342h234v1h-234ZM479 343h233v1h-233ZM480 344h230v1h-230ZM481 345h228v1h-228ZM482 346h226v1h-226ZM483 347h224v1h-224ZM484 348h222v1h-222ZM485 349h220v1h-220ZM485 350h219v1h-219ZM486 351h217v1h-217ZM488 352h213v1h-213ZM489 353h210v1h-210ZM490 354h207v1h-207ZM491 355h204v1h-204ZM492 356h202v1h-202ZM493 357h200v1h-200ZM494 358h197v1h-197ZM495 359h194v1h-194ZM496 360h192v1h-192ZM497 361h189v1h-189ZM498 362h185v1h-185ZM499 363h181v1h-181ZM501 364h177v1h-177ZM502 365h174v1h-174ZM503 366h171v1h-171ZM505 367h165v1h-165ZM506 368h158v1h-158ZM508 369h151v1h-151ZM510 370h143v1h-143ZM512 371h138v1h-138ZM513 372h137v1h-137ZM515 373h87v1h-87ZM605 373h46v1h-46ZM517 374h82v1h-82ZM606 374h45v1h-45ZM519 375h78v1h-78ZM606 375h45v1h-45ZM521 376h74v1h-74ZM607 376h44v1h-44ZM524 377h68v1h-68ZM606 377h45v1h-45ZM526 378h64v1h-64ZM606 378h44v1h-44ZM529 379h58v1h-58ZM606 379h44v1h-44ZM532 380h53v1h-53ZM605 380h45v1h-45ZM536 381h46v1h-46ZM604 381h46v1h-46ZM539 382h39v1h-39ZM603 382h47v1h-47ZM545 383h27v1h-27ZM602 383h47v1h-47ZM601 384h48v1h-48ZM600 385h49v1h-49ZM599 386h49v1h-49ZM595 387h53v1h-53ZM594 388h53v1h-53ZM593 389h54v1h-54ZM593 390h53v1h-53ZM592 391h53v1h-53ZM591 392h53v1h-53ZM591 393h52v1h-52ZM591 394h51v1h-51ZM591 395h50v1h-50ZM591 396h49v1h-49ZM591 397h48v1h-48ZM592 398h45v1h-45ZM592 399h43v1h-43ZM593 400h39v1h-39ZM595 401h33v1h-33ZM605 402h17v1h-17Z",
    viewBox: [437, 62, 303, 342],
  },
  {
    id: 3,
    path: "M941 36h36v1h-36ZM932 37h51v1h-51ZM927 38h62v1h-62ZM923 39h71v1h-71ZM918 40h78v1h-78ZM915 41h84v1h-84ZM912 42h90v1h-90ZM909 43h96v1h-96ZM906 44h101v1h-101ZM904 45h106v1h-106ZM900 46h113v1h-113ZM897 47h118v1h-118ZM895 48h123v1h-123ZM893 49h128v1h-128ZM892 50h131v1h-131ZM890 51h135v1h-135ZM888 52h138v1h-138ZM886 53h142v1h-142ZM884 54h146v1h-146ZM882 55h150v1h-150ZM880 56h154v1h-154ZM879 57h157v1h-157ZM878 58h159v1h-159ZM877 59h162v1h-162ZM875 60h166v1h-166ZM874 61h168v1h-168ZM872 62h172v1h-172ZM871 63h174v1h-174ZM869 64h177v1h-177ZM868 65h180v1h-180ZM866 66h183v1h-183ZM865 67h185v1h-185ZM864 68h188v1h-188ZM863 69h190v1h-190ZM862 70h192v1h-192ZM861 71h194v1h-194ZM860 72h197v1h-197ZM859 73h199v1h-199ZM858 74h201v1h-201ZM857 75h203v1h-203ZM856 76h205v1h-205ZM855 77h207v1h-207ZM854 78h209v1h-209ZM853 79h211v1h-211ZM852 80h213v1h-213ZM851 81h215v1h-215ZM850 82h217v1h-217ZM849 83h219v1h-219ZM848 84h221v1h-221ZM847 85h223v1h-223ZM847 86h224v1h-224ZM846 87h226v1h-226ZM845 88h228v1h-228ZM844 89h229v1h-229ZM843 90h231v1h-231ZM843 91h232v1h-232ZM842 92h234v1h-234ZM841 93h236v1h-236ZM840 94h238v1h-238ZM839 95h239v1h-239ZM838 96h241v1h-241ZM837 97h243v1h-243ZM836 98h245v1h-245ZM836 99h245v1h-245ZM835 100h247v1h-247ZM834 101h249v1h-249ZM833 102h250v1h-250ZM833 103h251v1h-251ZM832 104h253v1h-253ZM832 105h253v1h-253ZM831 106h255v1h-255ZM830 107h257v1h-257ZM830 108h257v1h-257ZM829 109h259v1h-259ZM828 110h261v1h-261ZM827 111h263v1h-263ZM827 112h263v1h-263ZM826 113h265v1h-265ZM825 114h266v1h-266ZM825 115h267v1h-267ZM824 116h268v1h-268ZM824 117h269v1h-269ZM823 118h270v1h-270ZM823 119h271v1h-271ZM822 120h272v1h-272ZM822 121h273v1h-273ZM821 122h274v1h-274ZM821 123h275v1h-275ZM820 124h277v1h-277ZM820 125h277v1h-277ZM819 126h279v1h-279ZM819 127h279v1h-279ZM818 128h281v1h-281ZM818 129h281v1h-281ZM818 130h282v1h-282ZM817 131h283v1h-283ZM817 132h283v1h-283ZM817 133h284v1h-284ZM816 134h285v1h-285ZM816 135h285v1h-285ZM815 136h287v1h-287ZM815 137h287v1h-287ZM815 138h287v1h-287ZM814 139h289v1h-289ZM814 140h289v1h-289ZM814 141h290v1h-290ZM813 142h291v1h-291ZM813 143h292v1h-292ZM812 144h293v1h-293ZM812 145h293v1h-293ZM812 146h294v1h-294ZM811 147h295v1h-295ZM811 148h295v1h-295ZM811 149h295v1h-295ZM810 150h296v1h-296ZM810 151h297v1h-297ZM810 152h297v1h-297ZM810 153h297v1h-297ZM809 154h298v1h-298ZM809 155h298v1h-298ZM809 156h299v1h-299ZM808 157h300v1h-300ZM808 158h300v1h-300ZM808 159h300v1h-300ZM808 160h300v1h-300ZM808 161h300v1h-300ZM807 162h302v1h-302ZM807 163h302v1h-302ZM807 164h302v1h-302ZM807 165h302v1h-302ZM807 166h302v1h-302ZM806 167h303v1h-303ZM806 168h304v1h-304ZM806 169h304v1h-304ZM806 170h304v1h-304ZM806 171h304v1h-304ZM806 172h304v1h-304ZM805 173h305v1h-305ZM805 174h305v1h-305ZM805 175h305v1h-305ZM805 176h306v1h-306ZM805 177h306v1h-306ZM805 178h306v1h-306ZM805 179h306v1h-306ZM805 180h306v1h-306ZM805 181h306v1h-306ZM805 182h306v1h-306ZM805 183h306v1h-306ZM805 184h306v1h-306ZM805 185h306v1h-306ZM805 186h306v1h-306ZM805 187h306v1h-306ZM805 188h306v1h-306ZM805 189h306v1h-306ZM805 190h306v1h-306ZM804 191h307v1h-307ZM804 192h307v1h-307ZM804 193h307v1h-307ZM804 194h307v1h-307ZM804 195h307v1h-307ZM804 196h307v1h-307ZM804 197h307v1h-307ZM804 198h307v1h-307ZM804 199h307v1h-307ZM804 200h307v1h-307ZM804 201h307v1h-307ZM804 202h307v1h-307ZM804 203h307v1h-307ZM804 204h307v1h-307ZM804 205h307v1h-307ZM805 206h306v1h-306ZM805 207h306v1h-306ZM805 208h306v1h-306ZM806 209h305v1h-305ZM806 210h305v1h-305ZM806 211h304v1h-304ZM806 212h304v1h-304ZM807 213h303v1h-303ZM807 214h303v1h-303ZM807 215h303v1h-303ZM807 216h303v1h-303ZM807 217h302v1h-302ZM808 218h301v1h-301ZM808 219h301v1h-301ZM808 220h301v1h-301ZM808 221h301v1h-301ZM809 222h300v1h-300ZM809 223h299v1h-299ZM809 224h299v1h-299ZM809 225h299v1h-299ZM809 226h299v1h-299ZM810 227h298v1h-298ZM810 228h297v1h-297ZM810 229h297v1h-297ZM810 230h297v1h-297ZM811 231h296v1h-296ZM811 232h296v1h-296ZM811 233h295v1h-295ZM812 234h294v1h-294ZM812 235h294v1h-294ZM812 236h294v1h-294ZM812 237h293v1h-293ZM813 238h292v1h-292ZM813 239h292v1h-292ZM814 240h290v1h-290ZM814 241h290v1h-290ZM814 242h290v1h-290ZM815 243h288v1h-288ZM815 244h288v1h-288ZM815 245h287v1h-287ZM816 246h286v1h-286ZM816 247h285v1h-285ZM817 248h284v1h-284ZM817 249h284v1h-284ZM818 250h282v1h-282ZM818 251h282v1h-282ZM819 252h280v1h-280ZM819 253h280v1h-280ZM819 254h279v1h-279ZM820 255h277v1h-277ZM820 256h277v1h-277ZM821 257h275v1h-275ZM822 258h274v1h-274ZM822 259h273v1h-273ZM823 260h272v1h-272ZM824 261h270v1h-270ZM824 262h270v1h-270ZM825 263h268v1h-268ZM825 264h267v1h-267ZM826 265h266v1h-266ZM826 266h265v1h-265ZM827 267h264v1h-264ZM828 268h262v1h-262ZM828 269h261v1h-261ZM829 270h260v1h-260ZM830 271h258v1h-258ZM831 272h256v1h-256ZM831 273h255v1h-255ZM832 274h254v1h-254ZM833 275h252v1h-252ZM834 276h250v1h-250ZM835 277h248v1h-248ZM836 278h246v1h-246ZM836 279h245v1h-245ZM837 280h244v1h-244ZM838 281h242v1h-242ZM839 282h240v1h-240ZM839 283h239v1h-239ZM841 284h236v1h-236ZM842 285h234v1h-234ZM843 286h232v1h-232ZM844 287h230v1h-230ZM845 288h228v1h-228ZM846 289h226v1h-226ZM847 290h224v1h-224ZM848 291h221v1h-221ZM849 292h219v1h-219ZM850 293h217v1h-217ZM851 294h215v1h-215ZM851 295h215v1h-215ZM850 296h217v1h-217ZM849 297h219v1h-219ZM848 298h221v1h-221ZM848 299h222v1h-222ZM847 300h224v1h-224ZM846 301h226v1h-226ZM846 302h226v1h-226ZM846 303h227v1h-227ZM845 304h228v1h-228ZM845 305h228v1h-228ZM845 306h228v1h-228ZM845 307h228v1h-228ZM845 308h228v1h-228ZM845 309h228v1h-228ZM845 310h228v1h-228ZM845 311h228v1h-228ZM845 312h228v1h-228ZM845 313h228v1h-228ZM845 314h228v1h-228ZM845 315h228v1h-228ZM846 316h227v1h-227ZM846 317h226v1h-226ZM846 318h226v1h-226ZM847 319h224v1h-224ZM848 320h223v1h-223ZM848 321h224v1h-224ZM847 322h225v1h-225ZM847 323h225v1h-225ZM846 324h227v1h-227ZM846 325h227v1h-227ZM845 326h228v1h-228ZM844 327h230v1h-230ZM844 328h230v1h-230ZM843 329h231v1h-231ZM843 330h232v1h-232ZM842 331h233v1h-233ZM842 332h234v1h-234ZM841 333h235v1h-235ZM840 334h237v1h-237ZM840 335h238v1h-238ZM839 336h239v1h-239ZM839 337h240v1h-240ZM838 338h241v1h-241ZM838 339h242v1h-242ZM837 340h244v1h-244ZM835 341h247v1h-247ZM834 342h249v1h-249ZM833 343h251v1h-251ZM833 344h252v1h-252ZM832 345h254v1h-254ZM831 346h256v1h-256ZM831 347h257v1h-257ZM830 348h258v1h-258ZM829 349h260v1h-260ZM828 350h261v1h-261ZM828 351h262v1h-262ZM827 352h263v1h-263ZM827 353h263v1h-263ZM827 354h263v1h-263ZM827 355h264v1h-264ZM827 356h264v1h-264ZM826 357h265v1h-265ZM826 358h265v1h-265ZM826 359h265v1h-265ZM826 360h265v1h-265ZM826 361h265v1h-265ZM826 362h265v1h-265ZM826 363h265v1h-265ZM826 364h265v1h-265ZM826 365h265v1h-265ZM826 366h265v1h-265ZM826 367h265v1h-265ZM826 368h265v1h-265ZM826 369h265v1h-265ZM827 370h264v1h-264ZM827 371h263v1h-263ZM827 372h263v1h-263ZM827 373h263v1h-263ZM828 374h261v1h-261ZM828 375h261v1h-261ZM829 376h259v1h-259ZM829 377h259v1h-259ZM830 378h257v1h-257ZM831 379h255v1h-255ZM832 380h252v1h-252ZM833 381h250v1h-250ZM834 382h247v1h-247ZM836 383h242v1h-242ZM839 384h237v1h-237ZM842 385h231v1h-231ZM846 386h223v1h-223ZM849 387h216v1h-216ZM853 388h207v1h-207ZM857 389h199v1h-199ZM862 390h189v1h-189ZM866 391h179v1h-179ZM872 392h168v1h-168ZM880 393h153v1h-153ZM887 394h138v1h-138ZM897 395h122v1h-122ZM908 396h99v1h-99ZM934 397h57v1h-57Z",
    viewBox: [803, 35, 309, 364],
  },
  {
    id: 4,
    path: "M1362 20h12v1h-12ZM1375 20h12v1h-12ZM1360 21h30v1h-30ZM1356 22h40v1h-40ZM1354 23h44v1h-44ZM1353 24h47v1h-47ZM1352 25h50v1h-50ZM1351 26h53v1h-53ZM1350 27h55v1h-55ZM1349 28h57v1h-57ZM1349 29h58v1h-58ZM1348 30h61v1h-61ZM1347 31h63v1h-63ZM1346 32h64v1h-64ZM1344 33h67v1h-67ZM1343 34h69v1h-69ZM1342 35h70v1h-70ZM1342 36h71v1h-71ZM1341 37h74v1h-74ZM1340 38h77v1h-77ZM1340 39h79v1h-79ZM1340 40h80v1h-80ZM1339 41h82v1h-82ZM1339 42h83v1h-83ZM1339 43h84v1h-84ZM1316 44h18v1h-18ZM1339 44h84v1h-84ZM1311 45h113v1h-113ZM1308 46h117v1h-117ZM1306 47h70v1h-70ZM1379 47h46v1h-46ZM1304 48h70v1h-70ZM1386 48h40v1h-40ZM1302 49h71v1h-71ZM1388 49h38v1h-38ZM1300 50h72v1h-72ZM1390 50h36v1h-36ZM1299 51h72v1h-72ZM1392 51h35v1h-35ZM1298 52h71v1h-71ZM1393 52h35v1h-35ZM1297 53h71v1h-71ZM1394 53h35v1h-35ZM1296 54h76v1h-76ZM1394 54h35v1h-35ZM1295 55h79v1h-79ZM1394 55h36v1h-36ZM1294 56h83v1h-83ZM1394 56h36v1h-36ZM1294 57h85v1h-85ZM1396 57h35v1h-35ZM1293 58h88v1h-88ZM1396 58h35v1h-35ZM1292 59h91v1h-91ZM1397 59h35v1h-35ZM1292 60h93v1h-93ZM1397 60h35v1h-35ZM1291 61h95v1h-95ZM1398 61h35v1h-35ZM1291 62h96v1h-96ZM1399 62h35v1h-35ZM1290 63h99v1h-99ZM1400 63h34v1h-34ZM1289 64h101v1h-101ZM1401 64h34v1h-34ZM1289 65h102v1h-102ZM1402 65h33v1h-33ZM1288 66h104v1h-104ZM1403 66h33v1h-33ZM1288 67h104v1h-104ZM1405 67h31v1h-31ZM1288 68h105v1h-105ZM1405 68h31v1h-31ZM1287 69h107v1h-107ZM1406 69h30v1h-30ZM1287 70h108v1h-108ZM1406 70h31v1h-31ZM1287 71h108v1h-108ZM1406 71h31v1h-31ZM1286 72h110v1h-110ZM1407 72h30v1h-30ZM1286 73h110v1h-110ZM1407 73h30v1h-30ZM1286 74h110v1h-110ZM1408 74h29v1h-29ZM1285 75h112v1h-112ZM1408 75h29v1h-29ZM1285 76h112v1h-112ZM1408 76h29v1h-29ZM1285 77h112v1h-112ZM1409 77h29v1h-29ZM1284 78h114v1h-114ZM1409 78h29v1h-29ZM1284 79h114v1h-114ZM1410 79h28v1h-28ZM1283 80h115v1h-115ZM1410 80h29v1h-29ZM1283 81h115v1h-115ZM1411 81h28v1h-28ZM1283 82h116v1h-116ZM1411 82h28v1h-28ZM1282 83h117v1h-117ZM1411 83h28v1h-28ZM1282 84h117v1h-117ZM1412 84h27v1h-27ZM1282 85h117v1h-117ZM1412 85h27v1h-27ZM1281 86h118v1h-118ZM1412 86h27v1h-27ZM1281 87h118v1h-118ZM1412 87h27v1h-27ZM1281 88h118v1h-118ZM1412 88h27v1h-27ZM1280 89h119v1h-119ZM1412 89h27v1h-27ZM1280 90h119v1h-119ZM1412 90h28v1h-28ZM1280 91h119v1h-119ZM1412 91h28v1h-28ZM1279 92h120v1h-120ZM1413 92h27v1h-27ZM1279 93h120v1h-120ZM1413 93h27v1h-27ZM1279 94h120v1h-120ZM1413 94h27v1h-27ZM1278 95h121v1h-121ZM1413 95h27v1h-27ZM1278 96h120v1h-120ZM1414 96h26v1h-26ZM1278 97h120v1h-120ZM1414 97h25v1h-25ZM1277 98h121v1h-121ZM1414 98h26v1h-26ZM1277 99h121v1h-121ZM1414 99h26v1h-26ZM1277 100h121v1h-121ZM1414 100h26v1h-26ZM1276 101h122v1h-122ZM1414 101h26v1h-26ZM1276 102h121v1h-121ZM1414 102h26v1h-26ZM1276 103h121v1h-121ZM1414 103h26v1h-26ZM1275 104h122v1h-122ZM1414 104h26v1h-26ZM1275 105h122v1h-122ZM1414 105h26v1h-26ZM1275 106h121v1h-121ZM1414 106h26v1h-26ZM1274 107h122v1h-122ZM1414 107h26v1h-26ZM1274 108h122v1h-122ZM1414 108h26v1h-26ZM1274 109h122v1h-122ZM1414 109h26v1h-26ZM1273 110h122v1h-122ZM1414 110h27v1h-27ZM1273 111h122v1h-122ZM1414 111h28v1h-28ZM1272 112h123v1h-123ZM1413 112h29v1h-29ZM1272 113h122v1h-122ZM1413 113h30v1h-30ZM1272 114h122v1h-122ZM1413 114h31v1h-31ZM1271 115h123v1h-123ZM1412 115h32v1h-32ZM1271 116h122v1h-122ZM1412 116h32v1h-32ZM1271 117h122v1h-122ZM1412 117h32v1h-32ZM1270 118h123v1h-123ZM1412 118h33v1h-33ZM1270 119h122v1h-122ZM1412 119h33v1h-33ZM1270 120h122v1h-122ZM1412 120h33v1h-33ZM1269 121h123v1h-123ZM1412 121h33v1h-33ZM1269 122h123v1h-123ZM1412 122h33v1h-33ZM1269 123h122v1h-122ZM1412 123h33v1h-33ZM1268 124h123v1h-123ZM1412 124h33v1h-33ZM1268 125h123v1h-123ZM1412 125h34v1h-34ZM1268 126h122v1h-122ZM1413 126h33v1h-33ZM1267 127h123v1h-123ZM1413 127h33v1h-33ZM1267 128h123v1h-123ZM1413 128h33v1h-33ZM1267 129h122v1h-122ZM1413 129h33v1h-33ZM1266 130h123v1h-123ZM1413 130h33v1h-33ZM1266 131h123v1h-123ZM1413 131h33v1h-33ZM1266 132h122v1h-122ZM1413 132h33v1h-33ZM1265 133h123v1h-123ZM1413 133h33v1h-33ZM1265 134h123v1h-123ZM1413 134h33v1h-33ZM1265 135h122v1h-122ZM1413 135h33v1h-33ZM1264 136h123v1h-123ZM1413 136h32v1h-32ZM1264 137h123v1h-123ZM1413 137h32v1h-32ZM1264 138h122v1h-122ZM1413 138h33v1h-33ZM1263 139h123v1h-123ZM1413 139h34v1h-34ZM1263 140h123v1h-123ZM1413 140h35v1h-35ZM1263 141h122v1h-122ZM1412 141h37v1h-37ZM1262 142h123v1h-123ZM1412 142h38v1h-38ZM1262 143h123v1h-123ZM1411 143h40v1h-40ZM1261 144h123v1h-123ZM1411 144h41v1h-41ZM1261 145h123v1h-123ZM1410 145h42v1h-42ZM1261 146h123v1h-123ZM1410 146h43v1h-43ZM1260 147h123v1h-123ZM1409 147h45v1h-45ZM1260 148h123v1h-123ZM1409 148h45v1h-45ZM1260 149h123v1h-123ZM1408 149h47v1h-47ZM1259 150h123v1h-123ZM1408 150h47v1h-47ZM1259 151h123v1h-123ZM1407 151h49v1h-49ZM1259 152h123v1h-123ZM1407 152h49v1h-49ZM1258 153h124v1h-124ZM1406 153h51v1h-51ZM1258 154h123v1h-123ZM1406 154h51v1h-51ZM1258 155h123v1h-123ZM1405 155h53v1h-53ZM1257 156h124v1h-124ZM1405 156h53v1h-53ZM1257 157h123v1h-123ZM1404 157h55v1h-55ZM1257 158h123v1h-123ZM1404 158h55v1h-55ZM1256 159h124v1h-124ZM1403 159h56v1h-56ZM1256 160h124v1h-124ZM1403 160h57v1h-57ZM1256 161h123v1h-123ZM1402 161h58v1h-58ZM1255 162h124v1h-124ZM1402 162h59v1h-59ZM1255 163h124v1h-124ZM1401 163h60v1h-60ZM1255 164h123v1h-123ZM1401 164h61v1h-61ZM1254 165h124v1h-124ZM1401 165h61v1h-61ZM1254 166h124v1h-124ZM1400 166h63v1h-63ZM1253 167h124v1h-124ZM1400 167h63v1h-63ZM1253 168h124v1h-124ZM1400 168h64v1h-64ZM1253 169h124v1h-124ZM1400 169h64v1h-64ZM1252 170h124v1h-124ZM1399 170h66v1h-66ZM1252 171h124v1h-124ZM1399 171h67v1h-67ZM1252 172h124v1h-124ZM1399 172h67v1h-67ZM1251 173h124v1h-124ZM1399 173h68v1h-68ZM1251 174h124v1h-124ZM1398 174h69v1h-69ZM1251 175h124v1h-124ZM1398 175h70v1h-70ZM1250 176h124v1h-124ZM1398 176h71v1h-71ZM1250 177h124v1h-124ZM1397 177h72v1h-72ZM1250 178h124v1h-124ZM1397 178h73v1h-73ZM1249 179h124v1h-124ZM1397 179h73v1h-73ZM1249 180h124v1h-124ZM1397 180h74v1h-74ZM1249 181h124v1h-124ZM1396 181h75v1h-75ZM1248 182h124v1h-124ZM1396 182h76v1h-76ZM1248 183h124v1h-124ZM1396 183h77v1h-77ZM1248 184h124v1h-124ZM1396 184h78v1h-78ZM1247 185h124v1h-124ZM1395 185h79v1h-79ZM1247 186h124v1h-124ZM1395 186h80v1h-80ZM1247 187h124v1h-124ZM1395 187h81v1h-81ZM1246 188h124v1h-124ZM1394 188h83v1h-83ZM1246 189h124v1h-124ZM1394 189h84v1h-84ZM1246 190h124v1h-124ZM1394 190h85v1h-85ZM1245 191h124v1h-124ZM1393 191h87v1h-87ZM1245 192h124v1h-124ZM1393 192h88v1h-88ZM1245 193h124v1h-124ZM1393 193h88v1h-88ZM1245 194h123v1h-123ZM1392 194h90v1h-90ZM1244 195h124v1h-124ZM1392 195h91v1h-91ZM1244 196h123v1h-123ZM1392 196h91v1h-91ZM1244 197h123v1h-123ZM1392 197h92v1h-92ZM1243 198h124v1h-124ZM1392 198h92v1h-92ZM1243 199h123v1h-123ZM1391 199h94v1h-94ZM1243 200h123v1h-123ZM1391 200h94v1h-94ZM1242 201h124v1h-124ZM1391 201h94v1h-94ZM1242 202h124v1h-124ZM1391 202h94v1h-94ZM1241 203h124v1h-124ZM1391 203h94v1h-94ZM1241 204h124v1h-124ZM1390 204h95v1h-95ZM1240 205h125v1h-125ZM1390 205h95v1h-95ZM1240 206h124v1h-124ZM1390 206h95v1h-95ZM1240 207h124v1h-124ZM1390 207h95v1h-95ZM1239 208h125v1h-125ZM1389 208h95v1h-95ZM1239 209h124v1h-124ZM1389 209h95v1h-95ZM1238 210h125v1h-125ZM1389 210h94v1h-94ZM1238 211h125v1h-125ZM1389 211h93v1h-93ZM1238 212h124v1h-124ZM1389 212h92v1h-92ZM1237 213h125v1h-125ZM1388 213h93v1h-93ZM1237 214h125v1h-125ZM1388 214h91v1h-91ZM1237 215h124v1h-124ZM1388 215h90v1h-90ZM1237 216h124v1h-124ZM1388 216h90v1h-90ZM1236 217h125v1h-125ZM1388 217h90v1h-90ZM1236 218h124v1h-124ZM1388 218h89v1h-89ZM1235 219h125v1h-125ZM1388 219h89v1h-89ZM1235 220h125v1h-125ZM1388 220h89v1h-89ZM1235 221h124v1h-124ZM1388 221h88v1h-88ZM1234 222h125v1h-125ZM1388 222h88v1h-88ZM1234 223h125v1h-125ZM1388 223h87v1h-87ZM1233 224h125v1h-125ZM1388 224h86v1h-86ZM1233 225h125v1h-125ZM1388 225h84v1h-84ZM1233 226h125v1h-125ZM1388 226h82v1h-82ZM1232 227h125v1h-125ZM1389 227h79v1h-79ZM1232 228h125v1h-125ZM1389 228h77v1h-77ZM1232 229h125v1h-125ZM1390 229h75v1h-75ZM1231 230h125v1h-125ZM1391 230h71v1h-71ZM1231 231h125v1h-125ZM1392 231h67v1h-67ZM1231 232h125v1h-125ZM1393 232h66v1h-66ZM1231 233h124v1h-124ZM1394 233h65v1h-65ZM1230 234h125v1h-125ZM1395 234h63v1h-63ZM1230 235h125v1h-125ZM1396 235h62v1h-62ZM1229 236h125v1h-125ZM1398 236h59v1h-59ZM1229 237h125v1h-125ZM1401 237h55v1h-55ZM1229 238h125v1h-125ZM1402 238h51v1h-51ZM1228 239h125v1h-125ZM1405 239h7v1h-7ZM1413 239h25v1h-25ZM1228 240h125v1h-125ZM1228 241h125v1h-125ZM1227 242h125v1h-125ZM1227 243h125v1h-125ZM1227 244h125v1h-125ZM1226 245h125v1h-125ZM1226 246h125v1h-125ZM1226 247h125v1h-125ZM1225 248h125v1h-125ZM1225 249h125v1h-125ZM1225 250h125v1h-125ZM1224 251h125v1h-125ZM1224 252h125v1h-125ZM1224 253h125v1h-125ZM1223 254h126v1h-126ZM1223 255h125v1h-125ZM1222 256h126v1h-126ZM1222 257h126v1h-126ZM1222 258h125v1h-125ZM1221 259h126v1h-126ZM1221 260h126v1h-126ZM1221 261h125v1h-125ZM1221 262h125v1h-125ZM1220 263h126v1h-126ZM1220 264h126v1h-126ZM1220 265h125v1h-125ZM1219 266h126v1h-126ZM1219 267h126v1h-126ZM1218 268h126v1h-126ZM1218 269h126v1h-126ZM1218 270h126v1h-126ZM1217 271h126v1h-126ZM1217 272h126v1h-126ZM1217 273h125v1h-125ZM1216 274h126v1h-126ZM1216 275h126v1h-126ZM1216 276h125v1h-125ZM1215 277h126v1h-126ZM1215 278h126v1h-126ZM1215 279h125v1h-125ZM1214 280h126v1h-126ZM1214 281h126v1h-126ZM1214 282h126v1h-126ZM1213 283h126v1h-126ZM1213 284h126v1h-126ZM1213 285h126v1h-126ZM1212 286h126v1h-126ZM1212 287h126v1h-126ZM1211 288h127v1h-127ZM1211 289h126v1h-126ZM1211 290h126v1h-126ZM1210 291h126v1h-126ZM1210 292h126v1h-126ZM1210 293h126v1h-126ZM1209 294h126v1h-126ZM1209 295h126v1h-126ZM1209 296h126v1h-126ZM1208 297h126v1h-126ZM1208 298h126v1h-126ZM1208 299h126v1h-126ZM1207 300h126v1h-126ZM1207 301h126v1h-126ZM1206 302h127v1h-127ZM1206 303h126v1h-126ZM1206 304h126v1h-126ZM1205 305h127v1h-127ZM1205 306h126v1h-126ZM1205 307h126v1h-126ZM1205 308h126v1h-126ZM1204 309h126v1h-126ZM1204 310h126v1h-126ZM1204 311h126v1h-126ZM1203 312h127v1h-127ZM1203 313h126v1h-126ZM1203 314h126v1h-126ZM1202 315h127v1h-127ZM1202 316h126v1h-126ZM1201 317h127v1h-127ZM1201 318h127v1h-127ZM1200 319h128v1h-128ZM1200 320h127v1h-127ZM1200 321h127v1h-127ZM1199 322h128v1h-128ZM1199 323h127v1h-127ZM1199 324h127v1h-127ZM1198 325h128v1h-128ZM1198 326h127v1h-127ZM1198 327h127v1h-127ZM1197 328h128v1h-128ZM1197 329h127v1h-127ZM1197 330h127v1h-127ZM1196 331h128v1h-128ZM1196 332h127v1h-127ZM1196 333h127v1h-127ZM1195 334h128v1h-128ZM1195 335h127v1h-127ZM1194 336h128v1h-128ZM1194 337h128v1h-128ZM1194 338h127v1h-127ZM1193 339h128v1h-128ZM1193 340h128v1h-128ZM1193 341h127v1h-127ZM1192 342h128v1h-128ZM1192 343h127v1h-127ZM1192 344h127v1h-127ZM1191 345h128v1h-128ZM1191 346h127v1h-127ZM1191 347h127v1h-127ZM1191 348h127v1h-127ZM1191 349h126v1h-126ZM1191 350h126v1h-126ZM1190 351h127v1h-127ZM1190 352h127v1h-127ZM1190 353h126v1h-126ZM1190 354h126v1h-126ZM1190 355h126v1h-126ZM1190 356h125v1h-125ZM1190 357h125v1h-125ZM1190 358h125v1h-125ZM1190 359h124v1h-124ZM1190 360h124v1h-124ZM1190 361h124v1h-124ZM1190 362h124v1h-124ZM1190 363h123v1h-123ZM1190 364h123v1h-123ZM1190 365h123v1h-123ZM1191 366h121v1h-121ZM1191 367h121v1h-121ZM1191 368h121v1h-121ZM1191 369h120v1h-120ZM1192 370h119v1h-119ZM1192 371h119v1h-119ZM1193 372h117v1h-117ZM1193 373h117v1h-117ZM1194 374h115v1h-115ZM1195 375h114v1h-114ZM1196 376h113v1h-113ZM1197 377h111v1h-111ZM1198 378h110v1h-110ZM1199 379h109v1h-109ZM1201 380h106v1h-106ZM1202 381h105v1h-105ZM1204 382h103v1h-103ZM1206 383h100v1h-100ZM1208 384h98v1h-98ZM1211 385h94v1h-94ZM1214 386h91v1h-91ZM1218 387h86v1h-86ZM1221 388h83v1h-83ZM1224 389h79v1h-79ZM1228 390h75v1h-75ZM1231 391h71v1h-71ZM1235 392h66v1h-66ZM1238 393h63v1h-63ZM1242 394h58v1h-58ZM1245 395h54v1h-54ZM1249 396h49v1h-49ZM1252 397h45v1h-45ZM1255 398h41v1h-41ZM1258 399h36v1h-36ZM1262 400h29v1h-29ZM1268 401h18v1h-18Z",
    viewBox: [1189, 19, 297, 384],
  },
  {
    id: 5,
    path: "M1695 33h10v1h-10ZM1693 34h13v1h-13ZM1692 35h15v1h-15ZM1691 36h17v1h-17ZM1690 37h19v1h-19ZM1689 38h21v1h-21ZM1688 39h24v1h-24ZM1687 40h26v1h-26ZM1686 41h28v1h-28ZM1685 42h29v1h-29ZM1684 43h31v1h-31ZM1682 44h34v1h-34ZM1681 45h37v1h-37ZM1680 46h39v1h-39ZM1679 47h41v1h-41ZM1678 48h44v1h-44ZM1677 49h46v1h-46ZM1676 50h47v1h-47ZM1675 51h49v1h-49ZM1674 52h50v1h-50ZM1674 53h50v1h-50ZM1674 54h50v1h-50ZM1674 55h50v1h-50ZM1674 56h50v1h-50ZM1674 57h50v1h-50ZM1674 58h50v1h-50ZM1674 59h50v1h-50ZM1674 60h50v1h-50ZM1674 61h50v1h-50ZM1674 62h50v1h-50ZM1662 63h8v1h-8ZM1674 63h50v1h-50ZM1729 63h9v1h-9ZM1660 64h13v1h-13ZM1674 64h50v1h-50ZM1727 64h14v1h-14ZM1659 65h65v1h-65ZM1725 65h17v1h-17ZM1657 66h86v1h-86ZM1656 67h88v1h-88ZM1655 68h89v1h-89ZM1654 69h91v1h-91ZM1653 70h93v1h-93ZM1652 71h94v1h-94ZM1651 72h96v1h-96ZM1650 73h97v1h-97ZM1650 74h98v1h-98ZM1650 75h98v1h-98ZM1650 76h98v1h-98ZM1650 77h98v1h-98ZM1650 78h98v1h-98ZM1650 79h98v1h-98ZM1650 80h98v1h-98ZM1650 81h98v1h-98ZM1650 82h98v1h-98ZM1650 83h98v1h-98ZM1650 84h98v1h-98ZM1650 85h97v1h-97ZM1650 86h97v1h-97ZM1650 87h97v1h-97ZM1650 88h97v1h-97ZM1651 89h95v1h-95ZM1652 90h94v1h-94ZM1654 91h91v1h-91ZM1655 92h88v1h-88ZM1657 93h85v1h-85ZM1658 94h82v1h-82ZM1660 95h79v1h-79ZM1661 96h76v1h-76ZM1598 97h14v1h-14ZM1640 97h7v1h-7ZM1663 97h73v1h-73ZM1788 97h13v1h-13ZM1595 98h19v1h-19ZM1638 98h11v1h-11ZM1665 98h69v1h-69ZM1753 98h6v1h-6ZM1785 98h18v1h-18ZM1593 99h22v1h-22ZM1637 99h14v1h-14ZM1667 99h65v1h-65ZM1751 99h10v1h-10ZM1784 99h21v1h-21ZM1591 100h25v1h-25ZM1636 100h17v1h-17ZM1668 100h63v1h-63ZM1749 100h13v1h-13ZM1783 100h24v1h-24ZM1590 101h26v1h-26ZM1635 101h19v1h-19ZM1670 101h60v1h-60ZM1747 101h15v1h-15ZM1782 101h26v1h-26ZM1588 102h29v1h-29ZM1635 102h21v1h-21ZM1671 102h57v1h-57ZM1745 102h18v1h-18ZM1781 102h28v1h-28ZM1588 103h29v1h-29ZM1635 103h23v1h-23ZM1672 103h55v1h-55ZM1743 103h20v1h-20ZM1781 103h29v1h-29ZM1587 104h31v1h-31ZM1634 104h25v1h-25ZM1674 104h52v1h-52ZM1741 104h22v1h-22ZM1780 104h30v1h-30ZM1587 105h31v1h-31ZM1634 105h27v1h-27ZM1675 105h50v1h-50ZM1739 105h25v1h-25ZM1780 105h31v1h-31ZM1586 106h32v1h-32ZM1634 106h29v1h-29ZM1676 106h47v1h-47ZM1738 106h26v1h-26ZM1780 106h31v1h-31ZM1586 107h32v1h-32ZM1634 107h30v1h-30ZM1677 107h45v1h-45ZM1736 107h28v1h-28ZM1780 107h31v1h-31ZM1586 108h32v1h-32ZM1634 108h32v1h-32ZM1678 108h43v1h-43ZM1734 108h30v1h-30ZM1780 108h31v1h-31ZM1586 109h32v1h-32ZM1634 109h34v1h-34ZM1679 109h41v1h-41ZM1732 109h32v1h-32ZM1780 109h31v1h-31ZM1562 110h14v1h-14ZM1586 110h32v1h-32ZM1634 110h35v1h-35ZM1680 110h38v1h-38ZM1730 110h34v1h-34ZM1780 110h31v1h-31ZM1822 110h11v1h-11ZM1559 111h19v1h-19ZM1586 111h32v1h-32ZM1633 111h38v1h-38ZM1681 111h37v1h-37ZM1728 111h36v1h-36ZM1780 111h31v1h-31ZM1820 111h17v1h-17ZM1556 112h24v1h-24ZM1586 112h32v1h-32ZM1633 112h39v1h-39ZM1681 112h36v1h-36ZM1727 112h37v1h-37ZM1780 112h32v1h-32ZM1819 112h21v1h-21ZM1553 113h28v1h-28ZM1586 113h32v1h-32ZM1633 113h41v1h-41ZM1682 113h34v1h-34ZM1725 113h39v1h-39ZM1780 113h32v1h-32ZM1818 113h25v1h-25ZM1550 114h32v1h-32ZM1586 114h32v1h-32ZM1633 114h43v1h-43ZM1682 114h34v1h-34ZM1724 114h40v1h-40ZM1780 114h32v1h-32ZM1817 114h29v1h-29ZM1547 115h36v1h-36ZM1586 115h33v1h-33ZM1633 115h44v1h-44ZM1682 115h33v1h-33ZM1723 115h41v1h-41ZM1780 115h32v1h-32ZM1816 115h33v1h-33ZM1545 116h40v1h-40ZM1586 116h33v1h-33ZM1633 116h46v1h-46ZM1683 116h32v1h-32ZM1721 116h43v1h-43ZM1780 116h32v1h-32ZM1815 116h36v1h-36ZM1543 117h76v1h-76ZM1633 117h48v1h-48ZM1683 117h31v1h-31ZM1719 117h45v1h-45ZM1779 117h32v1h-32ZM1814 117h39v1h-39ZM1541 118h78v1h-78ZM1633 118h49v1h-49ZM1683 118h31v1h-31ZM1718 118h47v1h-47ZM1779 118h32v1h-32ZM1814 118h40v1h-40ZM1541 119h78v1h-78ZM1633 119h81v1h-81ZM1716 119h49v1h-49ZM1779 119h32v1h-32ZM1813 119h42v1h-42ZM1540 120h79v1h-79ZM1633 120h81v1h-81ZM1715 120h50v1h-50ZM1779 120h32v1h-32ZM1812 120h44v1h-44ZM1540 121h79v1h-79ZM1633 121h132v1h-132ZM1779 121h77v1h-77ZM1539 122h80v1h-80ZM1633 122h132v1h-132ZM1779 122h77v1h-77ZM1539 123h80v1h-80ZM1633 123h132v1h-132ZM1779 123h77v1h-77ZM1539 124h80v1h-80ZM1633 124h132v1h-132ZM1779 124h77v1h-77ZM1539 125h80v1h-80ZM1633 125h132v1h-132ZM1779 125h77v1h-77ZM1539 126h80v1h-80ZM1633 126h132v1h-132ZM1779 126h77v1h-77ZM1539 127h80v1h-80ZM1632 127h133v1h-133ZM1779 127h77v1h-77ZM1539 128h80v1h-80ZM1632 128h133v1h-133ZM1779 128h77v1h-77ZM1539 129h80v1h-80ZM1632 129h133v1h-133ZM1779 129h77v1h-77ZM1540 130h79v1h-79ZM1632 130h133v1h-133ZM1779 130h77v1h-77ZM1540 131h79v1h-79ZM1632 131h133v1h-133ZM1779 131h77v1h-77ZM1540 132h79v1h-79ZM1632 132h133v1h-133ZM1778 132h78v1h-78ZM1540 133h80v1h-80ZM1632 133h133v1h-133ZM1778 133h78v1h-78ZM1540 134h80v1h-80ZM1632 134h133v1h-133ZM1778 134h78v1h-78ZM1540 135h80v1h-80ZM1632 135h25v1h-25ZM1658 135h107v1h-107ZM1778 135h78v1h-78ZM1540 136h80v1h-80ZM1632 136h25v1h-25ZM1659 136h82v1h-82ZM1742 136h23v1h-23ZM1778 136h77v1h-77ZM1540 137h80v1h-80ZM1632 137h25v1h-25ZM1661 137h79v1h-79ZM1742 137h23v1h-23ZM1778 137h77v1h-77ZM1541 138h79v1h-79ZM1632 138h24v1h-24ZM1662 138h77v1h-77ZM1742 138h23v1h-23ZM1778 138h77v1h-77ZM1541 139h79v1h-79ZM1632 139h24v1h-24ZM1663 139h74v1h-74ZM1742 139h23v1h-23ZM1777 139h78v1h-78ZM1541 140h80v1h-80ZM1632 140h24v1h-24ZM1664 140h72v1h-72ZM1742 140h23v1h-23ZM1777 140h78v1h-78ZM1541 141h80v1h-80ZM1632 141h24v1h-24ZM1665 141h70v1h-70ZM1742 141h23v1h-23ZM1777 141h78v1h-78ZM1542 142h80v1h-80ZM1632 142h25v1h-25ZM1666 142h67v1h-67ZM1742 142h23v1h-23ZM1776 142h79v1h-79ZM1542 143h81v1h-81ZM1632 143h25v1h-25ZM1667 143h65v1h-65ZM1742 143h23v1h-23ZM1776 143h78v1h-78ZM1542 144h82v1h-82ZM1632 144h25v1h-25ZM1668 144h63v1h-63ZM1742 144h23v1h-23ZM1775 144h79v1h-79ZM1542 145h83v1h-83ZM1632 145h25v1h-25ZM1670 145h60v1h-60ZM1742 145h24v1h-24ZM1774 145h80v1h-80ZM1542 146h85v1h-85ZM1632 146h25v1h-25ZM1670 146h59v1h-59ZM1742 146h24v1h-24ZM1773 146h81v1h-81ZM1543 147h85v1h-85ZM1632 147h26v1h-26ZM1670 147h58v1h-58ZM1741 147h25v1h-25ZM1771 147h83v1h-83ZM1543 148h87v1h-87ZM1631 148h29v1h-29ZM1669 148h59v1h-59ZM1740 148h26v1h-26ZM1769 148h85v1h-85ZM1543 149h119v1h-119ZM1669 149h60v1h-60ZM1738 149h28v1h-28ZM1767 149h86v1h-86ZM1544 150h120v1h-120ZM1669 150h60v1h-60ZM1736 150h117v1h-117ZM1544 151h121v1h-121ZM1669 151h60v1h-60ZM1734 151h119v1h-119ZM1544 152h123v1h-123ZM1669 152h61v1h-61ZM1732 152h121v1h-121ZM1544 153h309v1h-309ZM1545 154h307v1h-307ZM1545 155h307v1h-307ZM1545 156h307v1h-307ZM1546 157h305v1h-305ZM1547 158h302v1h-302ZM1550 159h297v1h-297ZM1554 160h291v1h-291ZM1553 161h293v1h-293ZM1552 162h295v1h-295ZM1551 163h297v1h-297ZM1550 164h299v1h-299ZM1549 165h301v1h-301ZM1548 166h151v1h-151ZM1700 166h151v1h-151ZM1547 167h151v1h-151ZM1701 167h151v1h-151ZM1547 168h151v1h-151ZM1701 168h151v1h-151ZM1547 169h150v1h-150ZM1702 169h150v1h-150ZM1547 170h150v1h-150ZM1702 170h150v1h-150ZM1547 171h149v1h-149ZM1702 171h150v1h-150ZM1547 172h149v1h-149ZM1703 172h149v1h-149ZM1547 173h149v1h-149ZM1703 173h149v1h-149ZM1547 174h149v1h-149ZM1703 174h149v1h-149ZM1547 175h148v1h-148ZM1703 175h149v1h-149ZM1547 176h148v1h-148ZM1703 176h149v1h-149ZM1547 177h54v1h-54ZM1606 177h89v1h-89ZM1703 177h148v1h-148ZM1547 178h51v1h-51ZM1609 178h86v1h-86ZM1703 178h88v1h-88ZM1799 178h52v1h-52ZM1547 179h48v1h-48ZM1611 179h84v1h-84ZM1703 179h85v1h-85ZM1802 179h49v1h-49ZM1548 180h45v1h-45ZM1610 180h86v1h-86ZM1703 180h87v1h-87ZM1804 180h47v1h-47ZM1548 181h42v1h-42ZM1608 181h88v1h-88ZM1702 181h90v1h-90ZM1807 181h43v1h-43ZM1549 182h40v1h-40ZM1606 182h90v1h-90ZM1702 182h91v1h-91ZM1809 182h40v1h-40ZM1550 183h37v1h-37ZM1604 183h93v1h-93ZM1701 183h94v1h-94ZM1811 183h38v1h-38ZM1550 184h35v1h-35ZM1603 184h94v1h-94ZM1701 184h96v1h-96ZM1813 184h35v1h-35ZM1551 185h33v1h-33ZM1601 185h97v1h-97ZM1700 185h98v1h-98ZM1815 185h32v1h-32ZM1552 186h30v1h-30ZM1599 186h100v1h-100ZM1700 186h100v1h-100ZM1817 186h29v1h-29ZM1553 187h27v1h-27ZM1597 187h205v1h-205ZM1818 187h27v1h-27ZM1554 188h24v1h-24ZM1595 188h65v1h-65ZM1662 188h74v1h-74ZM1739 188h65v1h-65ZM1820 188h24v1h-24ZM1555 189h21v1h-21ZM1593 189h68v1h-68ZM1665 189h69v1h-69ZM1738 189h68v1h-68ZM1822 189h22v1h-22ZM1556 190h18v1h-18ZM1591 190h71v1h-71ZM1667 190h65v1h-65ZM1737 190h71v1h-71ZM1824 190h19v1h-19ZM1557 191h15v1h-15ZM1589 191h75v1h-75ZM1668 191h62v1h-62ZM1735 191h74v1h-74ZM1826 191h16v1h-16ZM1558 192h13v1h-13ZM1587 192h79v1h-79ZM1670 192h59v1h-59ZM1733 192h78v1h-78ZM1828 192h12v1h-12ZM1560 193h8v1h-8ZM1585 193h82v1h-82ZM1672 193h55v1h-55ZM1732 193h80v1h-80ZM1831 193h7v1h-7ZM1584 194h86v1h-86ZM1673 194h53v1h-53ZM1730 194h84v1h-84ZM1582 195h90v1h-90ZM1675 195h50v1h-50ZM1728 195h88v1h-88ZM1581 196h94v1h-94ZM1676 196h47v1h-47ZM1726 196h92v1h-92ZM1579 197h240v1h-240ZM1577 198h244v1h-244ZM1575 199h248v1h-248ZM1574 200h251v1h-251ZM1573 201h253v1h-253ZM1572 202h254v1h-254ZM1572 203h255v1h-255ZM1572 204h255v1h-255ZM1572 205h52v1h-52ZM1628 205h144v1h-144ZM1775 205h52v1h-52ZM1572 206h50v1h-50ZM1630 206h140v1h-140ZM1777 206h50v1h-50ZM1572 207h48v1h-48ZM1631 207h137v1h-137ZM1779 207h48v1h-48ZM1572 208h46v1h-46ZM1633 208h134v1h-134ZM1781 208h46v1h-46ZM1572 209h45v1h-45ZM1633 209h134v1h-134ZM1783 209h44v1h-44ZM1572 210h47v1h-47ZM1632 210h137v1h-137ZM1782 210h45v1h-45ZM1572 211h49v1h-49ZM1630 211h141v1h-141ZM1780 211h47v1h-47ZM1573 212h50v1h-50ZM1629 212h143v1h-143ZM1778 212h49v1h-49ZM1573 213h52v1h-52ZM1627 213h147v1h-147ZM1776 213h50v1h-50ZM1573 214h253v1h-253ZM1574 215h252v1h-252ZM1574 216h252v1h-252ZM1575 217h250v1h-250ZM1576 218h248v1h-248ZM1578 219h244v1h-244ZM1580 220h240v1h-240ZM1582 221h236v1h-236ZM1584 222h233v1h-233ZM1586 223h229v1h-229ZM1588 224h87v1h-87ZM1677 224h136v1h-136ZM1555 225h12v1h-12ZM1590 225h83v1h-83ZM1676 225h48v1h-48ZM1725 225h87v1h-87ZM1833 225h8v1h-8ZM1553 226h16v1h-16ZM1592 226h79v1h-79ZM1675 226h50v1h-50ZM1728 226h82v1h-82ZM1830 226h14v1h-14ZM1552 227h20v1h-20ZM1594 227h75v1h-75ZM1673 227h54v1h-54ZM1730 227h78v1h-78ZM1828 227h18v1h-18ZM1551 228h23v1h-23ZM1596 228h72v1h-72ZM1672 228h56v1h-56ZM1732 228h75v1h-75ZM1826 228h21v1h-21ZM1550 229h26v1h-26ZM1597 229h69v1h-69ZM1670 229h60v1h-60ZM1734 229h71v1h-71ZM1825 229h23v1h-23ZM1550 230h28v1h-28ZM1599 230h66v1h-66ZM1669 230h63v1h-63ZM1735 230h68v1h-68ZM1823 230h26v1h-26ZM1549 231h31v1h-31ZM1601 231h63v1h-63ZM1666 231h68v1h-68ZM1736 231h65v1h-65ZM1821 231h29v1h-29ZM1548 232h34v1h-34ZM1603 232h197v1h-197ZM1819 232h31v1h-31ZM1548 233h37v1h-37ZM1605 233h193v1h-193ZM1817 233h34v1h-34ZM1547 234h40v1h-40ZM1606 234h93v1h-93ZM1700 234h96v1h-96ZM1815 234h37v1h-37ZM1546 235h43v1h-43ZM1608 235h90v1h-90ZM1700 235h95v1h-95ZM1813 235h39v1h-39ZM1546 236h45v1h-45ZM1610 236h88v1h-88ZM1701 236h92v1h-92ZM1810 236h42v1h-42ZM1545 237h48v1h-48ZM1608 237h89v1h-89ZM1701 237h90v1h-90ZM1808 237h45v1h-45ZM1545 238h50v1h-50ZM1605 238h92v1h-92ZM1702 238h89v1h-89ZM1805 238h48v1h-48ZM1544 239h153v1h-153ZM1702 239h93v1h-93ZM1801 239h52v1h-52ZM1544 240h152v1h-152ZM1703 240h150v1h-150ZM1544 241h152v1h-152ZM1703 241h150v1h-150ZM1544 242h152v1h-152ZM1703 242h150v1h-150ZM1544 243h152v1h-152ZM1703 243h150v1h-150ZM1544 244h151v1h-151ZM1703 244h150v1h-150ZM1544 245h151v1h-151ZM1703 245h150v1h-150ZM1545 246h150v1h-150ZM1703 246h150v1h-150ZM1545 247h150v1h-150ZM1703 247h150v1h-150ZM1545 248h150v1h-150ZM1703 248h149v1h-149ZM1545 249h151v1h-151ZM1703 249h149v1h-149ZM1545 250h151v1h-151ZM1702 250h150v1h-150ZM1545 251h152v1h-152ZM1702 251h150v1h-150ZM1546 252h151v1h-151ZM1701 252h150v1h-150ZM1547 253h152v1h-152ZM1700 253h151v1h-151ZM1548 254h302v1h-302ZM1549 255h300v1h-300ZM1550 256h298v1h-298ZM1550 257h297v1h-297ZM1547 258h303v1h-303ZM1543 259h309v1h-309ZM1541 260h314v1h-314ZM1541 261h315v1h-315ZM1540 262h317v1h-317ZM1540 263h317v1h-317ZM1539 264h319v1h-319ZM1539 265h319v1h-319ZM1538 266h127v1h-127ZM1666 266h66v1h-66ZM1734 266h125v1h-125ZM1538 267h89v1h-89ZM1629 267h33v1h-33ZM1666 267h66v1h-66ZM1736 267h33v1h-33ZM1770 267h89v1h-89ZM1538 268h87v1h-87ZM1629 268h31v1h-31ZM1666 268h66v1h-66ZM1738 268h31v1h-31ZM1772 268h87v1h-87ZM1537 269h86v1h-86ZM1629 269h29v1h-29ZM1666 269h66v1h-66ZM1740 269h29v1h-29ZM1773 269h87v1h-87ZM1537 270h85v1h-85ZM1629 270h27v1h-27ZM1666 270h66v1h-66ZM1742 270h27v1h-27ZM1775 270h85v1h-85ZM1536 271h85v1h-85ZM1629 271h25v1h-25ZM1666 271h66v1h-66ZM1744 271h25v1h-25ZM1776 271h85v1h-85ZM1536 272h84v1h-84ZM1629 272h24v1h-24ZM1665 272h68v1h-68ZM1745 272h24v1h-24ZM1777 272h84v1h-84ZM1536 273h84v1h-84ZM1629 273h24v1h-24ZM1664 273h70v1h-70ZM1746 273h23v1h-23ZM1778 273h84v1h-84ZM1535 274h84v1h-84ZM1629 274h24v1h-24ZM1663 274h73v1h-73ZM1746 274h23v1h-23ZM1779 274h83v1h-83ZM1535 275h84v1h-84ZM1629 275h24v1h-24ZM1662 275h75v1h-75ZM1746 275h23v1h-23ZM1779 275h83v1h-83ZM1535 276h83v1h-83ZM1628 276h25v1h-25ZM1661 276h78v1h-78ZM1747 276h22v1h-22ZM1780 276h83v1h-83ZM1534 277h84v1h-84ZM1628 277h25v1h-25ZM1659 277h81v1h-81ZM1747 277h22v1h-22ZM1780 277h83v1h-83ZM1534 278h84v1h-84ZM1628 278h25v1h-25ZM1658 278h84v1h-84ZM1747 278h23v1h-23ZM1780 278h83v1h-83ZM1533 279h84v1h-84ZM1628 279h24v1h-24ZM1656 279h88v1h-88ZM1747 279h23v1h-23ZM1781 279h83v1h-83ZM1533 280h84v1h-84ZM1628 280h24v1h-24ZM1655 280h91v1h-91ZM1747 280h23v1h-23ZM1781 280h83v1h-83ZM1533 281h84v1h-84ZM1628 281h24v1h-24ZM1653 281h117v1h-117ZM1781 281h83v1h-83ZM1533 282h83v1h-83ZM1628 282h142v1h-142ZM1782 282h83v1h-83ZM1532 283h84v1h-84ZM1628 283h142v1h-142ZM1782 283h83v1h-83ZM1532 284h84v1h-84ZM1628 284h142v1h-142ZM1782 284h83v1h-83ZM1532 285h83v1h-83ZM1628 285h142v1h-142ZM1782 285h84v1h-84ZM1532 286h83v1h-83ZM1628 286h142v1h-142ZM1783 286h83v1h-83ZM1532 287h83v1h-83ZM1628 287h142v1h-142ZM1783 287h83v1h-83ZM1532 288h83v1h-83ZM1628 288h142v1h-142ZM1783 288h83v1h-83ZM1532 289h83v1h-83ZM1628 289h142v1h-142ZM1783 289h83v1h-83ZM1532 290h82v1h-82ZM1628 290h142v1h-142ZM1784 290h82v1h-82ZM1533 291h81v1h-81ZM1628 291h142v1h-142ZM1784 291h82v1h-82ZM1533 292h81v1h-81ZM1628 292h143v1h-143ZM1784 292h82v1h-82ZM1533 293h81v1h-81ZM1628 293h143v1h-143ZM1784 293h81v1h-81ZM1533 294h81v1h-81ZM1628 294h143v1h-143ZM1785 294h80v1h-80ZM1533 295h80v1h-80ZM1628 295h143v1h-143ZM1785 295h80v1h-80ZM1534 296h79v1h-79ZM1628 296h143v1h-143ZM1785 296h80v1h-80ZM1535 297h78v1h-78ZM1628 297h54v1h-54ZM1684 297h31v1h-31ZM1717 297h54v1h-54ZM1785 297h79v1h-79ZM1537 298h76v1h-76ZM1628 298h53v1h-53ZM1684 298h31v1h-31ZM1718 298h53v1h-53ZM1785 298h78v1h-78ZM1540 299h73v1h-73ZM1628 299h51v1h-51ZM1683 299h32v1h-32ZM1720 299h51v1h-51ZM1786 299h75v1h-75ZM1543 300h70v1h-70ZM1628 300h49v1h-49ZM1683 300h33v1h-33ZM1721 300h50v1h-50ZM1786 300h71v1h-71ZM1546 301h31v1h-31ZM1578 301h35v1h-35ZM1627 301h48v1h-48ZM1682 301h34v1h-34ZM1723 301h48v1h-48ZM1786 301h32v1h-32ZM1820 301h34v1h-34ZM1549 302h27v1h-27ZM1578 302h34v1h-34ZM1627 302h47v1h-47ZM1682 302h35v1h-35ZM1725 302h46v1h-46ZM1786 302h32v1h-32ZM1821 302h30v1h-30ZM1552 303h23v1h-23ZM1579 303h33v1h-33ZM1627 303h45v1h-45ZM1681 303h37v1h-37ZM1726 303h45v1h-45ZM1787 303h31v1h-31ZM1822 303h26v1h-26ZM1554 304h20v1h-20ZM1579 304h33v1h-33ZM1627 304h43v1h-43ZM1680 304h39v1h-39ZM1728 304h43v1h-43ZM1787 304h31v1h-31ZM1823 304h23v1h-23ZM1558 305h14v1h-14ZM1579 305h33v1h-33ZM1627 305h42v1h-42ZM1679 305h41v1h-41ZM1730 305h41v1h-41ZM1787 305h31v1h-31ZM1825 305h18v1h-18ZM1561 306h10v1h-10ZM1579 306h33v1h-33ZM1627 306h40v1h-40ZM1679 306h42v1h-42ZM1731 306h40v1h-40ZM1787 306h31v1h-31ZM1826 306h14v1h-14ZM1579 307h33v1h-33ZM1627 307h38v1h-38ZM1678 307h44v1h-44ZM1733 307h38v1h-38ZM1787 307h31v1h-31ZM1830 307h6v1h-6ZM1579 308h33v1h-33ZM1627 308h36v1h-36ZM1677 308h46v1h-46ZM1735 308h36v1h-36ZM1788 308h29v1h-29ZM1580 309h32v1h-32ZM1627 309h34v1h-34ZM1675 309h49v1h-49ZM1737 309h34v1h-34ZM1788 309h29v1h-29ZM1580 310h31v1h-31ZM1627 310h32v1h-32ZM1674 310h52v1h-52ZM1739 310h32v1h-32ZM1788 310h29v1h-29ZM1581 311h30v1h-30ZM1627 311h30v1h-30ZM1672 311h55v1h-55ZM1741 311h30v1h-30ZM1788 311h28v1h-28ZM1581 312h30v1h-30ZM1627 312h28v1h-28ZM1671 312h57v1h-57ZM1742 312h29v1h-29ZM1788 312h28v1h-28ZM1582 313h29v1h-29ZM1627 313h27v1h-27ZM1670 313h60v1h-60ZM1744 313h27v1h-27ZM1789 313h26v1h-26ZM1583 314h28v1h-28ZM1627 314h25v1h-25ZM1668 314h63v1h-63ZM1746 314h25v1h-25ZM1789 314h25v1h-25ZM1584 315h26v1h-26ZM1627 315h23v1h-23ZM1667 315h65v1h-65ZM1748 315h23v1h-23ZM1790 315h23v1h-23ZM1586 316h23v1h-23ZM1628 316h21v1h-21ZM1666 316h67v1h-67ZM1750 316h21v1h-21ZM1791 316h21v1h-21ZM1587 317h20v1h-20ZM1628 317h19v1h-19ZM1664 317h71v1h-71ZM1752 317h19v1h-19ZM1792 317h19v1h-19ZM1589 318h16v1h-16ZM1628 318h17v1h-17ZM1663 318h74v1h-74ZM1754 318h16v1h-16ZM1793 318h17v1h-17ZM1590 319h13v1h-13ZM1629 319h14v1h-14ZM1661 319h77v1h-77ZM1756 319h13v1h-13ZM1795 319h14v1h-14ZM1592 320h9v1h-9ZM1630 320h11v1h-11ZM1660 320h80v1h-80ZM1757 320h11v1h-11ZM1798 320h8v1h-8ZM1633 321h6v1h-6ZM1658 321h83v1h-83ZM1657 322h85v1h-85ZM1655 323h89v1h-89ZM1653 324h92v1h-92ZM1652 325h95v1h-95ZM1650 326h98v1h-98ZM1649 327h100v1h-100ZM1649 328h100v1h-100ZM1648 329h102v1h-102ZM1647 330h104v1h-104ZM1647 331h104v1h-104ZM1647 332h104v1h-104ZM1647 333h105v1h-105ZM1647 334h105v1h-105ZM1647 335h105v1h-105ZM1647 336h105v1h-105ZM1647 337h105v1h-105ZM1647 338h105v1h-105ZM1647 339h105v1h-105ZM1647 340h105v1h-105ZM1647 341h104v1h-104ZM1647 342h104v1h-104ZM1648 343h103v1h-103ZM1649 344h102v1h-102ZM1650 345h100v1h-100ZM1651 346h98v1h-98ZM1652 347h96v1h-96ZM1653 348h94v1h-94ZM1654 349h92v1h-92ZM1655 350h90v1h-90ZM1655 351h69v1h-69ZM1725 351h19v1h-19ZM1656 352h17v1h-17ZM1674 352h50v1h-50ZM1726 352h17v1h-17ZM1658 353h13v1h-13ZM1673 353h51v1h-51ZM1728 353h14v1h-14ZM1659 354h10v1h-10ZM1673 354h52v1h-52ZM1731 354h9v1h-9ZM1673 355h52v1h-52ZM1733 355h5v1h-5ZM1673 356h52v1h-52ZM1673 357h52v1h-52ZM1673 358h52v1h-52ZM1673 359h52v1h-52ZM1673 360h52v1h-52ZM1673 361h52v1h-52ZM1673 362h52v1h-52ZM1673 363h52v1h-52ZM1673 364h51v1h-51ZM1673 365h51v1h-51ZM1673 366h51v1h-51ZM1674 367h50v1h-50ZM1675 368h48v1h-48ZM1676 369h46v1h-46ZM1677 370h44v1h-44ZM1678 371h42v1h-42ZM1679 372h40v1h-40ZM1680 373h38v1h-38ZM1681 374h37v1h-37ZM1682 375h35v1h-35ZM1683 376h33v1h-33ZM1684 377h31v1h-31ZM1685 378h29v1h-29ZM1686 379h27v1h-27ZM1687 380h25v1h-25ZM1688 381h23v1h-23ZM1689 382h21v1h-21ZM1690 383h19v1h-19ZM1692 384h16v1h-16ZM1693 385h14v1h-14ZM1694 386h12v1h-12ZM1696 387h8v1h-8Z",
    viewBox: [1531, 32, 336, 357],
  },
  {
    id: 6,
    path: "M312 449h14v1h-14ZM308 450h21v1h-21ZM305 451h25v1h-25ZM301 452h31v1h-31ZM298 453h35v1h-35ZM295 454h38v1h-38ZM291 455h43v1h-43ZM288 456h47v1h-47ZM284 457h52v1h-52ZM281 458h55v1h-55ZM278 459h58v1h-58ZM275 460h62v1h-62ZM270 461h67v1h-67ZM267 462h71v1h-71ZM263 463h75v1h-75ZM259 464h79v1h-79ZM255 465h84v1h-84ZM251 466h88v1h-88ZM247 467h93v1h-93ZM243 468h97v1h-97ZM239 469h101v1h-101ZM235 470h106v1h-106ZM231 471h110v1h-110ZM227 472h114v1h-114ZM224 473h118v1h-118ZM221 474h121v1h-121ZM217 475h125v1h-125ZM214 476h129v1h-129ZM209 477h134v1h-134ZM206 478h138v1h-138ZM202 479h142v1h-142ZM198 480h146v1h-146ZM194 481h151v1h-151ZM191 482h154v1h-154ZM188 483h157v1h-157ZM184 484h162v1h-162ZM180 485h166v1h-166ZM175 486h171v1h-171ZM171 487h175v1h-175ZM167 488h180v1h-180ZM164 489h183v1h-183ZM161 490h186v1h-186ZM158 491h189v1h-189ZM154 492h193v1h-193ZM150 493h197v1h-197ZM145 494h202v1h-202ZM141 495h206v1h-206ZM136 496h211v1h-211ZM133 497h214v1h-214ZM129 498h218v1h-218ZM125 499h222v1h-222ZM121 500h226v1h-226ZM117 501h229v1h-229ZM113 502h233v1h-233ZM109 503h236v1h-236ZM105 504h239v1h-239ZM101 505h242v1h-242ZM97 506h245v1h-245ZM93 507h247v1h-247ZM89 508h249v1h-249ZM85 509h249v1h-249ZM81 510h250v1h-250ZM76 511h251v1h-251ZM71 512h252v1h-252ZM67 513h253v1h-253ZM64 514h252v1h-252ZM61 515h250v1h-250ZM58 516h250v1h-250ZM54 517h250v1h-250ZM51 518h249v1h-249ZM49 519h247v1h-247ZM47 520h245v1h-245ZM46 521h243v1h-243ZM45 522h240v1h-240ZM44 523h237v1h-237ZM43 524h234v1h-234ZM43 525h230v1h-230ZM42 526h228v1h-228ZM41 527h225v1h-225ZM41 528h221v1h-221ZM40 529h218v1h-218ZM40 530h213v1h-213ZM40 531h208v1h-208ZM40 532h205v1h-205ZM40 533h201v1h-201ZM40 534h197v1h-197ZM40 535h193v1h-193ZM40 536h189v1h-189ZM40 537h186v1h-186ZM40 538h182v1h-182ZM40 539h178v1h-178ZM40 540h174v1h-174ZM40 541h170v1h-170ZM40 542h167v1h-167ZM40 543h162v1h-162ZM40 544h158v1h-158ZM40 545h155v1h-155ZM40 546h151v1h-151ZM40 547h147v1h-147ZM40 548h143v1h-143ZM40 549h139v1h-139ZM40 550h135v1h-135ZM40 551h132v1h-132ZM40 552h128v1h-128ZM40 553h124v1h-124ZM40 554h121v1h-121ZM40 555h117v1h-117ZM40 556h112v1h-112ZM40 557h108v1h-108ZM40 558h106v1h-106ZM40 559h103v1h-103ZM40 560h99v1h-99ZM293 560h15v1h-15ZM318 560h14v1h-14ZM40 561h95v1h-95ZM235 561h111v1h-111ZM40 562h108v1h-108ZM149 562h199v1h-199ZM40 563h310v1h-310ZM40 564h311v1h-311ZM40 565h312v1h-312ZM40 566h312v1h-312ZM39 567h314v1h-314ZM39 568h315v1h-315ZM39 569h315v1h-315ZM38 570h316v1h-316ZM38 571h317v1h-317ZM37 572h318v1h-318ZM37 573h318v1h-318ZM37 574h318v1h-318ZM37 575h318v1h-318ZM36 576h320v1h-320ZM36 577h320v1h-320ZM36 578h320v1h-320ZM36 579h320v1h-320ZM36 580h320v1h-320ZM36 581h320v1h-320ZM36 582h320v1h-320ZM36 583h320v1h-320ZM36 584h320v1h-320ZM35 585h321v1h-321ZM35 586h321v1h-321ZM35 587h321v1h-321ZM35 588h321v1h-321ZM35 589h321v1h-321ZM35 590h321v1h-321ZM35 591h321v1h-321ZM35 592h321v1h-321ZM35 593h321v1h-321ZM35 594h321v1h-321ZM35 595h321v1h-321ZM35 596h321v1h-321ZM35 597h321v1h-321ZM35 598h321v1h-321ZM35 599h321v1h-321ZM35 600h321v1h-321ZM35 601h321v1h-321ZM35 602h321v1h-321ZM35 603h321v1h-321ZM35 604h321v1h-321ZM35 605h321v1h-321ZM36 606h320v1h-320ZM36 607h320v1h-320ZM36 608h320v1h-320ZM37 609h318v1h-318ZM37 610h318v1h-318ZM38 611h317v1h-317ZM39 612h316v1h-316ZM39 613h315v1h-315ZM40 614h314v1h-314ZM41 615h312v1h-312ZM42 616h310v1h-310ZM43 617h309v1h-309ZM44 618h307v1h-307ZM44 619h307v1h-307ZM44 620h307v1h-307ZM44 621h307v1h-307ZM44 622h307v1h-307ZM44 623h307v1h-307ZM44 624h307v1h-307ZM44 625h307v1h-307ZM44 626h307v1h-307ZM44 627h307v1h-307ZM44 628h307v1h-307ZM44 629h307v1h-307ZM44 630h307v1h-307ZM44 631h307v1h-307ZM44 632h307v1h-307ZM44 633h307v1h-307ZM44 634h307v1h-307ZM44 635h307v1h-307ZM44 636h307v1h-307ZM44 637h307v1h-307ZM44 638h307v1h-307ZM44 639h307v1h-307ZM45 640h306v1h-306ZM45 641h306v1h-306ZM45 642h306v1h-306ZM45 643h306v1h-306ZM44 644h307v1h-307ZM44 645h307v1h-307ZM44 646h307v1h-307ZM44 647h307v1h-307ZM44 648h307v1h-307ZM44 649h307v1h-307ZM44 650h307v1h-307ZM44 651h307v1h-307ZM44 652h307v1h-307ZM44 653h307v1h-307ZM44 654h307v1h-307ZM44 655h307v1h-307ZM44 656h307v1h-307ZM44 657h307v1h-307ZM44 658h307v1h-307ZM44 659h307v1h-307ZM44 660h307v1h-307ZM44 661h307v1h-307ZM44 662h307v1h-307ZM44 663h307v1h-307ZM44 664h307v1h-307ZM44 665h307v1h-307ZM44 666h307v1h-307ZM44 667h307v1h-307ZM44 668h307v1h-307ZM44 669h307v1h-307ZM44 670h307v1h-307ZM44 671h307v1h-307ZM44 672h307v1h-307ZM44 673h307v1h-307ZM44 674h307v1h-307ZM44 675h307v1h-307ZM44 676h307v1h-307ZM44 677h307v1h-307ZM44 678h307v1h-307ZM44 679h307v1h-307ZM44 680h307v1h-307ZM44 681h307v1h-307ZM44 682h307v1h-307ZM44 683h307v1h-307ZM44 684h307v1h-307ZM44 685h307v1h-307ZM44 686h307v1h-307ZM44 687h307v1h-307ZM44 688h307v1h-307ZM44 689h307v1h-307ZM44 690h307v1h-307ZM44 691h307v1h-307ZM44 692h307v1h-307ZM44 693h307v1h-307ZM44 694h307v1h-307ZM44 695h307v1h-307ZM44 696h307v1h-307ZM44 697h307v1h-307ZM44 698h307v1h-307ZM44 699h307v1h-307ZM44 700h307v1h-307ZM44 701h307v1h-307ZM44 702h307v1h-307ZM44 703h307v1h-307ZM44 704h307v1h-307ZM44 705h307v1h-307ZM44 706h307v1h-307ZM44 707h307v1h-307ZM44 708h307v1h-307ZM44 709h307v1h-307ZM44 710h307v1h-307ZM44 711h307v1h-307ZM44 712h307v1h-307ZM44 713h307v1h-307ZM44 714h307v1h-307ZM44 715h307v1h-307ZM44 716h307v1h-307ZM44 717h307v1h-307ZM44 718h307v1h-307ZM44 719h307v1h-307ZM44 720h307v1h-307ZM44 721h307v1h-307ZM44 722h307v1h-307ZM44 723h307v1h-307ZM44 724h307v1h-307ZM44 725h307v1h-307ZM44 726h307v1h-307ZM44 727h307v1h-307ZM44 728h307v1h-307ZM44 729h307v1h-307ZM44 730h307v1h-307ZM44 731h307v1h-307ZM44 732h307v1h-307ZM44 733h307v1h-307ZM44 734h307v1h-307ZM44 735h307v1h-307ZM44 736h307v1h-307ZM44 737h307v1h-307ZM44 738h307v1h-307ZM44 739h307v1h-307ZM44 740h307v1h-307ZM44 741h307v1h-307ZM44 742h307v1h-307ZM44 743h307v1h-307ZM44 744h307v1h-307ZM44 745h307v1h-307ZM44 746h307v1h-307ZM44 747h307v1h-307ZM44 748h307v1h-307ZM44 749h307v1h-307ZM44 750h307v1h-307ZM44 751h307v1h-307ZM44 752h307v1h-307ZM44 753h307v1h-307ZM44 754h307v1h-307ZM44 755h307v1h-307ZM45 756h306v1h-306ZM45 757h306v1h-306ZM45 758h306v1h-306ZM45 759h306v1h-306ZM45 760h306v1h-306ZM45 761h305v1h-305ZM45 762h305v1h-305ZM45 763h305v1h-305ZM45 764h305v1h-305ZM45 765h305v1h-305ZM46 766h303v1h-303ZM46 767h303v1h-303ZM46 768h303v1h-303ZM47 769h301v1h-301ZM48 770h300v1h-300ZM48 771h299v1h-299ZM49 772h297v1h-297ZM50 773h295v1h-295ZM51 774h294v1h-294ZM52 775h291v1h-291ZM53 776h289v1h-289ZM55 777h286v1h-286ZM56 778h284v1h-284ZM58 779h280v1h-280ZM61 780h275v1h-275ZM64 781h269v1h-269ZM155 782h5v1h-5ZM226 782h16v1h-16Z",
    viewBox: [34, 448, 323, 336],
  },
  {
    id: 7,
    path: "M548 451h24v1h-24ZM544 452h34v1h-34ZM540 453h42v1h-42ZM536 454h50v1h-50ZM533 455h55v1h-55ZM530 456h61v1h-61ZM528 457h65v1h-65ZM526 458h69v1h-69ZM524 459h73v1h-73ZM522 460h77v1h-77ZM520 461h81v1h-81ZM519 462h84v1h-84ZM517 463h88v1h-88ZM515 464h92v1h-92ZM514 465h94v1h-94ZM512 466h97v1h-97ZM511 467h99v1h-99ZM510 468h101v1h-101ZM509 469h103v1h-103ZM508 470h106v1h-106ZM507 471h108v1h-108ZM506 472h110v1h-110ZM505 473h112v1h-112ZM504 474h114v1h-114ZM502 475h117v1h-117ZM502 476h118v1h-118ZM501 477h120v1h-120ZM500 478h122v1h-122ZM499 479h124v1h-124ZM498 480h126v1h-126ZM497 481h128v1h-128ZM496 482h129v1h-129ZM496 483h130v1h-130ZM495 484h132v1h-132ZM494 485h133v1h-133ZM494 486h134v1h-134ZM493 487h136v1h-136ZM492 488h137v1h-137ZM492 489h138v1h-138ZM491 490h139v1h-139ZM491 491h140v1h-140ZM490 492h141v1h-141ZM490 493h142v1h-142ZM489 494h144v1h-144ZM489 495h144v1h-144ZM488 496h146v1h-146ZM488 497h146v1h-146ZM487 498h147v1h-147ZM487 499h148v1h-148ZM487 500h148v1h-148ZM486 501h149v1h-149ZM486 502h150v1h-150ZM486 503h150v1h-150ZM485 504h151v1h-151ZM485 505h152v1h-152ZM485 506h152v1h-152ZM485 507h152v1h-152ZM485 508h152v1h-152ZM484 509h154v1h-154ZM484 510h154v1h-154ZM484 511h154v1h-154ZM484 512h154v1h-154ZM484 513h154v1h-154ZM484 514h154v1h-154ZM483 515h155v1h-155ZM483 516h156v1h-156ZM483 517h156v1h-156ZM483 518h156v1h-156ZM483 519h156v1h-156ZM483 520h156v1h-156ZM483 521h156v1h-156ZM483 522h156v1h-156ZM483 523h156v1h-156ZM483 524h156v1h-156ZM483 525h156v1h-156ZM483 526h156v1h-156ZM483 527h156v1h-156ZM483 528h156v1h-156ZM483 529h156v1h-156ZM483 530h156v1h-156ZM483 531h156v1h-156ZM483 532h156v1h-156ZM483 533h156v1h-156ZM483 534h156v1h-156ZM483 535h156v1h-156ZM483 536h156v1h-156ZM483 537h156v1h-156ZM484 538h155v1h-155ZM484 539h155v1h-155ZM484 540h154v1h-154ZM484 541h154v1h-154ZM484 542h154v1h-154ZM485 543h153v1h-153ZM485 544h153v1h-153ZM485 545h153v1h-153ZM486 546h151v1h-151ZM486 547h151v1h-151ZM486 548h151v1h-151ZM487 549h150v1h-150ZM487 550h150v1h-150ZM487 551h149v1h-149ZM488 552h148v1h-148ZM488 553h148v1h-148ZM489 554h147v1h-147ZM489 555h146v1h-146ZM490 556h145v1h-145ZM490 557h145v1h-145ZM491 558h143v1h-143ZM491 559h143v1h-143ZM492 560h141v1h-141ZM493 561h140v1h-140ZM493 562h139v1h-139ZM494 563h138v1h-138ZM494 564h137v1h-137ZM646 564h23v1h-23ZM495 565h136v1h-136ZM640 565h33v1h-33ZM461 566h24v1h-24ZM496 566h134v1h-134ZM635 566h42v1h-42ZM456 567h34v1h-34ZM497 567h133v1h-133ZM631 567h48v1h-48ZM453 568h42v1h-42ZM497 568h185v1h-185ZM450 569h234v1h-234ZM448 570h237v1h-237ZM446 571h241v1h-241ZM444 572h245v1h-245ZM443 573h247v1h-247ZM441 574h250v1h-250ZM440 575h252v1h-252ZM438 576h255v1h-255ZM437 577h257v1h-257ZM436 578h259v1h-259ZM435 579h261v1h-261ZM434 580h263v1h-263ZM433 581h264v1h-264ZM433 582h265v1h-265ZM432 583h267v1h-267ZM431 584h268v1h-268ZM431 585h269v1h-269ZM430 586h270v1h-270ZM430 587h271v1h-271ZM429 588h272v1h-272ZM428 589h274v1h-274ZM428 590h274v1h-274ZM427 591h276v1h-276ZM427 592h276v1h-276ZM426 593h277v1h-277ZM426 594h278v1h-278ZM426 595h278v1h-278ZM425 596h279v1h-279ZM425 597h279v1h-279ZM424 598h280v1h-280ZM424 599h281v1h-281ZM424 600h281v1h-281ZM424 601h281v1h-281ZM424 602h281v1h-281ZM424 603h281v1h-281ZM424 604h281v1h-281ZM423 605h282v1h-282ZM423 606h282v1h-282ZM423 607h282v1h-282ZM423 608h282v1h-282ZM423 609h282v1h-282ZM423 610h282v1h-282ZM423 611h282v1h-282ZM423 612h282v1h-282ZM423 613h282v1h-282ZM423 614h282v1h-282ZM424 615h281v1h-281ZM424 616h281v1h-281ZM424 617h281v1h-281ZM424 618h281v1h-281ZM424 619h281v1h-281ZM424 620h280v1h-280ZM424 621h280v1h-280ZM425 622h279v1h-279ZM425 623h279v1h-279ZM425 624h279v1h-279ZM426 625h277v1h-277ZM426 626h277v1h-277ZM427 627h276v1h-276ZM427 628h275v1h-275ZM427 629h275v1h-275ZM428 630h273v1h-273ZM428 631h273v1h-273ZM429 632h271v1h-271ZM429 633h271v1h-271ZM430 634h269v1h-269ZM431 635h268v1h-268ZM431 636h267v1h-267ZM432 637h265v1h-265ZM433 638h263v1h-263ZM434 639h261v1h-261ZM435 640h259v1h-259ZM436 641h257v1h-257ZM437 642h255v1h-255ZM438 643h253v1h-253ZM439 644h250v1h-250ZM441 645h247v1h-247ZM442 646h245v1h-245ZM443 647h242v1h-242ZM445 648h239v1h-239ZM446 649h235v1h-235ZM447 650h232v1h-232ZM449 651h227v1h-227ZM451 652h223v1h-223ZM453 653h218v1h-218ZM455 654h212v1h-212ZM459 655h204v1h-204ZM463 656h195v1h-195ZM469 657h184v1h-184ZM480 658h170v1h-170ZM482 659h166v1h-166ZM483 660h164v1h-164ZM484 661h162v1h-162ZM484 662h162v1h-162ZM483 663h163v1h-163ZM483 664h164v1h-164ZM482 665h165v1h-165ZM482 666h166v1h-166ZM481 667h167v1h-167ZM481 668h168v1h-168ZM480 669h169v1h-169ZM479 670h171v1h-171ZM479 671h171v1h-171ZM478 672h173v1h-173ZM478 673h173v1h-173ZM477 674h175v1h-175ZM477 675h175v1h-175ZM476 676h176v1h-176ZM476 677h177v1h-177ZM475 678h179v1h-179ZM475 679h179v1h-179ZM474 680h181v1h-181ZM473 681h182v1h-182ZM473 682h183v1h-183ZM472 683h185v1h-185ZM471 684h186v1h-186ZM471 685h187v1h-187ZM470 686h188v1h-188ZM469 687h190v1h-190ZM469 688h191v1h-191ZM468 689h192v1h-192ZM468 690h193v1h-193ZM467 691h195v1h-195ZM466 692h196v1h-196ZM465 693h198v1h-198ZM465 694h199v1h-199ZM464 695h200v1h-200ZM463 696h202v1h-202ZM462 697h204v1h-204ZM462 698h205v1h-205ZM461 699h206v1h-206ZM460 700h208v1h-208ZM459 701h210v1h-210ZM459 702h211v1h-211ZM458 703h213v1h-213ZM457 704h215v1h-215ZM456 705h217v1h-217ZM456 706h217v1h-217ZM455 707h219v1h-219ZM454 708h221v1h-221ZM453 709h223v1h-223ZM452 710h224v1h-224ZM451 711h226v1h-226ZM450 712h228v1h-228ZM450 713h229v1h-229ZM449 714h230v1h-230ZM448 715h232v1h-232ZM447 716h234v1h-234ZM446 717h236v1h-236ZM446 718h236v1h-236ZM445 719h238v1h-238ZM445 720h239v1h-239ZM444 721h241v1h-241ZM443 722h242v1h-242ZM443 723h243v1h-243ZM442 724h244v1h-244ZM442 725h244v1h-244ZM441 726h246v1h-246ZM441 727h122v1h-122ZM565 727h122v1h-122ZM440 728h123v1h-123ZM565 728h122v1h-122ZM440 729h122v1h-122ZM566 729h122v1h-122ZM440 730h122v1h-122ZM566 730h122v1h-122ZM439 731h122v1h-122ZM567 731h121v1h-121ZM439 732h122v1h-122ZM567 732h122v1h-122ZM439 733h122v1h-122ZM567 733h122v1h-122ZM438 734h122v1h-122ZM568 734h121v1h-121ZM438 735h122v1h-122ZM568 735h121v1h-121ZM438 736h121v1h-121ZM569 736h120v1h-120ZM437 737h122v1h-122ZM569 737h121v1h-121ZM437 738h122v1h-122ZM570 738h120v1h-120ZM437 739h121v1h-121ZM570 739h120v1h-120ZM437 740h121v1h-121ZM571 740h119v1h-119ZM437 741h121v1h-121ZM571 741h119v1h-119ZM437 742h120v1h-120ZM572 742h118v1h-118ZM437 743h120v1h-120ZM572 743h118v1h-118ZM436 744h120v1h-120ZM572 744h118v1h-118ZM436 745h120v1h-120ZM573 745h117v1h-117ZM436 746h120v1h-120ZM573 746h117v1h-117ZM436 747h119v1h-119ZM574 747h116v1h-116ZM436 748h119v1h-119ZM574 748h116v1h-116ZM436 749h118v1h-118ZM574 749h116v1h-116ZM436 750h118v1h-118ZM575 750h115v1h-115ZM436 751h117v1h-117ZM575 751h115v1h-115ZM436 752h117v1h-117ZM576 752h114v1h-114ZM436 753h116v1h-116ZM576 753h114v1h-114ZM436 754h116v1h-116ZM577 754h113v1h-113ZM436 755h115v1h-115ZM577 755h113v1h-113ZM436 756h115v1h-115ZM578 756h112v1h-112ZM436 757h114v1h-114ZM578 757h112v1h-112ZM437 758h113v1h-113ZM579 758h111v1h-111ZM437 759h112v1h-112ZM579 759h111v1h-111ZM437 760h112v1h-112ZM579 760h111v1h-111ZM437 761h111v1h-111ZM580 761h109v1h-109ZM437 762h111v1h-111ZM580 762h109v1h-109ZM438 763h109v1h-109ZM581 763h108v1h-108ZM438 764h109v1h-109ZM581 764h108v1h-108ZM438 765h108v1h-108ZM582 765h106v1h-106ZM438 766h108v1h-108ZM583 766h105v1h-105ZM439 767h106v1h-106ZM583 767h105v1h-105ZM439 768h106v1h-106ZM584 768h103v1h-103ZM440 769h104v1h-104ZM584 769h103v1h-103ZM440 770h103v1h-103ZM585 770h102v1h-102ZM441 771h102v1h-102ZM586 771h100v1h-100ZM441 772h101v1h-101ZM587 772h99v1h-99ZM442 773h99v1h-99ZM587 773h98v1h-98ZM442 774h99v1h-99ZM588 774h97v1h-97ZM443 775h97v1h-97ZM589 775h95v1h-95ZM444 776h95v1h-95ZM590 776h93v1h-93ZM444 777h94v1h-94ZM590 777h93v1h-93ZM445 778h92v1h-92ZM591 778h91v1h-91ZM446 779h90v1h-90ZM592 779h89v1h-89ZM447 780h88v1h-88ZM593 780h88v1h-88ZM448 781h86v1h-86ZM593 781h87v1h-87ZM449 782h84v1h-84ZM594 782h85v1h-85ZM450 783h82v1h-82ZM595 783h83v1h-83ZM451 784h80v1h-80ZM596 784h81v1h-81ZM452 785h78v1h-78ZM597 785h79v1h-79ZM453 786h75v1h-75ZM599 786h76v1h-76ZM454 787h73v1h-73ZM600 787h74v1h-74ZM456 788h69v1h-69ZM601 788h71v1h-71ZM457 789h66v1h-66ZM602 789h69v1h-69ZM459 790h63v1h-63ZM603 790h67v1h-67ZM461 791h59v1h-59ZM605 791h64v1h-64ZM462 792h56v1h-56ZM606 792h61v1h-61ZM464 793h53v1h-53ZM608 793h58v1h-58ZM466 794h48v1h-48ZM610 794h54v1h-54ZM468 795h44v1h-44ZM612 795h50v1h-50ZM471 796h38v1h-38ZM614 796h45v1h-45ZM474 797h32v1h-32ZM616 797h40v1h-40ZM478 798h23v1h-23ZM619 798h34v1h-34ZM623 799h25v1h-25Z",
    viewBox: [422, 450, 284, 351],
  },
  {
    id: 8,
    path: "M1086 480h15v1h-15ZM1082 481h22v1h-22ZM1079 482h27v1h-27ZM1077 483h31v1h-31ZM1075 484h34v1h-34ZM1073 485h37v1h-37ZM1072 486h39v1h-39ZM1071 487h40v1h-40ZM1070 488h42v1h-42ZM1068 489h45v1h-45ZM1067 490h46v1h-46ZM1066 491h47v1h-47ZM1065 492h49v1h-49ZM1063 493h51v1h-51ZM1062 494h52v1h-52ZM1061 495h53v1h-53ZM1060 496h54v1h-54ZM1059 497h56v1h-56ZM1058 498h57v1h-57ZM1057 499h58v1h-58ZM1056 500h59v1h-59ZM1055 501h60v1h-60ZM1054 502h60v1h-60ZM1053 503h61v1h-61ZM1052 504h62v1h-62ZM1051 505h63v1h-63ZM1050 506h64v1h-64ZM1049 507h65v1h-65ZM1048 508h65v1h-65ZM1047 509h66v1h-66ZM1046 510h67v1h-67ZM1045 511h67v1h-67ZM1044 512h68v1h-68ZM1043 513h68v1h-68ZM1042 514h68v1h-68ZM1041 515h69v1h-69ZM1040 516h69v1h-69ZM1040 517h68v1h-68ZM937 518h5v1h-5ZM1039 518h69v1h-69ZM937 519h6v1h-6ZM1039 519h68v1h-68ZM937 520h7v1h-7ZM1038 520h68v1h-68ZM937 521h8v1h-8ZM1037 521h68v1h-68ZM937 522h9v1h-9ZM1036 522h68v1h-68ZM937 523h12v1h-12ZM1035 523h68v1h-68ZM884 524h10v1h-10ZM937 524h13v1h-13ZM1034 524h68v1h-68ZM881 525h14v1h-14ZM938 525h13v1h-13ZM952 525h6v1h-6ZM1034 525h67v1h-67ZM879 526h17v1h-17ZM938 526h21v1h-21ZM1033 526h67v1h-67ZM876 527h21v1h-21ZM914 527h5v1h-5ZM934 527h26v1h-26ZM1032 527h66v1h-66ZM875 528h23v1h-23ZM910 528h13v1h-13ZM934 528h27v1h-27ZM962 528h7v1h-7ZM1030 528h67v1h-67ZM874 529h25v1h-25ZM908 529h18v1h-18ZM934 529h35v1h-35ZM1029 529h67v1h-67ZM862 530h6v1h-6ZM873 530h27v1h-27ZM907 530h21v1h-21ZM934 530h35v1h-35ZM1029 530h65v1h-65ZM861 531h7v1h-7ZM871 531h101v1h-101ZM1028 531h65v1h-65ZM861 532h7v1h-7ZM869 532h104v1h-104ZM1027 532h64v1h-64ZM856 533h117v1h-117ZM1026 533h64v1h-64ZM855 534h128v1h-128ZM1026 534h63v1h-63ZM848 535h141v1h-141ZM1025 535h63v1h-63ZM841 536h154v1h-154ZM1024 536h62v1h-62ZM836 537h165v1h-165ZM1023 537h62v1h-62ZM831 538h176v1h-176ZM1023 538h60v1h-60ZM826 539h186v1h-186ZM1022 539h60v1h-60ZM821 540h197v1h-197ZM1021 540h59v1h-59ZM816 541h263v1h-263ZM812 542h265v1h-265ZM809 543h267v1h-267ZM805 544h270v1h-270ZM802 545h271v1h-271ZM799 546h273v1h-273ZM796 547h274v1h-274ZM793 548h276v1h-276ZM790 549h278v1h-278ZM788 550h278v1h-278ZM785 551h280v1h-280ZM783 552h281v1h-281ZM781 553h282v1h-282ZM778 554h287v1h-287ZM777 555h291v1h-291ZM775 556h295v1h-295ZM773 557h300v1h-300ZM772 558h303v1h-303ZM770 559h307v1h-307ZM768 560h311v1h-311ZM767 561h314v1h-314ZM766 562h316v1h-316ZM765 563h319v1h-319ZM764 564h321v1h-321ZM762 565h324v1h-324ZM762 566h325v1h-325ZM761 567h328v1h-328ZM760 568h330v1h-330ZM759 569h332v1h-332ZM759 570h332v1h-332ZM758 571h334v1h-334ZM757 572h336v1h-336ZM757 573h337v1h-337ZM757 574h337v1h-337ZM756 575h339v1h-339ZM756 576h340v1h-340ZM755 577h341v1h-341ZM755 578h342v1h-342ZM755 579h342v1h-342ZM754 580h343v1h-343ZM754 581h344v1h-344ZM754 582h344v1h-344ZM754 583h344v1h-344ZM754 584h344v1h-344ZM754 585h345v1h-345ZM754 586h345v1h-345ZM753 587h346v1h-346ZM753 588h346v1h-346ZM753 589h346v1h-346ZM753 590h346v1h-346ZM753 591h346v1h-346ZM753 592h346v1h-346ZM753 593h346v1h-346ZM753 594h346v1h-346ZM753 595h346v1h-346ZM753 596h346v1h-346ZM753 597h346v1h-346ZM753 598h346v1h-346ZM753 599h346v1h-346ZM753 600h346v1h-346ZM753 601h346v1h-346ZM753 602h346v1h-346ZM754 603h345v1h-345ZM754 604h345v1h-345ZM754 605h345v1h-345ZM754 606h345v1h-345ZM754 607h344v1h-344ZM754 608h344v1h-344ZM754 609h343v1h-343ZM755 610h342v1h-342ZM755 611h341v1h-341ZM756 612h340v1h-340ZM756 613h339v1h-339ZM757 614h337v1h-337ZM758 615h336v1h-336ZM759 616h334v1h-334ZM759 617h333v1h-333ZM760 618h330v1h-330ZM762 619h328v1h-328ZM762 620h328v1h-328ZM762 621h327v1h-327ZM762 622h327v1h-327ZM762 623h327v1h-327ZM762 624h327v1h-327ZM762 625h327v1h-327ZM762 626h327v1h-327ZM763 627h326v1h-326ZM763 628h326v1h-326ZM763 629h325v1h-325ZM763 630h325v1h-325ZM763 631h325v1h-325ZM763 632h325v1h-325ZM763 633h325v1h-325ZM763 634h325v1h-325ZM763 635h324v1h-324ZM764 636h323v1h-323ZM764 637h323v1h-323ZM764 638h323v1h-323ZM764 639h323v1h-323ZM764 640h323v1h-323ZM764 641h323v1h-323ZM765 642h321v1h-321ZM765 643h321v1h-321ZM765 644h321v1h-321ZM765 645h320v1h-320ZM766 646h319v1h-319ZM766 647h319v1h-319ZM766 648h319v1h-319ZM766 649h318v1h-318ZM766 650h318v1h-318ZM767 651h317v1h-317ZM767 652h317v1h-317ZM767 653h316v1h-316ZM767 654h316v1h-316ZM768 655h315v1h-315ZM768 656h314v1h-314ZM768 657h314v1h-314ZM768 658h314v1h-314ZM769 659h313v1h-313ZM769 660h312v1h-312ZM769 661h312v1h-312ZM770 662h311v1h-311ZM770 663h310v1h-310ZM770 664h310v1h-310ZM771 665h309v1h-309ZM771 666h308v1h-308ZM771 667h308v1h-308ZM772 668h307v1h-307ZM772 669h306v1h-306ZM772 670h306v1h-306ZM772 671h306v1h-306ZM773 672h304v1h-304ZM773 673h304v1h-304ZM774 674h302v1h-302ZM774 675h302v1h-302ZM774 676h301v1h-301ZM775 677h300v1h-300ZM775 678h300v1h-300ZM776 679h298v1h-298ZM776 680h298v1h-298ZM776 681h297v1h-297ZM777 682h296v1h-296ZM777 683h295v1h-295ZM778 684h294v1h-294ZM778 685h293v1h-293ZM779 686h292v1h-292ZM779 687h291v1h-291ZM780 688h290v1h-290ZM780 689h290v1h-290ZM781 690h288v1h-288ZM781 691h287v1h-287ZM782 692h286v1h-286ZM782 693h285v1h-285ZM783 694h284v1h-284ZM783 695h283v1h-283ZM783 696h282v1h-282ZM784 697h281v1h-281ZM784 698h280v1h-280ZM785 699h279v1h-279ZM786 700h277v1h-277ZM786 701h277v1h-277ZM787 702h275v1h-275ZM787 703h274v1h-274ZM788 704h273v1h-273ZM789 705h271v1h-271ZM790 706h269v1h-269ZM790 707h268v1h-268ZM791 708h267v1h-267ZM792 709h265v1h-265ZM792 710h264v1h-264ZM793 711h263v1h-263ZM794 712h261v1h-261ZM795 713h259v1h-259ZM795 714h258v1h-258ZM796 715h256v1h-256ZM797 716h255v1h-255ZM798 717h253v1h-253ZM798 718h252v1h-252ZM799 719h250v1h-250ZM800 720h248v1h-248ZM801 721h246v1h-246ZM802 722h244v1h-244ZM803 723h242v1h-242ZM804 724h240v1h-240ZM805 725h238v1h-238ZM806 726h236v1h-236ZM807 727h234v1h-234ZM808 728h232v1h-232ZM809 729h230v1h-230ZM810 730h227v1h-227ZM812 731h224v1h-224ZM813 732h222v1h-222ZM814 733h219v1h-219ZM815 734h217v1h-217ZM816 735h215v1h-215ZM817 736h212v1h-212ZM819 737h209v1h-209ZM821 738h205v1h-205ZM822 739h203v1h-203ZM824 740h199v1h-199ZM826 741h195v1h-195ZM827 742h193v1h-193ZM829 743h189v1h-189ZM831 744h185v1h-185ZM832 745h183v1h-183ZM831 746h184v1h-184ZM831 747h184v1h-184ZM831 748h184v1h-184ZM831 749h184v1h-184ZM830 750h185v1h-185ZM830 751h186v1h-186ZM830 752h186v1h-186ZM830 753h186v1h-186ZM830 754h186v1h-186ZM830 755h186v1h-186ZM830 756h186v1h-186ZM830 757h186v1h-186ZM830 758h186v1h-186ZM830 759h186v1h-186ZM830 760h186v1h-186ZM830 761h186v1h-186ZM830 762h186v1h-186ZM830 763h186v1h-186ZM830 764h186v1h-186ZM830 765h185v1h-185ZM830 766h185v1h-185ZM831 767h183v1h-183ZM831 768h183v1h-183ZM832 769h181v1h-181ZM833 770h179v1h-179ZM834 771h177v1h-177ZM835 772h175v1h-175ZM836 773h173v1h-173ZM837 774h171v1h-171ZM839 775h168v1h-168ZM840 776h165v1h-165ZM842 777h161v1h-161ZM844 778h158v1h-158ZM847 779h152v1h-152ZM850 780h147v1h-147ZM853 781h141v1h-141ZM856 782h135v1h-135ZM859 783h129v1h-129ZM862 784h121v1h-121ZM867 785h111v1h-111ZM872 786h101v1h-101ZM878 787h88v1h-88ZM886 788h73v1h-73ZM898 789h49v1h-49Z",
    viewBox: [752, 479, 364, 312],
  },
  {
    id: 9,
    path: "M1176 511h300v1h-300ZM1168 512h312v1h-312ZM1165 513h317v1h-317ZM1164 514h320v1h-320ZM1162 515h323v1h-323ZM1161 516h325v1h-325ZM1160 517h328v1h-328ZM1159 518h329v1h-329ZM1158 519h331v1h-331ZM1157 520h333v1h-333ZM1156 521h334v1h-334ZM1156 522h335v1h-335ZM1155 523h336v1h-336ZM1154 524h338v1h-338ZM1154 525h338v1h-338ZM1153 526h340v1h-340ZM1153 527h340v1h-340ZM1153 528h340v1h-340ZM1152 529h341v1h-341ZM1152 530h342v1h-342ZM1152 531h342v1h-342ZM1152 532h342v1h-342ZM1152 533h342v1h-342ZM1152 534h342v1h-342ZM1152 535h342v1h-342ZM1152 536h342v1h-342ZM1151 537h343v1h-343ZM1151 538h343v1h-343ZM1151 539h343v1h-343ZM1151 540h343v1h-343ZM1151 541h343v1h-343ZM1151 542h343v1h-343ZM1151 543h343v1h-343ZM1151 544h343v1h-343ZM1151 545h343v1h-343ZM1151 546h343v1h-343ZM1152 547h342v1h-342ZM1152 548h342v1h-342ZM1152 549h342v1h-342ZM1152 550h342v1h-342ZM1152 551h342v1h-342ZM1152 552h342v1h-342ZM1152 553h342v1h-342ZM1152 554h342v1h-342ZM1152 555h342v1h-342ZM1152 556h342v1h-342ZM1152 557h342v1h-342ZM1152 558h342v1h-342ZM1152 559h342v1h-342ZM1152 560h342v1h-342ZM1152 561h342v1h-342ZM1152 562h342v1h-342ZM1152 563h342v1h-342ZM1152 564h342v1h-342ZM1152 565h342v1h-342ZM1152 566h342v1h-342ZM1152 567h342v1h-342ZM1152 568h342v1h-342ZM1152 569h342v1h-342ZM1152 570h342v1h-342ZM1152 571h342v1h-342ZM1152 572h342v1h-342ZM1152 573h342v1h-342ZM1152 574h342v1h-342ZM1152 575h342v1h-342ZM1152 576h342v1h-342ZM1152 577h342v1h-342ZM1152 578h342v1h-342ZM1152 579h342v1h-342ZM1152 580h342v1h-342ZM1152 581h342v1h-342ZM1152 582h342v1h-342ZM1152 583h342v1h-342ZM1152 584h342v1h-342ZM1152 585h342v1h-342ZM1152 586h342v1h-342ZM1152 587h342v1h-342ZM1152 588h343v1h-343ZM1152 589h343v1h-343ZM1152 590h343v1h-343ZM1152 591h343v1h-343ZM1152 592h343v1h-343ZM1152 593h343v1h-343ZM1152 594h343v1h-343ZM1152 595h343v1h-343ZM1152 596h343v1h-343ZM1152 597h343v1h-343ZM1152 598h343v1h-343ZM1152 599h343v1h-343ZM1152 600h342v1h-342ZM1152 601h342v1h-342ZM1152 602h342v1h-342ZM1152 603h342v1h-342ZM1152 604h342v1h-342ZM1152 605h342v1h-342ZM1152 606h342v1h-342ZM1152 607h342v1h-342ZM1152 608h343v1h-343ZM1152 609h343v1h-343ZM1152 610h343v1h-343ZM1152 611h343v1h-343ZM1152 612h343v1h-343ZM1152 613h343v1h-343ZM1152 614h343v1h-343ZM1152 615h343v1h-343ZM1152 616h343v1h-343ZM1152 617h343v1h-343ZM1152 618h343v1h-343ZM1152 619h343v1h-343ZM1152 620h343v1h-343ZM1152 621h343v1h-343ZM1152 622h343v1h-343ZM1152 623h343v1h-343ZM1152 624h343v1h-343ZM1152 625h343v1h-343ZM1152 626h343v1h-343ZM1152 627h343v1h-343ZM1152 628h343v1h-343ZM1152 629h343v1h-343ZM1152 630h343v1h-343ZM1152 631h343v1h-343ZM1152 632h343v1h-343ZM1152 633h343v1h-343ZM1152 634h343v1h-343ZM1152 635h343v1h-343ZM1152 636h343v1h-343ZM1152 637h343v1h-343ZM1152 638h343v1h-343ZM1152 639h343v1h-343ZM1152 640h343v1h-343ZM1152 641h343v1h-343ZM1152 642h343v1h-343ZM1152 643h343v1h-343ZM1152 644h343v1h-343ZM1152 645h343v1h-343ZM1152 646h343v1h-343ZM1152 647h343v1h-343ZM1152 648h343v1h-343ZM1152 649h343v1h-343ZM1152 650h343v1h-343ZM1152 651h343v1h-343ZM1152 652h343v1h-343ZM1152 653h343v1h-343ZM1152 654h343v1h-343ZM1152 655h343v1h-343ZM1152 656h343v1h-343ZM1152 657h343v1h-343ZM1152 658h343v1h-343ZM1152 659h343v1h-343ZM1152 660h343v1h-343ZM1152 661h343v1h-343ZM1152 662h343v1h-343ZM1152 663h343v1h-343ZM1152 664h343v1h-343ZM1152 665h343v1h-343ZM1152 666h343v1h-343ZM1152 667h343v1h-343ZM1152 668h343v1h-343ZM1152 669h343v1h-343ZM1152 670h343v1h-343ZM1152 671h343v1h-343ZM1152 672h343v1h-343ZM1152 673h343v1h-343ZM1152 674h343v1h-343ZM1152 675h343v1h-343ZM1152 676h343v1h-343ZM1152 677h343v1h-343ZM1152 678h343v1h-343ZM1152 679h343v1h-343ZM1152 680h343v1h-343ZM1152 681h343v1h-343ZM1152 682h343v1h-343ZM1152 683h343v1h-343ZM1152 684h343v1h-343ZM1152 685h343v1h-343ZM1152 686h343v1h-343ZM1152 687h343v1h-343ZM1152 688h343v1h-343ZM1152 689h343v1h-343ZM1152 690h343v1h-343ZM1152 691h343v1h-343ZM1152 692h343v1h-343ZM1152 693h343v1h-343ZM1152 694h343v1h-343ZM1152 695h343v1h-343ZM1152 696h343v1h-343ZM1152 697h343v1h-343ZM1152 698h343v1h-343ZM1152 699h343v1h-343ZM1152 700h343v1h-343ZM1152 701h343v1h-343ZM1152 702h343v1h-343ZM1152 703h343v1h-343ZM1152 704h343v1h-343ZM1152 705h343v1h-343ZM1152 706h343v1h-343ZM1152 707h343v1h-343ZM1152 708h343v1h-343ZM1152 709h343v1h-343ZM1152 710h343v1h-343ZM1152 711h343v1h-343ZM1152 712h343v1h-343ZM1152 713h343v1h-343ZM1152 714h343v1h-343ZM1152 715h343v1h-343ZM1152 716h343v1h-343ZM1152 717h343v1h-343ZM1152 718h343v1h-343ZM1152 719h343v1h-343ZM1152 720h343v1h-343ZM1152 721h343v1h-343ZM1152 722h343v1h-343ZM1152 723h343v1h-343ZM1152 724h343v1h-343ZM1152 725h343v1h-343ZM1152 726h343v1h-343ZM1152 727h343v1h-343ZM1152 728h343v1h-343ZM1152 729h343v1h-343ZM1152 730h343v1h-343ZM1153 731h342v1h-342ZM1153 732h341v1h-341ZM1153 733h341v1h-341ZM1153 734h341v1h-341ZM1154 735h340v1h-340ZM1155 736h338v1h-338ZM1155 737h338v1h-338ZM1156 738h336v1h-336ZM1157 739h334v1h-334ZM1158 740h333v1h-333ZM1159 741h331v1h-331ZM1160 742h329v1h-329ZM1161 743h327v1h-327ZM1162 744h324v1h-324ZM1164 745h321v1h-321ZM1166 746h316v1h-316ZM1168 747h312v1h-312ZM1171 748h305v1h-305ZM1240 749h83v1h-83ZM1326 749h21v1h-21ZM1359 749h78v1h-78Z",
    viewBox: [1150, 510, 346, 241],
  },
  {
    id: 10,
    path: "M1695 429h14v1h-14ZM1693 430h19v1h-19ZM1691 431h23v1h-23ZM1690 432h25v1h-25ZM1689 433h27v1h-27ZM1688 434h29v1h-29ZM1687 435h30v1h-30ZM1679 436h39v1h-39ZM1677 437h50v1h-50ZM1676 438h53v1h-53ZM1674 439h56v1h-56ZM1673 440h58v1h-58ZM1672 441h60v1h-60ZM1672 442h60v1h-60ZM1671 443h62v1h-62ZM1671 444h62v1h-62ZM1666 445h75v1h-75ZM1663 446h81v1h-81ZM1660 447h86v1h-86ZM1658 448h89v1h-89ZM1656 449h92v1h-92ZM1655 450h94v1h-94ZM1654 451h96v1h-96ZM1652 452h98v1h-98ZM1650 453h103v1h-103ZM1648 454h108v1h-108ZM1646 455h113v1h-113ZM1644 456h117v1h-117ZM1642 457h121v1h-121ZM1640 458h124v1h-124ZM1638 459h128v1h-128ZM1636 460h132v1h-132ZM1634 461h136v1h-136ZM1633 462h139v1h-139ZM1631 463h143v1h-143ZM1629 464h147v1h-147ZM1628 465h149v1h-149ZM1626 466h153v1h-153ZM1625 467h155v1h-155ZM1623 468h159v1h-159ZM1621 469h162v1h-162ZM1620 470h164v1h-164ZM1619 471h167v1h-167ZM1617 472h170v1h-170ZM1616 473h172v1h-172ZM1615 474h175v1h-175ZM1614 475h177v1h-177ZM1612 476h180v1h-180ZM1611 477h182v1h-182ZM1610 478h184v1h-184ZM1609 479h186v1h-186ZM1608 480h188v1h-188ZM1606 481h191v1h-191ZM1605 482h193v1h-193ZM1604 483h195v1h-195ZM1603 484h197v1h-197ZM1602 485h199v1h-199ZM1601 486h201v1h-201ZM1600 487h203v1h-203ZM1599 488h205v1h-205ZM1598 489h207v1h-207ZM1597 490h209v1h-209ZM1597 491h210v1h-210ZM1596 492h212v1h-212ZM1595 493h214v1h-214ZM1594 494h215v1h-215ZM1593 495h217v1h-217ZM1592 496h219v1h-219ZM1591 497h221v1h-221ZM1590 498h223v1h-223ZM1589 499h225v1h-225ZM1588 500h226v1h-226ZM1588 501h227v1h-227ZM1587 502h229v1h-229ZM1586 503h231v1h-231ZM1585 504h232v1h-232ZM1585 505h233v1h-233ZM1584 506h235v1h-235ZM1583 507h236v1h-236ZM1582 508h238v1h-238ZM1582 509h239v1h-239ZM1581 510h241v1h-241ZM1580 511h242v1h-242ZM1579 512h244v1h-244ZM1578 513h246v1h-246ZM1578 514h246v1h-246ZM1577 515h248v1h-248ZM1577 516h249v1h-249ZM1576 517h250v1h-250ZM1575 518h252v1h-252ZM1575 519h252v1h-252ZM1574 520h254v1h-254ZM1574 521h254v1h-254ZM1573 522h256v1h-256ZM1572 523h257v1h-257ZM1572 524h258v1h-258ZM1571 525h260v1h-260ZM1571 526h260v1h-260ZM1570 527h262v1h-262ZM1569 528h263v1h-263ZM1569 529h264v1h-264ZM1568 530h265v1h-265ZM1568 531h266v1h-266ZM1568 532h266v1h-266ZM1567 533h268v1h-268ZM1567 534h268v1h-268ZM1566 535h270v1h-270ZM1566 536h270v1h-270ZM1565 537h272v1h-272ZM1565 538h272v1h-272ZM1564 539h273v1h-273ZM1564 540h274v1h-274ZM1563 541h275v1h-275ZM1563 542h276v1h-276ZM1562 543h277v1h-277ZM1562 544h278v1h-278ZM1561 545h279v1h-279ZM1561 546h279v1h-279ZM1561 547h280v1h-280ZM1560 548h281v1h-281ZM1560 549h281v1h-281ZM1560 550h282v1h-282ZM1559 551h283v1h-283ZM1559 552h283v1h-283ZM1559 553h284v1h-284ZM1558 554h285v1h-285ZM1558 555h285v1h-285ZM1557 556h287v1h-287ZM1557 557h287v1h-287ZM1557 558h287v1h-287ZM1556 559h289v1h-289ZM1556 560h289v1h-289ZM1555 561h290v1h-290ZM1555 562h291v1h-291ZM1555 563h291v1h-291ZM1555 564h291v1h-291ZM1554 565h292v1h-292ZM1554 566h293v1h-293ZM1554 567h293v1h-293ZM1554 568h293v1h-293ZM1553 569h295v1h-295ZM1553 570h295v1h-295ZM1553 571h295v1h-295ZM1553 572h295v1h-295ZM1552 573h297v1h-297ZM1552 574h297v1h-297ZM1552 575h297v1h-297ZM1552 576h298v1h-298ZM1551 577h299v1h-299ZM1551 578h299v1h-299ZM1551 579h299v1h-299ZM1551 580h299v1h-299ZM1551 581h300v1h-300ZM1550 582h301v1h-301ZM1550 583h301v1h-301ZM1550 584h301v1h-301ZM1550 585h301v1h-301ZM1550 586h301v1h-301ZM1550 587h302v1h-302ZM1549 588h303v1h-303ZM1549 589h303v1h-303ZM1549 590h303v1h-303ZM1549 591h303v1h-303ZM1549 592h304v1h-304ZM1549 593h304v1h-304ZM1548 594h305v1h-305ZM1548 595h305v1h-305ZM1548 596h305v1h-305ZM1548 597h305v1h-305ZM1548 598h306v1h-306ZM1548 599h306v1h-306ZM1548 600h306v1h-306ZM1547 601h307v1h-307ZM1547 602h307v1h-307ZM1547 603h307v1h-307ZM1547 604h307v1h-307ZM1547 605h307v1h-307ZM1547 606h307v1h-307ZM1547 607h308v1h-308ZM1547 608h308v1h-308ZM1547 609h308v1h-308ZM1547 610h308v1h-308ZM1547 611h308v1h-308ZM1547 612h308v1h-308ZM1547 613h308v1h-308ZM1547 614h308v1h-308ZM1547 615h308v1h-308ZM1547 616h308v1h-308ZM1547 617h308v1h-308ZM1547 618h308v1h-308ZM1547 619h308v1h-308ZM1547 620h308v1h-308ZM1547 621h308v1h-308ZM1547 622h308v1h-308ZM1547 623h308v1h-308ZM1547 624h308v1h-308ZM1547 625h308v1h-308ZM1547 626h308v1h-308ZM1547 627h308v1h-308ZM1547 628h308v1h-308ZM1547 629h308v1h-308ZM1547 630h308v1h-308ZM1547 631h308v1h-308ZM1547 632h308v1h-308ZM1547 633h308v1h-308ZM1547 634h308v1h-308ZM1547 635h307v1h-307ZM1547 636h307v1h-307ZM1547 637h307v1h-307ZM1547 638h307v1h-307ZM1547 639h307v1h-307ZM1547 640h307v1h-307ZM1547 641h307v1h-307ZM1547 642h307v1h-307ZM1547 643h307v1h-307ZM1547 644h307v1h-307ZM1547 645h307v1h-307ZM1547 646h307v1h-307ZM1548 647h305v1h-305ZM1548 648h305v1h-305ZM1548 649h305v1h-305ZM1548 650h305v1h-305ZM1548 651h305v1h-305ZM1548 652h305v1h-305ZM1548 653h305v1h-305ZM1549 654h303v1h-303ZM1549 655h303v1h-303ZM1549 656h303v1h-303ZM1549 657h303v1h-303ZM1549 658h303v1h-303ZM1549 659h303v1h-303ZM1550 660h301v1h-301ZM1550 661h301v1h-301ZM1550 662h301v1h-301ZM1550 663h301v1h-301ZM1550 664h301v1h-301ZM1550 665h300v1h-300ZM1550 666h300v1h-300ZM1551 667h299v1h-299ZM1551 668h299v1h-299ZM1551 669h299v1h-299ZM1551 670h298v1h-298ZM1551 671h298v1h-298ZM1552 672h297v1h-297ZM1552 673h297v1h-297ZM1552 674h296v1h-296ZM1553 675h295v1h-295ZM1553 676h295v1h-295ZM1553 677h294v1h-294ZM1553 678h294v1h-294ZM1554 679h293v1h-293ZM1554 680h293v1h-293ZM1554 681h292v1h-292ZM1554 682h292v1h-292ZM1555 683h291v1h-291ZM1555 684h291v1h-291ZM1555 685h290v1h-290ZM1556 686h289v1h-289ZM1556 687h289v1h-289ZM1556 688h288v1h-288ZM1557 689h287v1h-287ZM1557 690h287v1h-287ZM1557 691h286v1h-286ZM1558 692h285v1h-285ZM1558 693h285v1h-285ZM1559 694h283v1h-283ZM1559 695h283v1h-283ZM1559 696h283v1h-283ZM1560 697h281v1h-281ZM1560 698h281v1h-281ZM1561 699h280v1h-280ZM1561 700h279v1h-279ZM1561 701h279v1h-279ZM1562 702h278v1h-278ZM1562 703h277v1h-277ZM1563 704h276v1h-276ZM1563 705h275v1h-275ZM1564 706h274v1h-274ZM1564 707h273v1h-273ZM1565 708h272v1h-272ZM1565 709h272v1h-272ZM1566 710h270v1h-270ZM1566 711h270v1h-270ZM1566 712h269v1h-269ZM1567 713h268v1h-268ZM1567 714h267v1h-267ZM1568 715h265v1h-265ZM1568 716h265v1h-265ZM1569 717h263v1h-263ZM1569 718h263v1h-263ZM1570 719h261v1h-261ZM1570 720h260v1h-260ZM1571 721h259v1h-259ZM1572 722h257v1h-257ZM1572 723h257v1h-257ZM1573 724h255v1h-255ZM1574 725h253v1h-253ZM1574 726h253v1h-253ZM1575 727h251v1h-251ZM1575 728h251v1h-251ZM1576 729h249v1h-249ZM1577 730h247v1h-247ZM1577 731h247v1h-247ZM1578 732h245v1h-245ZM1579 733h243v1h-243ZM1579 734h243v1h-243ZM1580 735h241v1h-241ZM1581 736h239v1h-239ZM1581 737h239v1h-239ZM1582 738h237v1h-237ZM1583 739h235v1h-235ZM1584 740h233v1h-233ZM1585 741h232v1h-232ZM1585 742h231v1h-231ZM1586 743h229v1h-229ZM1587 744h227v1h-227ZM1587 745h226v1h-226ZM1588 746h225v1h-225ZM1589 747h223v1h-223ZM1590 748h221v1h-221ZM1590 749h220v1h-220ZM1591 750h218v1h-218ZM1592 751h216v1h-216ZM1593 752h214v1h-214ZM1594 753h212v1h-212ZM1595 754h210v1h-210ZM1596 755h208v1h-208ZM1597 756h207v1h-207ZM1598 757h205v1h-205ZM1598 758h204v1h-204ZM1599 759h202v1h-202ZM1600 760h200v1h-200ZM1601 761h198v1h-198ZM1602 762h196v1h-196ZM1603 763h194v1h-194ZM1604 764h192v1h-192ZM1605 765h190v1h-190ZM1607 766h187v1h-187ZM1608 767h184v1h-184ZM1609 768h182v1h-182ZM1610 769h180v1h-180ZM1611 770h178v1h-178ZM1613 771h174v1h-174ZM1614 772h172v1h-172ZM1615 773h170v1h-170ZM1616 774h167v1h-167ZM1618 775h164v1h-164ZM1619 776h162v1h-162ZM1621 777h158v1h-158ZM1622 778h156v1h-156ZM1623 779h153v1h-153ZM1625 780h150v1h-150ZM1626 781h147v1h-147ZM1628 782h143v1h-143ZM1630 783h140v1h-140ZM1631 784h137v1h-137ZM1633 785h133v1h-133ZM1635 786h129v1h-129ZM1637 787h125v1h-125ZM1639 788h121v1h-121ZM1642 789h116v1h-116ZM1644 790h112v1h-112ZM1646 791h108v1h-108ZM1648 792h103v1h-103ZM1651 793h97v1h-97ZM1654 794h92v1h-92ZM1657 795h86v1h-86ZM1660 796h80v1h-80ZM1664 797h72v1h-72ZM1668 798h65v1h-65ZM1673 799h56v1h-56ZM1680 800h39v1h-39Z",
    viewBox: [1546, 428, 310, 374],
  },
];

;
/* js/data/clues.js */
"use strict";

// Согласованные тексты и независимые идентификаторы бирок
window.ChestReviewData = {
  locked: {
    title: "Ещё один подарок",
    text: "В шкатулке есть ещё один подарок. Соберите пять бирок в комнате — и можно открывать.",
  },
  ready: { title: "Все бирки найдены", text: "Осталось открыть шкатулку." },
  found: [
    {
      title: "Первая нашлась!",
      text: "Одна бирка уже у вас. В комнате спрятаны ещё четыре — найдите их, чтобы открыть подарок в шкатулке.",
    },
    {
      title: "Ещё одна нашлась",
      text: "У вас уже две бирки. Продолжайте осматривать комнату: осталось найти ещё три, и можно будет открыть шкатулку.",
    },
    {
      title: "Ещё одна нашлась",
      text: "Больше половины бирок уже собрано. Найдите оставшиеся две — они тоже где-то здесь, среди вещей в комнате.",
    },
    {
      title: "Почти всё",
      text: "Осталась последняя бирка. Найдите её — и можно будет заглянуть в шкатулку за подарком.",
    },
    { title: "Все бирки найдены", text: "Теперь можно открыть шкатулку." },
  ],
  clues: [
    { id: "books-reindeer", symbol: "reindeer", title: "Олень" },
    { id: "branch-tree", symbol: "tree", title: "Ёлка" },
    { id: "drawer-heart", symbol: "heart", title: "Сердце" },
    { id: "light-gift-bell", symbol: "bell", title: "Колокольчик" },
    { id: "dark-gift-glasses", symbol: "glasses", title: "Два бокала" },
  ],
};

;
/* js/data/days.js */
"use strict";
// Каталог десяти дней; день 8 подключён к общей сборке.
window.AdventDays = [
  {
    "number": 1,
    "id": "reindeer-run",
    "title": "Олень, тормози!",
    "action": "Играть",
    "module": "day-01",
    "previewModule": "gift-preview",
    "gift": 1
  },
  {
    "number": 2,
    "id": "mandarins",
    "title": "Найди мандарины",
    "action": "Играть",
    "module": "day-02",
    "previewModule": "gift-preview",
    "gift": 2
  },
  {
    "number": 3,
    "id": "backgrounds",
    "title": "Новогодние фоны",
    "action": "Галерея",
    "module": "day-03",
    "previewModule": "gift-preview",
    "gift": 3
  },
  {
    "number": 4,
    "id": "facts",
    "title": "Правда или выдумка",
    "action": "Играть",
    "module": "day-04",
    "previewModule": "gift-preview",
    "gift": 4
  },
  {
    "number": 5,
    "id": "snowflakes",
    "title": "Снежинки",
    "action": "Открыть",
    "module": "day-05",
    "previewModule": "gift-preview",
    "gift": 5
  },
  {
    "number": 6,
    "id": "films",
    "title": "Угадай фильм",
    "action": "Играть",
    "module": "day-06",
    "previewModule": "gift-preview",
    "gift": 6
  },
  {
    "number": 7,
    "id": "cookies",
    "title": "Имбирное печенье",
    "action": "Открыть",
    "module": "day-07",
    "downloadService": "Day07Download",
    "previewModule": "gift-preview",
    "gift": 7
  },
  {
    "number": 8,
    "id": "salad",
    "title": "Какой вы новогодний салат?",
    "action": "Играть",
    "module": "day-08",
    "previewModule": "gift-preview",
    "gift": 8
  },
  {
    "number": 9,
    "id": "songs",
    "title": "Угадай песню",
    "action": "Играть",
    "module": "day-09",
    "previewModule": "gift-preview",
    "gift": 9
  },
  {
    "number": 10,
    "id": "avatar",
    "title": "Отпускная аватарка",
    "action": "Редактор",
    "module": "day-10",
    "previewModule": "gift-preview",
    "gift": 10
  }
];
// Бонус шкатулки отдельно от десяти дней; текущий Excel содержит пример отметок.
window.AdventBonus = {
  id: "flowering-january",
  title: "Цветущий январь",
  download: "assets/downloads/Трекер привычек.xlsx",
  status: "available",
};

;
/* js/state.js */
"use strict";
(() => {
  // Единственное постоянное состояние; декоративные фазы сюда не попадают.
  const key = "winter-advent.state",
    version = 1;
  const knownDays = new Set(AdventDays.map((d) => d.id));
  const knownClues = new Set(ChestReviewData.clues.map((c) => c.id));
  const defaults = () => ({
    schemaVersion: version,
    contentVersion: 39,
    welcomeSeen: false,
    openedDoorIds: [],
    collectedIds: [],
    foundClueIds: [],
    chestOpened: false,
    settings: { sound: true, snow: true, light: false, motion: false },
  });
  let state = defaults(),
    storageAvailable = true,
    notice = "",
    readOnly = false;
  const unique = (value, valid) =>
    Array.isArray(value) ? [...new Set(value.filter(valid))] : [];
  function normalize(raw) {
    const result = defaults();
    if (!raw || typeof raw !== "object") return result;
    result.welcomeSeen = raw.welcomeSeen === true;
    result.openedDoorIds = unique(
      raw.openedDoorIds,
      (n) => Number.isInteger(n) && n >= 1 && n <= 10,
    );
    result.collectedIds = unique(raw.collectedIds, (id) => knownDays.has(id));
    result.foundClueIds = unique(raw.foundClueIds, (id) => knownClues.has(id));
    result.chestOpened =
      raw.chestOpened === true && result.foundClueIds.length === 5;
    for (const name of Object.keys(result.settings))
      if (typeof raw.settings?.[name] === "boolean")
        result.settings[name] = raw.settings[name];
    for (const id of result.collectedIds) {
      const n = AdventDays.find((d) => d.id === id).number;
      if (!result.openedDoorIds.includes(n)) result.openedDoorIds.push(n);
    }
    return result;
  }
  // Неверный JSON сохраняется резервно, неизвестная новая схема не перезаписывается.
  try {
    const text = AdventStorage.getItem(key);
    if (text) {
      try {
        const raw = JSON.parse(text);
        if (raw.schemaVersion !== version) {
          readOnly = true;
          notice =
            "Сохранение создано другой версией. В этой вкладке можно продолжить без его перезаписи.";
        } else state = normalize(raw);
      } catch {
        let backedUp = false;
        try {
          AdventStorage.setItem(key + ".invalid-backup", text);
          backedUp = true;
        } catch {
          storageAvailable = false;
        }
        notice = backedUp
          ? "Не получилось прочитать сохранение. Можно продолжить с начала; прежние данные сохранены отдельно."
          : "Не получилось прочитать сохранение или сохранить его копию. В этой вкладке можно продолжить с начала; исходная запись не изменена.";
      }
    }
  } catch {
    storageAvailable = false;
    notice =
      "Не получается сохранить прогресс в этом браузере. В этой вкладке всё продолжит работать.";
  }
  const listeners = new Set();
  function commit(change) {
    change(state);
    state = normalize(state);
    if (storageAvailable && !readOnly) {
      try {
        AdventStorage.setItem(key, JSON.stringify(state));
      } catch {
        storageAvailable = false;
        notice =
          "Не получается сохранить прогресс в этом браузере. В этой вкладке всё продолжит работать.";
      }
    }
    for (const fn of listeners) fn(state);
  }
  window.AdventState = {
    key,
    get: () => structuredClone(state),
    status: () => ({ storageAvailable, notice: window.AdventSCORM?.notice() || notice, readOnly }),
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    enter() {
      commit((s) => {
        s.welcomeSeen = true;
      });
    },
    openDoor(n) {
      if (!Number.isInteger(n) || n < 1 || n > 10) return;
      commit((s) => {
        if (!s.openedDoorIds.includes(n)) s.openedDoorIds.push(n);
      });
    },
    collect(id) {
      if (!knownDays.has(id)) return false;
      const first = !state.collectedIds.includes(id);
      if (first) commit((s) => s.collectedIds.push(id));
      return first;
    },
    clue(id) {
      if (!knownClues.has(id) || state.foundClueIds.includes(id)) return false;
      commit((s) => s.foundClueIds.push(id));
      return true;
    },
    chest() {
      if (state.foundClueIds.length === 5)
        commit((s) => {
          s.chestOpened = true;
        });
    },
    setting(name, value) {
      if (name in state.settings)
        commit((s) => {
          s.settings[name] = Boolean(value);
        });
    },
  };
})();

;
/* js/registry.js */
"use strict";
// Реестр подключает только изготовленные модули. Каталог не запускает файл сам.
window.AdventActivities = (() => {
  const modules = new Map();
  let active = null,
    context = null,
    paused = false;
  return {
    register(key, module) {
      if (modules.has(key)) throw new Error("Повторный модуль: " + key);
      for (const method of ["open", "pause", "close", "restart"])
        if (typeof module[method] !== "function")
          throw new Error("Нет точки " + method);
      modules.set(key, module);
      const saved = window.AdventSCORM?.activity(key);
      if (saved != null) module.scormRestore?.(saved);
    },
    open(day, value) {
      active?.close();
      active = modules.get(day.module) || modules.get(day.previewModule);
      // День1 получает рекорд, день4 — отдельную попытку; состояние комнаты сохраняется.
      context = day.module === "day-01"
        ? { ...value, services: { ...value.services, state: AdventDay01Services.state() } }
        : day.module === "day-04"
          ? { ...value, services: { ...value.services, attempt: AdventDay04Store } }
          : day.module === "day-09"
            ? { ...value, services: { ...value.services, attempt: AdventDay09Store } }
            : value;
      paused = false;
      active?.open(context);
    },
    pause() {
      if (active && !paused) {
        active.pause();
        paused = true;
      }
    },
    resume() {
      if (active && paused) {
        paused = false;
        active.open({ ...context, resume: true });
      }
    },
    close() {
      active?.close();
      active = null;
      context = null;
      paused = false;
    },
    restart() {
      active?.restart();
    },
    // Только компактное состояние заданий; фото, звук, снег и DOM сюда не попадают.
    scormSnapshot: () => Object.fromEntries([...modules].flatMap(([key, module]) => {
      const value = module.scormSnapshot?.();
      return value == null ? [] : [[key, value]];
    })),
    keys: () => [...modules.keys()],
  };
})();

;
/* js/data/media.js */
"use strict";
// Выбранные записи. Музыка зациклена на 22%, кот — один короткий отклик.
window.AdventAudio = {
  record: "assets/audio/music.mp3",
  purr: "assets/audio/cat-purr-sleepy.mp3",
  music: { file: "assets/audio/music.mp3", volume: 0.22, loop: true },
  cat: { file: "assets/audio/cat-purr-sleepy.mp3", volume: 0.6, loop: false },
  status: "ready",
};

;
/* js/data/music-map.js */
// Исходная дорожка 44,1 кГц. 576 отсчётов задержки кодера, 529 декодера, 47 остатка.
window.MusicMap = [{"from":357,"to":180914,"skip":1105,"samples":662447},{"from":177154,"to":361473,"skip":13824,"samples":663552},{"from":357712,"to":542031,"skip":13824,"samples":663552},{"from":538270,"to":722589,"skip":13824,"samples":663552},{"from":718829,"to":903148,"skip":13824,"samples":663552},{"from":899387,"to":1083706,"skip":13824,"samples":663552},{"from":1079946,"to":1264265,"skip":13824,"samples":663552},{"from":1260504,"to":1444823,"skip":13824,"samples":663552},{"from":1441062,"to":1625381,"skip":13824,"samples":663552},{"from":1621621,"to":1805940,"skip":13824,"samples":663552},{"from":1802179,"to":1986498,"skip":13824,"samples":663552},{"from":1982737,"to":2167056,"skip":13824,"samples":663552},{"from":2163296,"to":2347615,"skip":13824,"samples":663552},{"from":2343854,"to":2528173,"skip":13824,"samples":663552},{"from":2524413,"to":2708732,"skip":13824,"samples":663552},{"from":2704971,"to":2889290,"skip":13824,"samples":663552},{"from":2885529,"to":3069848,"skip":13824,"samples":663552},{"from":3066088,"to":3250407,"skip":13824,"samples":663552},{"from":3246646,"to":3430965,"skip":13824,"samples":663552},{"from":3427204,"to":3611523,"skip":13824,"samples":663552},{"from":3607763,"to":3792082,"skip":13824,"samples":663552},{"from":3788321,"to":3972640,"skip":13824,"samples":663552},{"from":3968879,"to":4153198,"skip":13824,"samples":663552},{"from":4149438,"to":4333757,"skip":13824,"samples":663552},{"from":4329996,"to":4514315,"skip":13824,"samples":663552},{"from":4510555,"to":4694874,"skip":13824,"samples":663552},{"from":4691113,"to":4875432,"skip":13824,"samples":663552},{"from":4871671,"to":5055990,"skip":13824,"samples":663552},{"from":5052230,"to":5236549,"skip":13824,"samples":663552},{"from":5232788,"to":5417107,"skip":13824,"samples":663552},{"from":5413346,"to":5597665,"skip":13824,"samples":663552},{"from":5593905,"to":5778224,"skip":13824,"samples":663552},{"from":5774463,"to":5958782,"skip":13824,"samples":663552},{"from":5955022,"to":6139341,"skip":13824,"samples":663552},{"from":6135580,"to":6319899,"skip":13824,"samples":663552},{"from":6316138,"to":6500457,"skip":13824,"samples":663552},{"from":6496697,"to":6681016,"skip":13824,"samples":663552},{"from":6677255,"to":6861574,"skip":13824,"samples":663552},{"from":6857813,"to":6878188,"skip":13824,"samples":61009}];

;
/* js/room-sound.js */
"use strict";
// Сетевая пластинка. Читаем небольшой законченный участок исходного MP3 и
// планируем стык по времени AudioContext. Элемент audio с бесконечным буфером
// не нужен. Локальный запуск продолжает пользоваться самим MP3.
window.RoomSound = (() => {
  const Context = window.AudioContext || window.webkitAudioContext;
  const online = /^https?:$/.test(location.protocol);
  const chunks = MusicMap, rate = 44100;
  let context, previous, full;
  const bytes = new Map();
  const url = AdventAudio.music.file;
  const duration = chunks.reduce((t, c) => t + c.samples, 0) / rate;
  function unlock() {
    if (!online || !Context || context === false) return;
    try {
      context ||= new Context();
      if (context.state !== "running") context.resume().catch(() => {});
    } catch { context = false; }
  }
  // Браузер может сохранить полные блоки в CacheStorage. Не пишем туда
  // оборванные ответы и не требуем доступности дискового кеша.
  async function read(index, signal) {
    const {from,to} = chunks[index];
    if (bytes.has(index)) return bytes.get(index);
    if (full) return full.slice(from,to+1);
    const key = new URL(url,location.href);
    key.search = "?clip=144-"+from+"-"+to;
    let cache, data;
    try {
      cache = await caches.open("room-mp3-"+new URL(".",location.href).pathname);
      data = await (await cache.match(key))?.arrayBuffer();
    } catch {}
    if (data?.byteLength !== to-from+1) {
      let response;
      for (let attempt=0;attempt<2;attempt++) {
        try {
          response = await fetch(url,{headers:{Range:"bytes="+from+"-"+to},signal,priority:"low"});
          if (!response.ok) throw Error("music "+response.status);
          data = await response.arrayBuffer();
          break;
        } catch(error) {
          if(signal.aborted || attempt || response?.status===404)throw error;
          await new Promise(resolve=>setTimeout(resolve,250));
        }
      }
      if (response.status === 200 && data.byteLength === chunks.at(-1).to+1) {
        full = data;
        return full.slice(from,to+1);
      }
      if (data.byteLength !== to-from+1) throw Error("Incomplete music");
      cache?.put(key,new Response(data)).catch(()=>{});
    }
    bytes.set(index, data);
    return data;
  }
  async function decode(index, signal) {
    if (previous?.index === index) return previous.buffer;
    const data = await read(index,signal);
    if (signal.aborted) throw signal.reason;
    const buffer = await context.decodeAudioData(data.slice(0));
    if (buffer.duration + .001 < (chunks[index].skip+chunks[index].samples)/rate)
      throw Error("Unexpected MP3 duration");
    return buffer;
  }
  function create(config, notify) {
    const gain = context.createGain();
    gain.gain.value = config.volume;
    gain.connect(context.destination);
    let controller, timer, paused = true, offset = 0, cursor = 0, serial = 0;
    const queue = [];
    function position() {
      const current = queue.filter(e => e.at <= context.currentTime).at(-1);
      return current ? {index:current.index, seconds:Math.min(chunks[current.index].samples/rate,
        current.offset + context.currentTime-current.at)} : {index:cursor,seconds:offset};
    }
    function pause() {
      serial++;
      if (paused) return;
      const pos = position();
      cursor = pos.index;
      offset = pos.seconds;
      const active = queue.find(item => item.index === cursor);
      if (active) previous = {index:cursor,buffer:active.source.buffer};
      paused = true;
      clearTimeout(timer);
      controller?.abort();
      for(const item of queue.splice(0)) { item.source.stop(); item.source.disconnect(); }
    }
    async function schedule(index, start, when, signal) {
      const timeout = setTimeout(()=>{if(!signal.aborted)controller.abort()},30000);
      let buffer;
      try { buffer = await decode(index,signal); } finally { clearTimeout(timeout); }
      if (paused || signal.aborted) throw new DOMException("Stopped","AbortError");
      const chunk = chunks[index];
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(gain);
      const at = Math.max(context.currentTime + .015, when);
      const length = chunk.samples/rate-start;
      queue.push({source,at,index,offset:start});
      source.onended = () => {
        const i = queue.findIndex(item=>item.source===source);
        if(i>=0) {
          queue.splice(i,1);
          cursor = (index+1)%chunks.length;
          offset = 0;
        }
        source.disconnect();
      };
      source.start(at, chunk.skip/rate + start, length);
      // Не скачиваем остаток записи, если пользователь сразу открывает игру.
      const end = at + length;
      timer = setTimeout(function ahead(){
        if (paused || signal.aborted) return;
        if (context.currentTime + 5 < end) { timer=setTimeout(ahead,500); return; }
        schedule((index+1)%chunks.length,0,end,signal).catch(()=>{
          if(controller.signal===signal&&!paused){pause();notify()}
        });
      }, Math.max(0,(end-context.currentTime-5)*1000));
    }
    return {
      get paused(){return paused}, get ended(){return false},
      get currentTime(){
        const p = position();
        return chunks.slice(0,p.index).reduce((t,c)=>t+c.samples,0)/rate + p.seconds;
      },
      loop:config.loop, volume:config.volume, duration, pause,
      async play(){
        const call=++serial;
        unlock();
        if (context.state !== "running") {
          await Promise.race([context.resume(),new Promise(resolve=>setTimeout(resolve,550))]);
          if (context.state !== "running") throw new DOMException("Tap to play","NotAllowedError");
        }
        if (serial!==call || !paused) return;
        if (chunks[cursor].samples/rate-offset < .002) {cursor=(cursor+1)%chunks.length;offset=0}
        paused = false;
        const token = controller = new AbortController();
        try { await schedule(cursor,offset,0,token.signal); }
        catch(e){ if(controller===token)pause(); throw e; }
      }
    };
  }
  return {unlock, create, available:()=>!!context};
})();

;
/* js/media.js */
"use strict";
// Два постоянных канала: мурлыканье поверх музыки, без копий при повторных кликах.
window.AdventMedia = (() => {
  let active = false,
    sound = true,
    purrActive = false;
  // Один общий канал фрагментов дня9, без накопления Audio при повторных входах.
  let fragment = null;
  const channels = {
    music: {
      config: AdventAudio.music,
      wanted: true,
      audio: null,
      pending: null,
      serial: 0,
      blocked: false,
      controller: null,
    },
    purr: {
      config: AdventAudio.cat,
      wanted: false,
      audio: null,
      pending: null,
      serial: 0,
      blocked: false,
      controller: null,
    },
  };
  const desired = (channel) =>
    (channel === channels.purr ? purrActive : active) &&
    sound &&
    channel.wanted;
  function prepare(channel, kind) {
    if (channel.audio) return channel.audio;
    if (kind === "music") {
      RoomSound.unlock();
      if (RoomSound.available()) {
        channel.buffered = true;
        return channel.audio = RoomSound.create(channel.config, () => {
          channel.blocked = true;
          dispatchEvent(new CustomEvent("advent:audio-error",{detail:{kind}}));
        });
      }
    }
    const audio = new Audio();
    audio.preload = "none";
    // Фоновую музыку браузер читает по мере воспроизведения. Канал фрагментов
    // викторины и короткое мурлыканье сохраняют свой режим работы.
    if (kind === "music" || location.protocol === "file:") audio.src = channel.config.file;
    audio.volume = channel.config.volume;
    audio.loop = channel.config.loop;
    if (kind === "purr")
      audio.addEventListener("ended", () => {
        channel.wanted = false;
      });
    channel.audio = audio;
    return audio;
  }
  function stop(channel) {
    if (!channel.audio) return;
    if (channel.pending || !channel.audio.paused) {
      channel.serial++;
      channel.controller?.abort();
      channel.controller = null;
      channel.audio.pause();
      channel.pending = null;
    }
  }
  let roomReady = false, interacted = false;
  function sync() {
    for (const [kind, channel] of Object.entries(channels)) {
      if (!desired(channel)) {
        stop(channel);
        continue;
      }
      // При прямом входе телефон не скачивает трек до первого жеста.
      if (kind === "music" && (!roomReady ||
          (!interacted && RoomMedia.profile().tier === "small"))) continue;
      const audio = prepare(channel, kind);
      if (!audio.paused || channel.pending || channel.blocked) continue;
      const serial = ++channel.serial;
      const controller = channel.controller = new AbortController();
      let timeout;
      const touch = () => { clearTimeout(timeout); timeout = setTimeout(() => controller.abort(), 60000); };
      touch();
      channel.pending = Promise.resolve(channel.buffered || audio.src || AdventLoad.audioURL(channel.config.file, controller.signal, touch))
        .then(src => {
          if (serial !== channel.serial || !desired(channel)) return false;
          if (!channel.buffered && !audio.src) audio.src = src;
          return audio.play();
        })
        .then(() => {
          if (serial === channel.serial && !desired(channel)) audio.pause();
          return true;
        })
        .catch((error) => {
          if (serial === channel.serial && error.name === "NotAllowedError") {
            channel.blocked = true;
          } else if (serial === channel.serial) {
            channel.blocked = true;
            dispatchEvent(
              new CustomEvent("advent:audio-error", { detail: { kind } }),
            );
          }
          return false;
        })
        .finally(() => {
          clearTimeout(timeout);
          if (serial === channel.serial) { channel.pending = null; channel.controller = null; }
        });
    }
  }
  return {
    fragment() {
      if (!fragment) { fragment = new Audio(); fragment.preload = "none"; }
      return fragment;
    },
    releaseFragment() {
      if (!fragment) return;
      fragment.pause(); fragment.removeAttribute("src"); fragment.load();
    },
    configure(value) {
      active = value.active;
      if (active && fragment) fragment.pause();
      purrActive = value.purrActive;
      sound = value.sound;
      sync();
    },
    music(on) {
      channels.music.wanted = on;
      channels.music.blocked = false;
      if (on) this.unlock();
      else sync();
    },
    purr() {
      if (!purrActive || !sound) return;
      const channel = channels.purr;
      channel.wanted = true;
      channel.blocked = false;
      // Повторный клик перезапускает тот же короткий файл, не создаёт второй голос.
      if (channel.audio) channel.audio.currentTime = 0;
      sync();
    },
    // Общая служба для будущих модулей, без неявного запуска музыки.
    play(file) {
      if (file === AdventAudio.record) this.music(true);
      else if (file === AdventAudio.purr) this.purr();
      else return Promise.resolve(false);
      const channel =
        file === AdventAudio.record ? channels.music : channels.purr;
      return (
        channel.pending ||
        Promise.resolve(
          Boolean(
            channel.audio && !channel.audio.paused && !channel.audio.ended,
          ),
        )
      );
    },
    pause() {
      active = false;
      purrActive = false;
      sync();
    },
    allowMusic() { roomReady = true; sync(); },
    unlock() {
      interacted = true;
      if(sound && (active || !roomReady || channels.music.buffered)) RoomSound.unlock();
      // Повтор play выполняется внутри жеста, даже если первый отказ ещё ожидается.
      for (const c of Object.values(channels)) {
        if (!desired(c) || !c.audio?.paused) continue;
        stop(c);
        c.blocked = false;
      }
      sync();
    },
    snapshot: () => ({
      active,
      purrActive,
      sound,
      channels: Object.fromEntries(
        Object.entries(channels).map(([kind, c]) => [
          kind,
          {
            wanted: c.wanted,
            blocked: c.blocked,
            loaded: Boolean(c.audio),
            playing: Boolean(c.audio && !c.audio.paused && !c.audio.ended),
            time: c.audio?.currentTime || 0,
            duration: Number.isFinite(c.audio?.duration)
              ? c.audio.duration
              : null,
            loop: c.audio?.loop ?? c.config.loop,
            volume: c.audio?.volume ?? c.config.volume,
            error: c.audio?.error?.code || null,
          },
        ]),
      ),
    }),
  };
})();

;
/* js/gift-art.js */
"use strict";
// Подарок из прозрачного атласа изолирован собственным точным контуром.
window.AdventGiftArt = (() => {
  let serial = 0;
  const NS = "http://www.w3.org/2000/svg";
  function make(number, cls = "") {
    const item = GIFT_STATE_ITEMS[number - 1],
      mask = GIFT_STATE_CLIPS[number - 1],
      id = "standalone-gift-" + ++serial;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", mask.viewBox.join(" "));
    svg.setAttribute("class", cls);
    svg.setAttribute("aria-hidden", "true");
    const defs = document.createElementNS(NS, "defs"),
      clip = document.createElementNS(NS, "clipPath"),
      path = document.createElementNS(NS, "path"),
      image = document.createElementNS(NS, "image");
    clip.id = id;
    path.setAttribute("d", mask.path);
    clip.append(path);
    defs.append(clip);
    image.setAttribute("href", AdventLoad.imageURL("assets/gifts-atlas.webp"));
    image.setAttribute("width", 1890);
    image.setAttribute("height", 832);
    image.setAttribute("clip-path", "url(#" + id + ")");
    svg.append(defs, image);
    svg.dataset.giftNumber = number;
    return svg;
  }
  return { make };
})();

;
/* js/data/displays.js */
"use strict";
// Сгенерировано tools/variants.cjs
window.DisplayAssets = {
  "sizes": {
    "assets/layers/base.webp": {
      "large": "assets/displays/large/layers/base.webp"
    },
    "assets/layers/book.webp": {
      "large": "assets/displays/large/layers/book.webp"
    },
    "assets/layers/cat-eyes.webp": {
      "large": "assets/displays/large/layers/cat-eyes.webp"
    },
    "assets/layers/cat.webp": {
      "large": "assets/displays/large/layers/cat.webp"
    },
    "assets/layers/chest-body.webp": {
      "large": "assets/displays/large/layers/chest-body.webp"
    },
    "assets/layers/chest-lid.webp": {
      "large": "assets/displays/large/layers/chest-lid.webp"
    },
    "assets/layers/chest-open-lid.webp": {
      "large": "assets/displays/large/layers/chest-open-lid.webp"
    },
    "assets/layers/chest-tray.webp": {
      "large": "assets/displays/large/layers/chest-tray.webp"
    },
    "assets/layers/door-back-green.webp": {
      "large": "assets/displays/large/layers/door-back-green.webp"
    },
    "assets/layers/door-back-red.webp": {
      "large": "assets/displays/large/layers/door-back-red.webp"
    },
    "assets/layers/door-front-green.webp": {
      "large": "assets/displays/large/layers/door-front-green.webp"
    },
    "assets/layers/door-front-red.webp": {
      "large": "assets/displays/large/layers/door-front-red.webp"
    },
    "assets/layers/flame.webp": {
      "large": "assets/displays/large/layers/flame.webp"
    },
    "assets/layers/giftbox-dark.webp": {
      "large": "assets/displays/large/layers/giftbox-dark.webp"
    },
    "assets/layers/giftbox-light.webp": {
      "large": "assets/displays/large/layers/giftbox-light.webp"
    },
    "assets/layers/house.webp": {
      "large": "assets/displays/large/layers/house.webp"
    },
    "assets/layers/interior-portrait.webp": {
      "large": "assets/displays/large/layers/interior-portrait.webp"
    },
    "assets/layers/interior-wide.webp": {
      "large": "assets/displays/large/layers/interior-wide.webp"
    },
    "assets/layers/niche.webp": {
      "large": "assets/displays/large/layers/niche.webp"
    },
    "assets/layers/settings.webp": {
      "large": "assets/displays/large/layers/settings.webp"
    },
    "assets/layers/stand.webp": {
      "large": "assets/displays/large/layers/stand.webp"
    },
    "assets/layers/tag-bell.webp": {
      "large": "assets/displays/large/layers/tag-bell.webp"
    },
    "assets/layers/tag-glasses.webp": {
      "large": "assets/displays/large/layers/tag-glasses.webp"
    },
    "assets/layers/tag-heart.webp": {
      "large": "assets/displays/large/layers/tag-heart.webp"
    },
    "assets/layers/tag-reindeer.webp": {
      "large": "assets/displays/large/layers/tag-reindeer.webp"
    },
    "assets/layers/tag-tree.webp": {
      "large": "assets/displays/large/layers/tag-tree.webp"
    },
    "assets/layers/tonearm.webp": {
      "large": "assets/displays/large/layers/tonearm.webp"
    },
    "assets/layers/tree.webp": {
      "large": "assets/displays/large/layers/tree.webp"
    },
    "assets/layers/window-frame.webp": {
      "large": "assets/displays/large/layers/window-frame.webp"
    },
    "assets/layers/window-landscape.webp": {
      "small": "assets/displays/small/layers/window-landscape.webp",
      "large": "assets/displays/large/layers/window-landscape.webp"
    },
    "assets/layers/window-frost.webp": {
      "small": "assets/displays/small/layers/window-frost.webp",
      "large": "assets/displays/large/layers/window-frost.webp"
    },
    "assets/images/clean-background.webp": {
      "large": "assets/displays/large/images/clean-background.webp"
    },
    "assets/images/room-proof.jpg": {
      "small": "assets/displays/small/images/room-proof.webp"
    },
    "assets/scene/office-portrait.webp": {
      "small": "assets/displays/small/scene/office-portrait.webp"
    },
    "assets/images/day-04/reference-scene-07.webp": {
      "small": "assets/displays/small/images/day-04/reference-scene-07.webp"
    },
    "assets/images/day-04/result-traditions-14.webp": {
      "small": "assets/displays/small/images/day-04/result-traditions-14.webp"
    },
    "assets/images/day-04/full-13/01-sauna.webp": {
      "small": "assets/displays/small/images/day-04/full-13/01-sauna.webp"
    },
    "assets/images/day-04/full-13/02-colombia.webp": {
      "small": "assets/displays/small/images/day-04/full-13/02-colombia.webp"
    },
    "assets/images/day-04/full-13/03-spain.webp": {
      "small": "assets/displays/small/images/day-04/full-13/03-spain.webp"
    },
    "assets/images/day-04/full-13/04-vasilopita.webp": {
      "small": "assets/displays/small/images/day-04/full-13/04-vasilopita.webp"
    },
    "assets/images/day-04/full-13/05-department-store.webp": {
      "small": "assets/displays/small/images/day-04/full-13/05-department-store.webp"
    },
    "assets/images/day-04/full-13/07-old-new-year-v2.webp": {
      "small": "assets/displays/small/images/day-04/full-13/07-old-new-year-v2.webp"
    },
    "assets/images/day-04/full-13/08-tio.webp": {
      "small": "assets/displays/small/images/day-04/full-13/08-tio.webp"
    },
    "assets/images/day-04/full-13/09-krampus.webp": {
      "small": "assets/displays/small/images/day-04/full-13/09-krampus.webp"
    },
    "assets/images/day-04/full-13/10-christmas-tree-v3.webp": {
      "small": "assets/displays/small/images/day-04/full-13/10-christmas-tree-v3.webp"
    },
    "assets/images/day-05/snowflakes-background.webp": {
      "small": "assets/displays/small/images/day-05/snowflakes-background.webp"
    },
    "assets/images/day-08/design-options/abstract-salad-transparent.webp": {
      "small": "assets/displays/small/images/day-08/design-options/abstract-salad-transparent.webp"
    },
    "assets/images/day-08/integrated-results/A.webp": {
      "small": "assets/displays/small/images/day-08/integrated-results/A.webp"
    },
    "assets/images/day-08/integrated-results/K.webp": {
      "small": "assets/displays/small/images/day-08/integrated-results/K.webp"
    },
    "assets/images/day-08/integrated-results/M.webp": {
      "small": "assets/displays/small/images/day-08/integrated-results/M.webp"
    },
    "assets/images/day-08/integrated-results/O.webp": {
      "small": "assets/displays/small/images/day-08/integrated-results/O.webp"
    },
    "assets/images/day-08/integrated-results/S.webp": {
      "small": "assets/displays/small/images/day-08/integrated-results/S.webp"
    },
    "assets/images/day-08/scenes/cover-extension.webp": {
      "small": "assets/displays/small/images/day-08/scenes/cover-extension.webp"
    },
    "assets/images/day-08/scenes/cover-scene.webp": {
      "small": "assets/displays/small/images/day-08/scenes/cover-scene.webp"
    },
    "assets/images/day-08/scenes/result-extension.webp": {
      "small": "assets/displays/small/images/day-08/scenes/result-extension.webp"
    }
  },
  "bytes": {
    "assets/displays/large/layers/book.webp": 7946,
    "assets/displays/large/layers/cat-eyes.webp": 4496,
    "assets/displays/large/layers/cat.webp": 52718,
    "assets/displays/large/layers/chest-body.webp": 18540,
    "assets/displays/large/layers/chest-lid.webp": 14638,
    "assets/displays/large/layers/chest-open-lid.webp": 18950,
    "assets/displays/large/layers/chest-tray.webp": 12488,
    "assets/displays/large/layers/door-back-green.webp": 9574,
    "assets/displays/large/layers/door-back-red.webp": 10702,
    "assets/displays/large/layers/door-front-green.webp": 19210,
    "assets/displays/large/layers/door-front-red.webp": 18758,
    "assets/displays/large/layers/flame.webp": 1866,
    "assets/displays/large/layers/giftbox-dark.webp": 33344,
    "assets/displays/large/layers/giftbox-light.webp": 63842,
    "assets/displays/large/layers/house.webp": 368958,
    "assets/displays/large/layers/base.webp": 637088,
    "assets/displays/large/layers/interior-portrait.webp": 752470,
    "assets/displays/large/layers/niche.webp": 19458,
    "assets/displays/large/layers/settings.webp": 8250,
    "assets/displays/large/layers/stand.webp": 10706,
    "assets/displays/large/layers/interior-wide.webp": 711374,
    "assets/displays/large/layers/tag-bell.webp": 9120,
    "assets/displays/large/layers/tag-glasses.webp": 5336,
    "assets/displays/large/layers/tag-heart.webp": 5240,
    "assets/displays/large/layers/tag-reindeer.webp": 12476,
    "assets/displays/large/layers/tag-tree.webp": 11950,
    "assets/displays/large/layers/tonearm.webp": 4850,
    "assets/displays/large/layers/window-frame.webp": 56364,
    "assets/displays/small/layers/window-landscape.webp": 119690,
    "assets/displays/large/layers/tree.webp": 203600,
    "assets/displays/small/layers/window-frost.webp": 169516,
    "assets/displays/large/layers/window-landscape.webp": 591100,
    "assets/displays/large/layers/window-frost.webp": 762720,
    "assets/displays/large/images/clean-background.webp": 621524,
    "assets/displays/small/images/room-proof.webp": 140270,
    "assets/displays/small/images/day-04/reference-scene-07.webp": 162094,
    "assets/displays/small/scene/office-portrait.webp": 700882,
    "assets/displays/small/images/day-04/result-traditions-14.webp": 90346,
    "assets/displays/small/images/day-04/full-13/01-sauna.webp": 156462,
    "assets/displays/small/images/day-04/full-13/02-colombia.webp": 191346,
    "assets/displays/small/images/day-04/full-13/03-spain.webp": 165600,
    "assets/displays/small/images/day-04/full-13/04-vasilopita.webp": 199838,
    "assets/displays/small/images/day-04/full-13/05-department-store.webp": 185618,
    "assets/displays/small/images/day-04/full-13/07-old-new-year-v2.webp": 139852,
    "assets/displays/small/images/day-04/full-13/08-tio.webp": 152138,
    "assets/displays/small/images/day-04/full-13/09-krampus.webp": 170228,
    "assets/displays/small/images/day-04/full-13/10-christmas-tree-v3.webp": 114920,
    "assets/displays/small/images/day-05/snowflakes-background.webp": 104864,
    "assets/displays/small/images/day-08/integrated-results/A.webp": 158936,
    "assets/displays/small/images/day-08/design-options/abstract-salad-transparent.webp": 176722,
    "assets/displays/small/images/day-08/integrated-results/K.webp": 152972,
    "assets/displays/small/images/day-08/integrated-results/M.webp": 158994,
    "assets/displays/small/images/day-08/integrated-results/O.webp": 152406,
    "assets/displays/small/images/day-08/integrated-results/S.webp": 155832,
    "assets/displays/small/images/day-08/scenes/cover-scene.webp": 117116,
    "assets/displays/small/images/day-08/scenes/cover-extension.webp": 141212,
    "assets/displays/small/images/day-08/scenes/result-extension.webp": 170730,
    "assets/layers/base.webp": 1195902,
    "assets/layers/book.webp": 5466,
    "assets/layers/cat-eyes.webp": 1896,
    "assets/layers/cat.webp": 42524,
    "assets/layers/chest-body.webp": 21674,
    "assets/layers/chest-lid.webp": 12890,
    "assets/layers/chest-open-lid.webp": 18830,
    "assets/layers/chest-tray.webp": 10178,
    "assets/layers/door-back-green.webp": 8132,
    "assets/layers/door-back-red.webp": 8668,
    "assets/layers/door-front-green.webp": 18622,
    "assets/layers/door-front-red.webp": 18204,
    "assets/layers/flame.webp": 716,
    "assets/layers/giftbox-dark.webp": 27584,
    "assets/layers/giftbox-light.webp": 54050,
    "assets/layers/house.webp": 452466,
    "assets/layers/interior-portrait.webp": 278700,
    "assets/layers/interior-wide.webp": 239250,
    "assets/layers/lights-1.webp": 8914,
    "assets/layers/lights-2.webp": 7612,
    "assets/layers/lights-3.webp": 8040,
    "assets/layers/niche.webp": 20618,
    "assets/layers/record.webp": 6102,
    "assets/layers/settings.webp": 5658,
    "assets/layers/snow-globe.webp": 85018,
    "assets/layers/stand.webp": 10080,
    "assets/layers/tag-bell.webp": 4878,
    "assets/layers/tag-glasses.webp": 3838,
    "assets/layers/tag-heart.webp": 3926,
    "assets/layers/tag-reindeer.webp": 5584,
    "assets/layers/tag-tree.webp": 5500,
    "assets/layers/tonearm.webp": 2134,
    "assets/layers/tree.webp": 145880,
    "assets/layers/window-frame.webp": 61258,
    "assets/layers/window-frost.webp": 868258,
    "assets/layers/window-landscape.webp": 1827970,
    "assets/mobile/layers/base.webp": 101578,
    "assets/mobile/layers/book.webp": 1862,
    "assets/mobile/layers/cat-eyes.webp": 1124,
    "assets/mobile/layers/cat.webp": 10204,
    "assets/mobile/layers/chest-body.webp": 3992,
    "assets/mobile/layers/chest-lid.webp": 3252,
    "assets/mobile/layers/chest-open-lid.webp": 4206,
    "assets/mobile/layers/chest-tray.webp": 2876,
    "assets/mobile/layers/door-back-green.webp": 2560,
    "assets/mobile/layers/door-back-red.webp": 2796,
    "assets/mobile/layers/door-front-green.webp": 4128,
    "assets/mobile/layers/door-front-red.webp": 4100,
    "assets/mobile/layers/flame.webp": 490,
    "assets/mobile/layers/giftbox-dark.webp": 6828,
    "assets/mobile/layers/giftbox-light.webp": 14564,
    "assets/mobile/layers/house.webp": 68548,
    "assets/mobile/layers/lights-1.webp": 6670,
    "assets/mobile/layers/lights-2.webp": 5822,
    "assets/mobile/layers/lights-3.webp": 5928,
    "assets/mobile/layers/niche.webp": 4040,
    "assets/mobile/layers/record.webp": 1648,
    "assets/mobile/layers/settings.webp": 1924,
    "assets/mobile/layers/stand.webp": 1900,
    "assets/mobile/layers/tag-bell.webp": 2208,
    "assets/mobile/layers/tag-glasses.webp": 1426,
    "assets/mobile/layers/tag-heart.webp": 1250,
    "assets/mobile/layers/tag-reindeer.webp": 2376,
    "assets/mobile/layers/tag-tree.webp": 2434,
    "assets/mobile/layers/tonearm.webp": 1076,
    "assets/mobile/layers/tree.webp": 37996,
    "assets/mobile/layers/window-frame.webp": 10072,
    "assets/mobile/layers/window-frost.webp": 645716,
    "assets/mobile/layers/window-landscape.webp": 274836,
    "assets/images/clean-background.webp": 1147356,
    "assets/images/day-background.webp": 638106,
    "assets/images/flowering-january.webp": 1121984,
    "assets/images/modal-tags.webp": 1052252,
    "assets/images/room-proof.jpg": 855245,
    "assets/images/tracker-growth-atlas.webp": 541006,
    "assets/mobile/images/clean-background.webp": 99854,
    "assets/mobile/images/modal-tags.webp": 312996,
    "assets/mobile/images/room-proof.webp": 395108,
    "assets/mobile/images/tracker-growth-atlas.webp": 184988,
    "assets/gifts-atlas.webp": 1190798,
    "assets/mobile/gifts-atlas.webp": 333946
  },
  "shared": {
    "binary": "assets/displays/small/shared-v140.bin",
    "bytes": 486501,
    "keys": [
      "assets/mobile/layers/book.webp",
      "assets/mobile/layers/cat-eyes.webp",
      "assets/mobile/layers/cat.webp",
      "assets/mobile/layers/chest-body.webp",
      "assets/mobile/layers/chest-lid.webp",
      "assets/mobile/layers/chest-open-lid.webp",
      "assets/mobile/layers/chest-tray.webp",
      "assets/mobile/layers/door-back-green.webp",
      "assets/mobile/layers/door-back-red.webp",
      "assets/mobile/layers/door-front-green.webp",
      "assets/mobile/layers/door-front-red.webp",
      "assets/mobile/layers/flame.webp",
      "assets/mobile/layers/giftbox-dark.webp",
      "assets/mobile/layers/giftbox-light.webp",
      "assets/mobile/layers/house.webp",
      "assets/mobile/layers/niche.webp",
      "assets/mobile/layers/settings.webp",
      "assets/mobile/layers/stand.webp",
      "assets/mobile/layers/tag-bell.webp",
      "assets/mobile/layers/tag-glasses.webp",
      "assets/mobile/layers/tag-heart.webp",
      "assets/mobile/layers/tag-reindeer.webp",
      "assets/mobile/layers/tag-tree.webp",
      "assets/mobile/layers/tonearm.webp",
      "assets/mobile/gifts-atlas.webp"
    ]
  }
};

;
/* js/display-policy.js */
"use strict";
// Выбираем по видимой области курса. Экран компьютера и размеры окна плеера могут отличаться.
window.RoomMedia=(()=>{
  const {sizes,bytes,shared}=DisplayAssets;
  AdventMobilePacks.shared=shared;
  const host=document.getElementById("room-view"),extension=document.getElementById("extension");
  const channel="advent-viewport-v125";
  const tell=(type,detail={})=>parent.postMessage({channel,type,...detail},"*");
  const modest=()=>Boolean(navigator.connection?.saveData ||
    /(^|-)2g$/.test(navigator.connection?.effectiveType||"") ||
    window.AdventState?.get().settings.light);
  function profile(){
    const w=innerWidth,h=innerHeight,dpr=Math.min(3,devicePixelRatio||1);
    const upright=h>w,shape=!upright?"landscape":w/h>935/1683+.00001?"wide":"portrait";
    const physical=dpr*(upright?Math.min(w,h*935/1683):Math.min(w,h*1672/941));
    const small=modest()||Math.max(w,h)<=1200||Math.min(w,h)<=560;
    // У телефона с DPR 3 после поворота не должен включаться настольный набор 4К.
    const large=!small && physical>(upright?1450:2050);
    const tier=large?"large":small?"small":"original";
    const extra=!upright && Math.max(Math.abs(w-h*1672/941),Math.abs(h-w*941/1672))>1.1;
    return {tier,shape,extra,key:[tier,shape,+extra].join("-")};
  }
  const lightFile=src=>PhoneResources[src]||sizes[src]?.small||AdventMobileImages[src]||src;
  const choose=(src,tier)=>tier==="small"?lightFile(src):sizes[src]?.[tier]||src;
  const sceneFile=src=>profile().tier==="small"?lightFile(src):src;
  const applicable=(src,{shape})=>{
    if(src.endsWith("interior-portrait.webp"))return shape==="portrait";
    if(src.endsWith("interior-wide.webp"))return shape==="wide";
    if(/\/(base|window-[^/]+|lights-\d|tree|clean-background)\.webp$/.test(src))return shape==="landscape";
    return true;
  };
  const nodes=()=>Array.from(document.querySelectorAll("#room image[data-resource]"));
  const extensionFile=extension.dataset.src;
  let current=null,pending=null,started=false,scheduled=0,showing=false,failed=false;
  const reduced=new Set();
  const roomVisible=()=>!host.hidden;
  async function display(config,priority){
    const matched=nodes().filter(n=>applicable(n.dataset.resource,config));
    const sources=[...new Set(matched.map(n=>n.dataset.resource))];
    // Подтверждение находки готово уже к первому касанию.
    const tags="assets/images/modal-tags.webp";
    sources.push(tags);
    if(config.extra)sources.push(extensionFile);
    const files=new Map(sources.map(s=>[s,choose(s,config.tier)]));
    const packed=config.tier==="small" && /^https?:$/.test(location.protocol);
    const weights=new Map([...files.values()].map(file=>[file,bytes[file]||1]));
    if(weights.has(files.get(tags))) weights.set(files.get(tags),config.tier==="small"?178922:1052252);
    const sum=[...weights.values()].reduce((a,b)=>a+b,0);
    const packedSize=packed?shared.keys.reduce((n,f)=>n+(weights.get(f)||0),0):0;
    let done=0,last=-1;
    const progress=n=>{
      const pct=Math.floor(n*100);
      if(pct<=last)return;
      last=pct;tell('room-progress',{fraction:n});
    };
    progress(0);
    if(packed){
      const stream=e=>progress(.8*packedSize/sum*Math.min(1,e.detail/shared.bytes));
      addEventListener('advent:room-bytes',stream);
      try{await AdventLoad.pack("shared",priority)}
      catch{ /* При недоступном пакете доступны те же отдельные WebP. */ }
      finally{removeEventListener('advent:room-bytes',stream)}
    }
    const images=new Map();
    await Promise.all(sources.map(async src=>{
      const file=files.get(src);
      let image;
      try{image=await AdventLoad.image(file,priority,true)}
      catch(error){
        if(file===src)throw error;
        image=await AdventLoad.image(src,priority,true);
        reduced.add(file);files.set(src,src);
      }
      images.set(src,image);
      done+=weights.get(file);
      progress(Math.min(.98,done/sum));
    }));
    if(config.key!==profile().key)return;
    // Подмена всего набора за один кадр после decode. Не меняем группы и hit-области.
    for(const n of matched){
      const url=images.get(n.dataset.resource).src;
      if(n.getAttribute("href")!==url)n.setAttribute("href",url);
    }
    const atlas=document.querySelector("#tag-image image");
    atlas.setAttribute("href",images.get(tags).src);
    atlas.removeAttribute("data-src");
    if(config.extra)extension.src=images.get(extensionFile).src;
    extension.hidden=!config.extra;
    await AdventRoomEffects.prepare(Promise.resolve([images.get(RoomAssets.cat.file),images.get(RoomAssets["cat-eyes"].file)]));
    current={...config,files:Object.fromEntries(files),bytes:sum};
    progress(1);
  }
  function prepare(priority=3){
    started=true;
    if(pending)return pending;
    if(current?.key===profile().key)return Promise.resolve();
    failed=false;
    pending=(async()=>{
      while(current?.key!==profile().key)await display(profile(),priority);
    })().finally(()=>{pending=null});
    return pending;
  }
  async function update(){
    scheduled=0;
    if(!started||!current||!roomVisible())return;
    if(!pending&&profile().key===current.key){
      extension.hidden=!current.extra;
      failed=false;
      if(showing){showing=false;tell("room-ready")}
      return;
    }
    const timer=setTimeout(()=>{
      if(!showing&&roomVisible()&&current.shape!==profile().shape){
        showing=true;tell("enter-room");
      }
    },120);
    try{
      await prepare();
      if(showing){showing=false;tell("room-ready")}
    }catch{
      if(roomVisible()&&current.shape!==profile().shape){
        showing=true;failed=true;tell("room-failed");
      }
    }finally{clearTimeout(timer)}
  }
  function resize(){
    if(!started||!current||scheduled)return;
    if(failed&&current.key!==profile().key)return;
    if(current.key!==profile().key||pending||failed)scheduled=requestAnimationFrame(update);
    else extension.hidden=!current.extra;
  }
  addEventListener("message",e=>{
    if(failed&&e.source===parent&&e.data?.channel===channel&&e.data.type==="room-retry")update();
  });
  // Изменение плотности при переносе окна между мониторами без изменения размеров CSS.
  function listenDensity(){
    const q=matchMedia("(resolution: "+devicePixelRatio+"dppx)");
    q.addEventListener("change",()=>{resize();listenDensity()},{once:true});
  }
  listenDensity();
  return {profile,modest,prepare,resize,sceneFile,settled:async()=>{
    if(scheduled)await new Promise(r=>requestAnimationFrame(r));
    await pending;
  },snapshot:()=>({...current,fallback:[...reduced],loading:!!pending})};
})();

;
/* js/room-art.js */
"use strict";
(() => {
  const NS = "http://www.w3.org/2000/svg",
    room = document.querySelector("#room"),
    A = window.RoomAssets,
    L = window.RoomLayout;
  const groups = new Map(),
    parts = new Map();
  const el = (tag, attrs = {}, parent = room) => {
    // Сцена готовится заранее, но её изображения не отнимают сеть у приветствия.
    if (tag === "image" && attrs.href) {
      attrs["data-resource"] = attrs.href;
      delete attrs.href;
    }
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    parent.append(n);
    return n;
  };
  const defs = el("defs"),
    group = (id) => {
      const n = el("g", { "data-layer": id });
      groups.set(id, n);
      return n;
    };
  function png(id, parent, box) {
    const a = A[id],
      b = box || a.box;
    const n = el(
      "image",
      {
        href: a.file,
        x: b[0],
        y: b[1],
        width: b[2],
        height: b[3],
        preserveAspectRatio: "none",
        "data-object": id,
      },
      parent,
    );
    parts.set(id, n);
    return n;
  }
  function retained(id, parent, box) {
    const m = window.LayerAssetMetadata[id],
      s = el(
        "svg",
        {
          x: box[0],
          y: box[1],
          width: box[2],
          height: box[3],
          viewBox: m.bounds.join(" "),
          preserveAspectRatio: "none",
        },
        parent,
      );
    el(
      "image",
      {
        href: "assets/layers/" + id + ".webp",
        width: m.width,
        height: m.height,
      },
      s,
    );
  }
  el("image", { id: "room-base", href: "assets/layers/base.webp", width: 1672, height: 941 });
  // Локальная восстановленная подложка: статичный пар и пятна деки удалены.
  const patchMask = el("mask", { id: "clean-local" }, defs);
  const soft = el(
    "filter",
    { id: "patch-soft", x: "-20%", y: "-20%", width: "140%", height: "140%" },
    defs,
  );
  el("feGaussianBlur", { stdDeviation: 1.2 }, soft);
  // В исходной стене видна прямоугольная граница света за хвоей.
  // Продолжаем соседние участки стены в двух просветах по бокам.
  // Неподвижная подложка и живое пламя остаются в своих координатах.
  const feather = el("filter", { id: "wall-feather", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: 4 }, feather);
  const edge = el("mask", {
    id: "light-edge", maskUnits: "userSpaceOnUse", x: 322, y: 144, width: 172, height: 56,
  }, defs);
  el("rect", { x: 334, y: 158, width: 145, height: 35, rx: 8, fill: "white", filter: "url(#wall-feather)" }, edge);
  const blend = el("g", { mask: "url(#light-edge)", "pointer-events": "none" });
  for (const [id, offset, d] of [
    ["left", 24, "M329 150H359L357 165L343 167L347 172L341 174L344 179L338 187L329 190Z"],
    ["right", -42, "M451 149H491V198H447L453 192L461 188L457 180L448 176L438 174L450 158Z"],
  ]) {
    const mask = el("mask", {
      id: "candle-wall-" + id, maskUnits: "userSpaceOnUse", x: 322, y: 148, width: 172, height: 52,
    }, defs);
    el("path", { d, fill: "white", filter: "url(#patch-soft)" }, mask);
    const wall = el("g", { mask: "url(#candle-wall-" + id + ")" }, blend);
    el("use", { href: "#room-base", x: offset }, wall);
  }
  el(
    "rect",
    {
      x: 166,
      y: 410,
      width: 57,
      height: 82,
      rx: 5,
      fill: "white",
      filter: "url(#patch-soft)",
    },
    patchMask,
  );
  el(
    "path",
    {
      d: "M276 504H467L478 530H267Z",
      fill: "white",
      filter: "url(#patch-soft)",
    },
    patchMask,
  );
  el("image", {
    href: "assets/images/clean-background.webp",
    width: 1672,
    height: 941,
    mask: "url(#clean-local)",
  });
  // За стеклом: пейзаж, частицы, иней. Рама — отдельный исходный рисунок.
  const panes = el("clipPath", { id: "panes" }, defs);
  for (const polygon of window.RoomWindowPanes)
    el("polygon", { points: polygon.join(" ") }, panes);
  const landscape = group("landscape"),
    landscapeMask = el("g", { "clip-path": "url(#panes)" }, landscape);
  retained("window-landscape", landscapeMask, [1167, 125, 270, 359]);
  const snow = group("snow"),
    snowMask = el("g", { "clip-path": "url(#panes)" }, snow);
  for (let i = 0; i < 85; i++)
    el(
      "circle",
      {
        cx: 1170 + ((i * 67) % 265),
        cy: 127 + ((i * 47) % 355),
        r: 0.6 + (i % 3) * 0.3,
        fill: "#fff4e3",
        opacity: 0.6,
      },
      snowMask,
    );
  const frost = group("frost"),
    frostMask = el("g", { "clip-path": "url(#panes)" }, frost);
  retained("window-frost", frostMask, [1173, 127, 249, 355]);
  // Сохраняем ажурный иней; удаляем только два внутренних шва исходного атласа.
  const frostEdge = el(
    "mask",
    { id: "frost-edge", maskUnits: "userSpaceOnUse" },
    defs,
  );
  el(
    "rect",
    { x: 1170, y: 125, width: 256, height: 360, fill: "white" },
    frostEdge,
  );
  for (const y of [354, 364])
    el("rect", { x: 1181, y, width: 233, height: 10, fill: "black" }, frostEdge);
  frostMask.setAttribute("mask", "url(#frost-edge)");
  frost.setAttribute("opacity", 0.5);
  png("window-frame", group("window"));
  // Ёлка — исходные иголки и фактура. Коробки всегда находятся перед ветвями.
  png("tree", group("tree"));
  // Стекло лампочек остаётся на ветках во всех фазах. Отдельно пульсирует только свет.
  // Центры привязаны к исходным огонькам комнаты 35, в том числе к огню над бантом.
  const bulbs = [
    [1499,229,1], [1502,235,1], [1518,243,2], [1501,255,3], [1473,280,1], [1544,306,2],
    [1470,331,3], [1543,343,1], [1450,379,2], [1546,396,3], [1489,403,1], [1439,445,2],
    [1541,453,3], [1411,491,1], [1562,515,2], [1481,542,3], [1411,550,2], [1545,577,1],
  ];
  const ambient = el("radialGradient", { id: "bulb-reflection" }, defs);
  for (const [offset, opacity] of [[0,.75],[.22,.42],[.55,.14],[1,0]])
    el("stop", { offset, "stop-color": "#ff9a23", "stop-opacity": opacity }, ambient);
  const glass = el("radialGradient", { id: "bulb-glass" }, defs);
  for (const [offset, color, opacity] of [
    [0,"#ffda75",1],[.33,"#ffbc46",1],[.62,"#ffa128",1],[1,"#ff950e",0],
  ]) el("stop", {offset, "stop-color":color, "stop-opacity":opacity}, glass);
  const lamps = group("bulb-bodies");
  for (const [cx,cy] of bulbs) {
    el("circle", {cx,cy,r:12,fill:"url(#bulb-reflection)"}, lamps);
    el("circle", {cx,cy,r:3.8,fill:"url(#bulb-glass)"}, lamps);
  }
  for (let i = 1; i <= 3; i++) png("lights-" + i, group("lights-" + i));
  for (const [cx,cy,circuit] of bulbs)
    el("circle", {cx,cy,r:1.45,fill:"#fff4ce"}, groups.get("lights-" + circuit));
  const giftboxes = group("giftboxes");
  png("giftbox-light", giftboxes);
  png("giftbox-dark", giftboxes);
  // Домик рисуется ПЕРЕД рамой окна, собственным цельным силуэтом.
  const houseShadow = el(
    "filter",
    {
      id: "house-contact",
      x: "-10%",
      y: "-10%",
      width: "120%",
      height: "120%",
    },
    defs,
  );
  el(
    "feDropShadow",
    {
      dx: 1.5,
      dy: 3,
      stdDeviation: 3.5,
      "flood-color": "#352d26",
      "flood-opacity": 0.32,
    },
    houseShadow,
  );
  png("house", group("house")).setAttribute("filter", "url(#house-contact)");
  const niches = group("niches"),
    gifts = group("gifts"),
    doors = group("doors"),
    doorPairs = [];
  L.niches.forEach(([cx, cy], i) => {
    const [nw, nh] = L.nicheSize;
    png("niche", niches, [cx - nw / 2, cy - nh / 2, nw, nh]);
    const gift = window.GIFT_STATE_ITEMS[i],
      mask = window.GIFT_STATE_CLIPS[i],
      clip = el("clipPath", { id: "gift-" + gift.id }, defs);
    el("path", { d: mask.path }, clip);
    const scale = Math.min(98 / mask.viewBox[2], 103 / mask.viewBox[3]),
      w = mask.viewBox[2] * scale,
      h = mask.viewBox[3] * scale;
    const crop = el(
      "svg",
      {
        x: cx - w / 2,
        y: cy + 54 - h,
        width: w,
        height: h,
        viewBox: mask.viewBox.join(" "),
        overflow: "visible",
        "data-gift": gift.id,
      },
      gifts,
    );
    el(
      "image",
      {
        href: "assets/gifts-atlas.webp",
        width: 1890,
        height: 832,
        "clip-path": "url(#gift-" + gift.id + ")",
      },
      crop,
    );
    const door = el("g", { "data-door": i + 1 }, doors),
      color = L.redDays.includes(i + 1) ? "red" : "green";
    const front = el("g", {}, door);
    png("door-front-" + color, front, [cx - 57, cy - 59, 119, 125]);
    el(
      "text",
      {
        x: cx + 1,
        y: cy + 20,
        fill: "#e2be80",
        "text-anchor": "middle",
        "font-size": 32,
        "font-family": "Georgia,serif",
        "font-weight": 700,
      },
      front,
    ).textContent = i + 1;
    const back = el("g", {}, door);
    png("door-back-" + color, back, [cx + 61, cy - 59, 27, 127]);
    doorPairs.push({ front, back });
  });
  // На горизонтальной подложке под щекой и хвостом остался край прежнего выреза.
  // Продолжаем плед из соседней складки. Эта часть не движется вслед за дыханием.
  const plaid = el("mask", {
    id:"blanket-edge", maskUnits:"userSpaceOnUse", x:120,y:712,width:296,height:116,
  }, defs);
  const softEdge = el("filter", {id:"soft-blanket", x:"-20%",y:"-35%",width:"140%",height:"170%"}, defs);
  el("feGaussianBlur", {stdDeviation:3}, softEdge);
  el("path", {
    d:"M138 716 Q179 769 264 769 L340 764 L383 728 Q405 742 400 758 " +
      "Q390 780 369 792 Q349 800 329 799 Q224 825 150 783 Q124 761 138 716Z",
    fill:"white", filter:"url(#soft-blanket)",
  },plaid);
  const blanket = el("g", {mask:"url(#blanket-edge)", "pointer-events":"none"}, group("blanket"));
  el("use", {href:"#room-base",transform:"translate(264 -24) scale(.87 1) translate(-264 0)"}, blanket);
  // Опора неподвижна, включая узкий просвет между подбородком и кончиком хвоста.
  const shadowFilter = el(
    "filter",
    {
      id: "cat-contact-shadow",
      x: "-30%",
      y: "-100%",
      width: "160%",
      height: "300%",
    },
    defs,
  );
  el("feGaussianBlur", { stdDeviation: 3 }, shadowFilter);
  el("path", {
    d:"M143 728 Q134 761 166 780 Q232 815 329 793 " +
      "Q357 793 369 781 Q389 767 386 746 Q368 722 324 740 L182 725Z",
    fill:"#210e08", opacity:.83, filter:"url(#cat-contact-shadow)",
  },group("cat-shadow"));
  const cat = group("cat"),
    catParts = [
      ["body", "M130 647H300V745L270 782H130Z"],
      ["head", "M300 647H406V782H270L300 745Z"],
      ["paws-tail", "M130 782H406V805H130Z"],
    ];
  for (const [id, d] of catParts) {
    const clip = el("clipPath", { id: "cat-" + id }, defs);
    el("path", { d }, clip);
    const p = el(
      "g",
      { "clip-path": "url(#cat-" + id + ")", "data-cat-part": id },
      cat,
    );
    png("cat", p);
  }
  const eyes = png("cat-eyes", cat, [313, 745.5, 72, 14.3]);
  eyes.style.display = "none";
  // Исходные бирки вместе с креплениями; никаких новых символов или растяжения.
  const tags = group("tags");
  const tagShadow = el(
    "filter",
    { id: "tag-contact", x: "-20%", y: "-20%", width: "140%", height: "140%" },
    defs,
  );
  el(
    "feDropShadow",
    {
      dx: 1.2,
      dy: 1.5,
      stdDeviation: 1,
      "flood-color": "#352d26",
      "flood-opacity": 0.28,
    },
    tagShadow,
  );
  tags.setAttribute("filter", "url(#tag-contact)");
  for (const id of ["reindeer", "tree", "heart", "bell", "glasses"])
    png("tag-" + id, tags);
  // Пластинка вращается в своей круглой плоскости, проекция остаётся неподвижной.
  const record = group("record"),
    plane = el(
      "g",
      { transform: "translate(365 512) scale(1 .203592814371)" },
      record,
    );
  // При вращении меняется только rotor; перспективная плоскость остаётся неподвижной.
  const rotor = el("g", { "data-record-rotor": "" }, plane);
  // Концентрическая геометрия сохраняет красную этикетку строго в центре.
  const reflection = el(
    "filter",
    {
      id: "vinyl-reflection",
      x: "-30%",
      y: "-30%",
      width: "160%",
      height: "160%",
    },
    defs,
  );
  el("feGaussianBlur", { stdDeviation: 5 }, reflection);
  const vinyl = el("radialGradient", { id: "vinyl" }, defs);
  for (const [offset, color] of [
    [0, "#211a16"],
    [0.6, "#191613"],
    [1, "#0f0e0d"],
  ])
    el("stop", { offset, "stop-color": color }, vinyl);
  el(
    "circle",
    {
      cx: 0,
      cy: 0,
      r: 83.5,
      fill: "url(#vinyl)",
      stroke: "#5b4430",
      "stroke-width": 1,
    },
    rotor,
  );
  for (let r = 34; r < 82; r += 2)
    el(
      "circle",
      {
        cx: 0,
        cy: 0,
        r,
        fill: "none",
        stroke: r % 4 ? "#393029" : "#181512",
        "stroke-width": 0.65,
      },
      rotor,
    );
  el(
    "path",
    {
      d: "M43-48A65 65 0 0 1 65 10",
      fill: "none",
      stroke: "#c9aa7c",
      "stroke-opacity": 0.48,
      "stroke-width": 22,
      "stroke-linecap": "round",
      filter: "url(#vinyl-reflection)",
    },
    rotor,
  );
  el(
    "circle",
    {
      cx: 0,
      cy: 0,
      r: 28,
      fill: "#b94e2c",
      stroke: "#6c2819",
      "stroke-width": 1,
    },
    rotor,
  );
  for (const r of [23, 25])
    el(
      "circle",
      {
        cx: 0,
        cy: 0,
        r,
        fill: "none",
        stroke: "#e09a55",
        "stroke-opacity": 0.5,
      },
      rotor,
    );
  el("circle", { cx: 0, cy: 0, r: 2.3, fill: "#d5b179" }, rotor);
  png("tonearm", group("tonearm"));
  const glow = group("glow"),
    gradient = el("radialGradient", { id: "candle-glow" }, defs);
  el(
    "stop",
    { offset: 0, "stop-color": "#ffb64f", "stop-opacity": 0.3 },
    gradient,
  );
  el(
    "stop",
    { offset: 1, "stop-color": "#ffb64f", "stop-opacity": 0 },
    gradient,
  );
  el(
    "ellipse",
    { cx: 398, cy: 119, rx: 65, ry: 75, fill: "url(#candle-glow)" },
    glow,
  );
  png("flame", group("flame"));
  // Общий корпус и единое место петли. Два вида крышки — части одного предмета.
  const chest = group("chest");
  png("chest-body", chest);
  const inner = png("chest-open-lid", chest, [1181, 558, 182, 105]),
    tray = png("chest-tray", chest, [1157, 654, 203, 49]),
    lid = png("chest-lid", chest);
  png("stand", group("stand"));
  const buttons = group("buttons");
  png("book", buttons);
  png("settings", buttons);
  // Три позиции нот образуют треугольник, по умолчанию скрыты.
  const notes = group("notes");
  const notePaths = [
    "M0 0a5 3 0 1 0 10 0a5 3 0 1 0-10 0M8 0V-25h3V0",
    "M0 0a5 3 0 1 0 10 0a5 3 0 1 0-10 0M8 0V-25h3q15 8 0 15q6-8 0-10V0",
    "M0 0a5 3 0 1 0 10 0a5 3 0 1 0-10 0M8 0V-22l18-4V-4h-3V-19l-12 3V0M16-4a5 3 0 1 0 10 0a5 3 0 1 0-10 0",
  ];
  [
    [347, 455],
    [364, 437],
    [382, 455],
  ].forEach(([x, y], i) =>
    el(
      "path",
      {
        d: notePaths[i],
        transform: "translate(" + x + " " + y + ") scale(.5)",
        fill: "#d6b978",
        stroke: "#526051",
        "stroke-width": 0.6,
        "data-note": i + 1,
      },
      notes,
    ),
  );

  // Поворот створки вокруг правой петли: лицевая и внутренняя стороны одного предмета.
  function door(number, progress) {
    const pair = doorPairs[number - 1],
      hinge = L.niches[number - 1][0] + 61;
    const cosine = Math.cos(
      (Math.min(1, Math.max(0, progress)) * 112 * Math.PI) / 180,
    );
    pair.front.style.display = cosine > 0.015 ? "" : "none";
    pair.back.style.display = cosine < 0.015 ? "" : "none";
    pair.front.setAttribute(
      "transform",
      `translate(${hinge} 0) scale(${Math.max(0.001, cosine)} 1) translate(${-hinge} 0)`,
    );
    const backScale = Math.max(
      0.001,
      Math.min(1, -cosine / -Math.cos((112 * Math.PI) / 180)),
    );
    pair.back.setAttribute(
      "transform",
      `translate(${hinge} 0) scale(${backScale} 1) translate(${-hinge} 0)`,
    );
  }
  // Вся анимация крышки оставляет общий корпус неподвижным.
  function chestPose(progress) {
    const p = Math.max(0, Math.min(1, progress));
    const cosine = Math.cos((p * 110 * Math.PI) / 180);
    const inside = Math.max(
      0,
      Math.min(1, -cosine / -Math.cos((110 * Math.PI) / 180)),
    );
    // Две непрозрачные стороны сменяются только в положении ребром к зрителю.
    inner.style.display = cosine < 0.015 ? "" : "none";
    tray.style.display = p > 0 ? "" : "none";
    inner.setAttribute("x", 1157 + 24 * inside);
    inner.setAttribute("y", 663 - 105 * inside);
    inner.setAttribute("width", 209 - 27 * inside);
    inner.setAttribute("height", Math.max(0.1, 105 * inside));
    tray.style.opacity = 1;
    lid.style.opacity = 1;
    lid.style.display = cosine > 0.015 ? "" : "none";
    lid.setAttribute(
      "transform",
      `translate(0 663) scale(1 ${Math.max(0.001, cosine)}) translate(0 -663)`,
    );
  }
  const upright = makePortraitRoom({room,el,defs,groups,parts});
  function fit() {
    const viewport = document
      .querySelector("#room-view")
      .getBoundingClientRect();
    if(!viewport.width||!viewport.height)return {scale:0,viewport};
    upright.compose(viewport.height>viewport.width);
    RoomMedia.resize();
    if(upright.active) return upright.fit(viewport);
    const scale = Math.min(viewport.width / 1672, viewport.height / 941);
    const x = (viewport.width - 1672 * scale) / 2,
      y = (viewport.height - 941 * scale) / 2;
    Object.assign(room.style, {
      width: 1672 * scale + "px",
      height: 941 * scale + "px",
      left: x + "px",
      top: y + "px",
    });
    Object.assign(document.querySelector("#extension").style, {
      width: 3344 * scale + "px",
      height: 1882 * scale + "px",
      left: x - 836 * scale + "px",
      top: y - 470 * scale + "px",
    });
    return { scale, x, y, viewport };
  }
  // Двухцветный фокус следует альфе рисунка, а не прямоугольнику PNG.
  const focusFilter = el(
    "filter",
    {
      id: "object-focus",
      x: "-50%",
      y: "-50%",
      width: "200%",
      height: "200%",
      "color-interpolation-filters": "sRGB",
    },
    defs,
  );
  el(
    "feMorphology",
    { in: "SourceAlpha", operator: "dilate", radius: 5, result: "outer" },
    focusFilter,
  );
  el("feFlood", { "flood-color": "#fff4e3", result: "paper" }, focusFilter);
  el(
    "feComposite",
    { in: "paper", in2: "outer", operator: "in", result: "wide" },
    focusFilter,
  );
  el(
    "feMorphology",
    { in: "SourceAlpha", operator: "dilate", radius: 2.2, result: "inner" },
    focusFilter,
  );
  el("feFlood", { "flood-color": "#8a5b29", result: "brown" }, focusFilter);
  el(
    "feComposite",
    { in: "brown", in2: "inner", operator: "in", result: "edge" },
    focusFilter,
  );
  const merge = el("feMerge", {}, focusFilter);
  for (const input of ["wide", "edge", "SourceGraphic"])
    el("feMergeNode", { in: input }, merge);
  for (let n = 1; n <= 10; n++) door(n, 0);
  chestPose(0);
  notes.style.opacity = 0;
  const prepare = RoomMedia.prepare;
  window.AdventRoomArt = {
    prepare, upright,
    room,
    groups,
    parts,
    defs,
    el,
    doorPairs,
    door,
    chest: chestPose,
    fit,
    eyes,
    notes,
  };
})();


;
/* js/room-effects.js */
"use strict";
// Пар, пламя и непрерывное дыхание используют общие часы комнаты.
window.AdventRoomEffects = (() => {
  const art = AdventRoomArt,
    pointer = { active: false, x: 0, y: 0 };
  const cat = art.groups.get("cat");
  for (const node of cat.children) node.style.display = "none";
  const host = art.el(
    "foreignObject",
    { x: 85, y: 620, width: 351, height: 201 },
    cat,
  );
  const canvas = document.createElement("canvas");
  canvas.width = 702;
  canvas.height = 402;
  canvas.style.cssText = "width:351px;height:201px;display:block";
  host.append(canvas);
  const ctx = canvas.getContext("2d"),
    frame = document.createElement("canvas");
  frame.width = 702;
  frame.height = 402;
  const fc = frame.getContext("2d");
  let fur = null, eyes = null;
  let ready = false,
    lastPaint = -1,
    bend = 0,
    lastState = {};
  // Смягчаем только контур шерсти перед первой отрисовкой. Рисунок мордочки
  // и пара глаз остаются резкими. Во время дыхания фильтры уже не нужны.
  function coatLayer(body) {
    if (!("filter" in fc)) return body;
    const coat = document.createElement("canvas");
    coat.width = frame.width;
    coat.height = frame.height;
    const c = coat.getContext("2d");
    const draw = (target, source) => target.drawImage(source, 0, 0, coat.width, coat.height);
    c.filter = "blur(2px)";
    draw(c, body);
    c.filter = "none";
    fc.save();
    fc.clearRect(0, 0, frame.width, frame.height);
    draw(fc, body);
    fc.globalCompositeOperation = "destination-in";
    draw(fc, coat);
    draw(fc, coat);
    fc.restore();
    draw(c, frame);
    return coat;
  }
  let sourceBody = null;
  function prepare(sources) {
    return (sources || AdventLoad.images([RoomAssets.cat.file, RoomAssets["cat-eyes"].file], 3)).then(([body, eyesImage]) => {
      if (sourceBody === body && eyes === eyesImage) return;
      sourceBody = body;
      fur = coatLayer(body);
      eyes = eyesImage;
      ready = true;
      if (lastState.ready) breathe(lastState.breath, lastState.open);
      else paint(0, 0, { motion: true }, false);
    });
  }
  const steam = art.el("g", { "data-layer": "steam" });
  const wisps = Array.from({ length: 5 }, (_, i) => ({
    phase: i / 5,
    previous: 0,
    dx: 0,
    dy: 0,
    vx: 0,
    vy: 0,
    fade: 0,
    node: art.el(
      "path",
      { fill: "none", stroke: "#bcb3a3", "stroke-linecap": "round" },
      steam,
    ),
  }));
  const smooth = (a, b, x) => {
    let t = Math.max(0, Math.min(1, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  function deform(x, y, amount) {
    const body =
      smooth(35, 95, x) *
      (1 - smooth(210, 270, x)) *
      smooth(20, 45, y) *
      (1 - smooth(145, 174, y));
    const head =
      smooth(210, 245, x) *
      (1 - smooth(315, 335, x)) *
      (1 - smooth(160, 180, y));
    return {
      x: x + (x - 163) * 0.018 * amount * body,
      y: y - (168 - y) * 0.022 * amount * body - 1.05 * amount * head,
    };
  }
  // Одна непрерывная сетка деформирует шерсть и открытые глаза вместе.
  function triangle(a, b, c, da, db, dc) {
    const den = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
    const aa =
      ((db.x - da.x) * (c.y - a.y) - (dc.x - da.x) * (b.y - a.y)) / den;
    const bb =
      ((db.y - da.y) * (c.y - a.y) - (dc.y - da.y) * (b.y - a.y)) / den;
    const cc =
      ((dc.x - da.x) * (b.x - a.x) - (db.x - da.x) * (c.x - a.x)) / den;
    const dd =
      ((dc.y - da.y) * (b.x - a.x) - (db.y - da.y) * (c.x - a.x)) / den;
    ctx.save();
    const center = { x: (da.x + db.x + dc.x) / 3, y: (da.y + db.y + dc.y) / 3 };
    const p = [da, db, dc].map((v) => ({
      x: v.x + (v.x - center.x) * 0.04,
      y: v.y + (v.y - center.y) * 0.04,
    }));
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    ctx.lineTo(p[1].x, p[1].y);
    ctx.lineTo(p[2].x, p[2].y);
    ctx.closePath();
    ctx.clip();
    ctx.transform(
      aa,
      bb,
      cc,
      dd,
      da.x - aa * a.x - cc * a.y,
      da.y - bb * a.x - dd * a.y,
    );
    ctx.drawImage(frame, 0, 0, 702, 402, 0, 0, 351, 201);
    ctx.restore();
  }
  function breathe(amount, open) {
    if (!ready) return;
    fc.clearRect(0, 0, 702, 402);
    fc.drawImage(fur, 0, 0, 702, 402);
    if (open && eyes.complete && eyes.naturalWidth)
      fc.drawImage(eyes, (313 - 85) * 2, (745.5 - 620) * 2, 144, 28.6);
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 351, 201);
    for (let y = 0; y < 201; y += 18)
      for (let x = 0; x < 351; x += 18) {
        const nx = Math.min(351, x + 18),
          ny = Math.min(201, y + 18),
          a = { x, y },
          b = { x: nx, y },
          c = { x, y: ny },
          d = { x: nx, y: ny };
        const da = deform(x, y, amount),
          db = deform(nx, y, amount),
          dc = deform(x, ny, amount),
          dd = deform(nx, ny, amount);
        triangle(a, b, c, da, db, dc);
        triangle(d, c, b, dd, dc, db);
      }
  }
  document
    .querySelector("#room-controls")
    .addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const r = art.room.getBoundingClientRect();
      pointer.x = (event.clientX-r.x)*(art.upright.active?935:1672)/r.width;
      pointer.y = (event.clientY-r.y)*(art.upright.active?1683:941)/r.height;
      if(art.upright.active) {
        if(pointer.y<220){pointer.x=398+(pointer.x-251)/1.04;pointer.y=134+(pointer.y-77)/1.04;}
        else {pointer.x+=137;pointer.y+=36;}
      }
      pointer.active = true;
    });
  document
    .querySelector("#room-controls")
    .addEventListener("pointerleave", () => (pointer.active = false));
  function paint(time, dt, prefs, open) {
    const still = prefs.motion;
    const proximity =
      pointer.active && !still
        ? Math.max(0, 1 - Math.hypot(pointer.x - 398, pointer.y - 115) / 65)
        : 0;
    const target = proximity * (pointer.x < 398 ? 1 : -1) * 15;
    bend += (target - bend) * (1 - Math.exp(-dt * 7));
    if (still) bend = 0;
    const sway = still
      ? 0
      : Math.sin(time * 2.1) * 2.6 + Math.sin(time * 3.7) * 1.1;
    art.groups
      .get("flame")
      .setAttribute(
        "transform",
        `translate(398 134) rotate(${bend + sway}) scale(1 ${still ? 1 : 1 + 0.025 * Math.sin(time * 2.3)}) translate(-398 -134)`,
      );
    art.groups
      .get("glow")
      .setAttribute("transform", `translate(${bend * 0.65} 0)`);
    art.groups.get("glow").style.opacity = prefs.light
      ? 0.5
      : 0.88 + 0.1 * Math.sin(time * 2.1);
    for (let i = 1; i <= 3; i++) {
      // Пять секунд на цикл. Между пиками яркости остаётся слабый тёплый свет.
      const phase = (time / 5 + (i - 1) / 3) % 1;
      const wave = Math.pow((1 + Math.cos(phase * Math.PI * 2)) / 2, 1.5);
      art.groups.get("lights-" + i).style.opacity = still ? 0.7 : 0.22 + 0.78 * wave;
      art.upright.strings[i-1].style.opacity = still ? 0.7 : 0.16 + 0.84 * wave;
    }
    for (const w of wisps) {
      const t = (time / 3.8 + w.phase) % 1;
      if (t < w.previous)
        Object.assign(w, { dx: 0, dy: 0, vx: 0, vy: 0, fade: 0 });
      w.previous = t;
      const x = 187 + Math.sin(time * 0.7 + w.phase * 6) * 4 + w.dx,
        y = 491 - t * 75 - 11 + w.dy,
        dist = Math.hypot(x - pointer.x, y - pointer.y);
      if (pointer.active && !still && dist < 42) {
        const k = 1 - dist / 42;
        w.vx += ((x - pointer.x) / Math.max(6, dist)) * k * 80 * dt;
        w.vy += ((y - pointer.y) / Math.max(6, dist) - 0.3) * k * 55 * dt;
        w.fade = Math.min(1, w.fade + dt * k * 3.2);
      }
      const damping = Math.exp(-dt * 1.8);
      w.vx *= damping;
      w.vy *= damping;
      w.dx += w.vx * dt;
      w.dy += w.vy * dt;
      const py = 491 - t * 75 + w.dy,
        px = 187 + Math.sin(time * 0.7 + w.phase * 6) * 4 + w.dx;
      w.node.setAttribute(
        "d",
        `M${px} ${py} C${px - 5 - t * 4} ${py - 6.5} ${px + 7 + t * 5} ${py - 13.5} ${px - 1.5} ${py - 21.5}`,
      );
      w.node.setAttribute("stroke-width", 0.9 + t * 0.9);
      w.node.style.opacity = still
        ? 0
        : Math.sin(t * Math.PI) * 0.27 * (1 - w.fade);
    }
    if (time - lastPaint >= 1 / 30 || dt === 0 || open !== lastState.open) {
      breathe(still ? 0 : (1 - Math.cos((time * Math.PI * 2) / 5)) / 2, open);
      lastPaint = time;
    }
    lastState = {
      time,
      bend,
      open,
      breath: still ? 0 : (1 - Math.cos((time * Math.PI * 2) / 5)) / 2,
      steam: wisps.map((w) => ({ fade: w.fade, dx: w.dx, dy: w.dy })),
      ready,
    };
  }
  return {
    prepare,
    paint,
    clearPointer() {
      pointer.active = false;
    },
    snapshot: () => structuredClone(lastState),
  };
})();

;
/* js/room-motion.js */
"use strict";
(() => {
  const art = AdventRoomArt,
    root = art.room,
    rotor = root.querySelector("[data-record-rotor]");
  const flakes = [...root.querySelectorAll('[data-layer="snow"] circle')].map(
    (node, i) => ({
      node,
      x: 1170 + ((i * 67) % 265),
      y: 127 + ((i * 47) % 355),
      speed: 8 + (i % 4) * 4,
      phase: i,
    }),
  );
  const notes = [...root.querySelectorAll("[data-note]")];
  let active = false,
    settings = { snow: true, light: false, motion: false },
    frame = null,
    last = null,
    time = 0,
    angle = 0,
    recordOn = true,
    eyesUntil = -1;
  const tweens = new Set();
  // Единственные часы комнаты: скрытый экран не догоняет пропущенное время.
  function tick(stamp) {
    frame = null;
    if (!active || document.hidden) return;
    const dt = last === null ? 0 : Math.min(0.05, (stamp - last) / 1000);
    last = stamp;
    time += dt;
    for (const tween of [...tweens]) {
      tween.elapsed += dt * 1000;
      const p = Math.min(1, tween.elapsed / tween.duration),
        e = 1 - Math.pow(1 - p, 3);
      tween.update(e);
      if (p === 1) {
        tweens.delete(tween);
        tween.resolve();
      }
    }
    if (!settings.motion) {
      if (recordOn) {
        angle = (angle + dt * 30) % 360;
        rotor.setAttribute("transform", `rotate(${angle})`);
      }
      if (settings.snow)
        for (const f of flakes) {
          const y = 127 + ((f.y - 127 + time * f.speed) % 355);
          f.node.setAttribute("cy", y);
          f.node.setAttribute("cx", f.x + Math.sin(time * 0.35 + f.phase) * 2);
        }
    }
    AdventRoomEffects.paint(time, dt, settings, time < eyesUntil);
    updateNotes();
    schedule();
  }
  // Пока диск вращается, ноты сменяются без общей паузы; остановка скрывает все сразу.
  function updateNotes() {
    const playing = recordOn && !settings.motion;
    const smooth = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    for (let i = 0; i < notes.length; i++) {
      const phase = (time / 2.4 + i / 3) % 1;
      const opacity = playing
        ? smooth(0, 0.2, phase) * (1 - smooth(0.7, 1, phase))
        : 0;
      notes[i].style.opacity = opacity;
      const [x, y] = [
        [347, 455],
        [364, 437],
        [382, 455],
      ][i];
      notes[i].setAttribute(
        "transform",
        `translate(${x} ${y - (playing ? phase * 3 : 0)}) scale(.5)`,
      );
    }
    art.notes.style.opacity = playing ? 1 : 0;
  }
  function schedule() {
    if (
      active &&
      !document.hidden &&
      frame === null &&
      (!settings.motion || tweens.size || time < eyesUntil)
    )
      frame = requestAnimationFrame(tick);
  }
  function pause() {
    active = false;
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    last = null;
    root.classList.add("effects-paused");
    AdventRoomEffects.clearPointer();
  }
  function resume() {
    active = true;
    last = null;
    root.classList.remove("effects-paused");
    schedule();
  }
  function configure(value) {
    settings = { ...settings, ...value };
    updateNotes();
    root.classList.toggle("reduced", settings.motion);
    root.classList.toggle("light-mode", settings.light);
    flakes.forEach((f, i) => {
      f.node.style.display =
        settings.snow && !settings.motion && (!settings.light || i % 3 === 0)
          ? ""
          : "none";
    });
    if (settings.motion) {
      for (const tween of [...tweens]) {
        tween.update(1);
        tween.resolve();
        tweens.delete(tween);
      }
      art.notes.style.opacity = 0;
      AdventRoomEffects.paint(time, 0, settings, time < eyesUntil);
    }
  }
  function animate(update, duration = 480) {
    if (settings.motion) {
      update(1);
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      tweens.add({ update, duration, elapsed: 0, resolve });
      schedule();
    });
  }
  window.AdventRoomMotion = {
    pause,
    resume,
    configure,
    animate,
    pet() {
      eyesUntil = time + 2.8;
      AdventRoomEffects.paint(time, 0, settings, true);
      schedule();
    },
    record() {
      recordOn = !recordOn;
      updateNotes();
      return recordOn;
    },
    snapshot: () => ({
      active,
      frameScheduled: frame !== null,
      time,
      angle,
      recordOn,
      tweens: tweens.size,
      eyesOpen: time < eyesUntil,
    }),
  };
})();

;
/* js/room.js */
"use strict";
(() => {
  const art = AdventRoomArt,
    controls = document.querySelector("#room-controls"),
    items = new Map(),
    opened = new Set();
  let callbacks = {},
    metrics = null;
  const label = (text) => {
    document.querySelector("#announcer").textContent = text;
  };
  // Невидимая зона не задаёт видимую форму: реакция применяется к рисунку.
  function add(key, title, box, visual, action) {
    const button = document.createElement("button");
    button.className = "scene-hit";
    button.type = "button";
    button.dataset.roomAction = key;
    button.setAttribute("aria-label", title);
    const refresh = () => {
      visual.classList.remove("visual-hover", "visual-held", "visual-focus");
      if (button.dataset.held) visual.classList.add("visual-held");
      if (button.matches(":focus-visible"))
        visual.classList.add("visual-focus");
      else if (
        !button.dataset.held &&
        button.matches(":hover") &&
        matchMedia("(hover:hover)").matches
      )
        visual.classList.add("visual-hover");
    };
    button.addEventListener("pointerenter", refresh);
    button.addEventListener("pointerleave", () => {
      delete button.dataset.held;
      refresh();
    });
    button.addEventListener("pointerdown", () => {
      button.dataset.held = "true";
      refresh();
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
      button.addEventListener(type, () => {
        delete button.dataset.held;
        refresh();
      });
    button.addEventListener("focus", refresh);
    button.addEventListener("blur", () => {
      delete button.dataset.held;
      refresh();
    });
    button.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        button.dataset.held = "true";
        refresh();
      }
    });
    button.addEventListener("keyup", () => {
      delete button.dataset.held;
      refresh();
    });
    button.addEventListener("click", () => action(button));
    controls.append(button);
    items.set(key, { button, box, visual, refresh });
    return button;
  }
  // Дверца открывает нишу; находка добавляется только при нажатии на предмет.
  AdventDays.forEach((day) => {
    const [cx, cy] = RoomLayout.niches[day.number - 1],
      pair = art.doorPairs[day.number - 1],
      gift = art.room.querySelector(`[data-gift="${day.gift}"]`);
    add(
      "door-" + day.number,
      "Открыть окошко " + day.number,
      [cx - 57, cy - 59, 119, 125],
      pair.front,
      async (button) => {
        if (opened.has(day.number)) return;
        opened.add(day.number);
        AdventState.openDoor(day.number);
        button.disabled = true;
        const wasFocused = document.activeElement === button;
        await AdventRoomMotion.animate((p) => art.door(day.number, p), 480);
        button.hidden = true;
        const target = items.get("gift-" + day.number).button;
        target.hidden = false;fit();
        if (wasFocused) target.focus({ preventScroll: true });
        label("Окошко " + day.number + " открыто");
      },
    );
    const g = gift.getAttribute("x"),
      y = gift.getAttribute("y"),
      w = gift.getAttribute("width"),
      h = gift.getAttribute("height");
    add(
      "gift-" + day.number,
      "Открыть подарок: " + GIFT_STATE_ITEMS[day.gift - 1].title,
      [+g, +y, +w, +h],
      gift,
      (button) => callbacks.gift?.(day, button),
    ).hidden = true;
  });
  for (const clue of ChestReviewData.clues) {
    const a = RoomAssets["tag-" + clue.symbol];
    add(
      "clue-" + clue.id,
      "Найти бирку: " + clue.title,
      a.box,
      art.parts.get("tag-" + clue.symbol),
      (button) => callbacks.clue?.(clue, button),
    );
  }
  add(
    "cat",
    "Погладить кошку",
    [143, 705, 248, 95],
    art.groups.get("cat"),
    () => {
      AdventRoomMotion.pet();
      AdventMedia.purr();
      label("Кошка открыла глаза");
    },
  );
  const disc = add(
    "record",
    "Остановить пластинку",
    [282, 490, 167, 44],
    art.groups.get("record"),
    (button) => {
      // После запрета autoplay первый клик запускает звук, а не выключает его намерение.
      const media = AdventMedia.snapshot();
      const retry =
        media.active &&
        media.sound &&
        media.channels.music.wanted &&
        !media.channels.music.playing;
      const on = retry ? true : AdventRoomMotion.record();
      AdventMedia.music(on);
      button.setAttribute(
        "aria-label",
        on ? "Остановить пластинку" : "Продолжить пластинку",
      );
      button.setAttribute("aria-pressed", String(on));
    },
  );
  disc.setAttribute("aria-pressed", "true");
  add(
    "chest",
    "Открыть шкатулку",
    [1157, 652, 209, 149],
    art.groups.get("chest"),
    (button) => callbacks.chest?.(button),
  );
  add(
    "book",
    "Открыть находки",
    RoomAssets.book.box,
    art.parts.get("book"),
    (button) => callbacks.findings?.(button),
  );
  add(
    "settings",
    "Открыть настройки",
    RoomAssets.settings.box,
    art.parts.get("settings"),
    (button) => callbacks.settings?.(button),
  );

  // Все касания от 44 CSS px; две плакетки имеют непересекающиеся зоны.
  function fit() {
    metrics = art.fit();
    const { scale: s, x, y } = metrics;
    if (!s) return;
    for (const [key,item] of items) {
      const {button}=item;
      const box=metrics.mapBox ? metrics.mapBox(key,item.box):item.box;
      const w = Math.max(44, box[2] * s),
        h = Math.max(44, box[3] * s),
        cx = x + (box[0] + box[2] / 2) * s,
        cy = y + (box[1] + box[3] / 2) * s;
      Object.assign(button.style, {
        left: cx - w / 2 + "px",
        top: cy - h / 2 + "px",
        width: w + "px",
        height: h + "px",
      });
    }
    const a = items.get("book").button,
      b = items.get("settings").button,
      ra = a.getBoundingClientRect(),
      rb = b.getBoundingClientRect(),
      overlap = ra.right - rb.left;
    if (overlap > 0) {
      a.style.left = parseFloat(a.style.left) - overlap / 2 + "px";
      b.style.left = parseFloat(b.style.left) + overlap / 2 + "px";
    }
    if(!metrics.mapBox){
    const chest = items.get("chest").button.getBoundingClientRect(),
      book = a.getBoundingClientRect();
    // Узкая бирка получает 44 px без захвата соседней шкатулки.
    const glasses = items.get("clue-dark-gift-glasses").button,
      glassesBounds = glasses.getBoundingClientRect();
    if (
      chest.right > glassesBounds.left &&
      chest.bottom > glassesBounds.top &&
      chest.top < glassesBounds.bottom
    )
      glasses.style.left =
        parseFloat(glasses.style.left) +
        (chest.right - glassesBounds.left + 0.25) +
        "px";
    if (
      chest.right > book.left &&
      chest.bottom > book.top &&
      chest.top < book.bottom
    ) {
      const shift = chest.right - book.left + 0.25;
      a.style.left = parseFloat(a.style.left) + shift + "px";
      b.style.left = parseFloat(b.style.left) + shift + "px";
    }
    }
    // Пересечение двух зон делим по ближайшей оси. Скрытая пара створка/подарок не участвует.
    const targets=[...items.values()].map(item=>item.button).filter(button=>!button.hidden);
    for(let round=0;round<10;round++){
      for(let i=0;i<targets.length;i++){
        const a=targets[i],box=a.getBoundingClientRect();
        for(let j=i+1;j<targets.length;j++){
          const b=targets[j],other=b.getBoundingClientRect();
          const dx=Math.min(box.right,other.right)-Math.max(box.left,other.left);
          const dy=Math.min(box.bottom,other.bottom)-Math.max(box.top,other.top);
          if(dx<=0||dy<=0)continue;
          const axis=dx<dy?'left':'top',dist=(Math.min(dx,dy)+.1)*(box[axis]<other[axis]?1:-1)/2;
          a.style[axis]=parseFloat(a.style[axis])-dist+'px';
          b.style[axis]=parseFloat(b.style[axis])+dist+'px';
        }
      }
      for(const button of targets){
        button.style.left=Math.max(0,Math.min(parseFloat(button.style.left),metrics.viewport.width-parseFloat(button.style.width)))+'px';
        button.style.top=Math.max(0,Math.min(parseFloat(button.style.top),metrics.viewport.height-parseFloat(button.style.height)))+'px';
      }
    }
    const morphs = art.room.querySelectorAll("#object-focus feMorphology");
    morphs[0].setAttribute("radius", 5 / s);
    morphs[1].setAttribute("radius", 2.2 / s);
  }
  function restore() {
    const state = AdventState.get();
    for (const day of AdventDays) {
      const on = state.openedDoorIds.includes(day.number);
      if (on) opened.add(day.number);
      art.door(day.number, on ? 1 : 0);
      items.get("door-" + day.number).button.hidden = on;
      items.get("gift-" + day.number).button.hidden = !on;
    }
    for (const clue of ChestReviewData.clues) {
      const found = state.foundClueIds.includes(clue.id);
      art.parts.get("tag-" + clue.symbol).style.display = found ? "none" : "";
      items.get("clue-" + clue.id).button.hidden = found;
    }
    art.chest(state.chestOpened ? 1 : 0);
  }
  // Копия летит к видимому центру книги, не меняя постоянный предмет в нише.
  async function fly(day) {
    const sourceNode = art.room.querySelector(`[data-gift="${day.gift}"]`),
      bookNode = art.parts.get("book");
    const copy = AdventGiftArt.make(day.gift, "flying-gift");
    document.body.append(copy);
    await AdventRoomMotion.animate((p) => {
      const source = sourceNode.getBoundingClientRect(),
        book = bookNode.getBoundingClientRect();
      const start = {
          x: source.x + source.width / 2,
          y: source.y + source.height / 2,
        },
        end = { x: book.x + book.width / 2, y: book.y + book.height / 2 };
      Object.assign(copy.style, {
        width: source.width + "px",
        height: source.height + "px",
        left: source.x + "px",
        top: source.y + "px",
        transform: `translate(${(end.x - start.x) * p}px,${(end.y - start.y) * p - Math.sin(p * Math.PI) * 32}px) scale(${1 - p * 0.68})`,
        opacity: p > 0.85 ? (1 - p) / 0.15 : 1,
      });
    }, 650);
    copy.remove();
  }
  window.AdventRoom = {
    init(value) {
      callbacks = value;
      restore();
      fit();
    },
    fit,
    restore,
    fly,
    hideClue(clue) {
      art.parts.get("tag-" + clue.symbol).style.display = "none";
      items.get("clue-" + clue.id).button.hidden = true;
    },
    openChest() {
      return AdventRoomMotion.animate(art.chest, 650);
    },
    button: (key) => items.get(key)?.button,
    snapshot: () => ({
      opened: [...opened],
      controls: items.size,
      metrics: metrics
        ? { scale: metrics.scale, x: metrics.x, y: metrics.y }
        : null,
    }),
  };
})();

;
/* js/snow-model.js */
"use strict";
// Модель снега: накопление по времени и отдельная обработка сметания.
(() => {
  class SnowModel {
    constructor(width, height, rect, radius = 24, random = Math.random) {
      this.random = random;
      this.time = 0;
      this.spawned = 0;
      this.landed = { top: 0, bottom: 0 };
      this.budget = 0;
      this.flakes = [];
      this.resize(width, height, rect, radius);
      this.seedStart();
      // Небольшое начальное количество летящих снежинок.
      for (let i = 0; i < Math.round((width * height) / 9000); i++)
        this.addFlake(true);
    }
    seedStart() {
      // Стартовый слой создаётся один раз, без восстановления после сметания.
      for (const bank of [this.top, this.bottom]) {
        for (let i = 0; i < bank.heights.length; i++) {
          const u = i / (bank.heights.length - 1);
          const depth =
            4 +
            0.55 * Math.sin(u * 8 * Math.PI + 0.4) +
            0.35 * Math.sin(u * 21 * Math.PI + 2) +
            0.15 * Math.cos(u * 43);
          const taper =
            bank.kind === "top" ? Math.min(1, u * 35, (1 - u) * 35) : 1;
          bank.heights[i] = Math.min(this.limit(bank, i), depth * taper);
        }
      }
    }
    resize(width, height, rect, radius) {
      this.width = width;
      this.height = height;
      this.rect = {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        width: rect.width,
      };
      this.radius = radius;
      const makeBank = (kind, start, length, old) => {
        const n = Math.max(2, Math.ceil(length / 4) + 1);
        const heights = new Float64Array(n);
        const pending = new Float64Array(n);
        for (let i = 0; i < n; i++) {
          const u = i / (n - 1);
          if (old) {
            const pos = u * (old.heights.length - 1),
              j = Math.floor(pos),
              f = pos - j;
            heights[i] =
              old.heights[j] * (1 - f) +
              old.heights[Math.min(j + 1, old.heights.length - 1)] * f;
            pending[i] =
              old.pending[j] * (1 - f) +
              old.pending[Math.min(j + 1, old.pending.length - 1)] * f;
          }
        }
        return {
          kind,
          start,
          length,
          step: length / (n - 1),
          heights,
          pending,
        };
      };
      this.top = makeBank("top", rect.left, rect.width, this.top);
      this.bottom = makeBank("bottom", 0, width, this.bottom);
      this.rate = Math.max(4, width * 0.0075); // Снежинок в секунду, независимо от движения указателя.
      this.flakes = this.flakes.filter(
        (f) => f.x >= 0 && f.x <= width && f.y <= height,
      );
      this.clampBanks();
    }
    baseY(bank, x) {
      if (bank.kind === "bottom") return this.height + 1;
      const r = this.rect,
        radius = this.radius;
      const dx =
        x < r.left + radius
          ? x - r.left - radius
          : x > r.right - radius
            ? x - r.right + radius
            : 0;
      return r.top + radius - Math.sqrt(Math.max(0, radius * radius - dx * dx));
    }
    limit(bank, i) {
      const u = i / (bank.heights.length - 1);
      const cap =
        bank.kind === "top"
          ? Math.min(30, Math.max(2, this.rect.top - 4))
          : Math.min(38, Math.max(2, this.height - this.rect.bottom - 5));
      const edge = bank.kind === "top" ? Math.min(1, u * 25, (1 - u) * 25) : 1;
      return (
        cap *
        edge *
        (0.78 + 0.12 * Math.sin(u * 21 + 1) + 0.08 * Math.sin(u * 49))
      );
    }
    clampBanks() {
      for (const bank of [this.top, this.bottom])
        for (let i = 0; i < bank.heights.length; i++)
          bank.heights[i] = Math.min(bank.heights[i], this.limit(bank, i));
    }
    heightAt(bank, x) {
      const pos = Math.max(
        0,
        Math.min(bank.heights.length - 1, (x - bank.start) / bank.step),
      );
      const i = Math.floor(pos),
        f = pos - i;
      return (
        bank.heights[i] * (1 - f) +
        bank.heights[Math.min(i + 1, bank.heights.length - 1)] * f
      );
    }
    addFlake(initial = false) {
      const r = this.random;
      this.flakes.push({
        x: r() * this.width,
        y: initial ? r() * this.height : -5,
        r: 0.7 + r() * 1.3,
        speed: 28 + r() * 27,
        phase: r() * Math.PI * 2,
        front: r() < 0.45,
      });
      if (!initial) this.spawned++;
    }
    deposit(bank, x, area) {
      const radius = 28;
      const indices = [],
        weights = [];
      let sum = 0;
      for (
        let i = Math.max(0, Math.floor((x - radius - bank.start) / bank.step));
        i < bank.heights.length && bank.start + i * bank.step <= x + radius;
        i++
      ) {
        const d = (bank.start + i * bank.step - x) / radius;
        const weight = Math.exp(-d * d * 3);
        indices.push(i);
        weights.push(weight);
        sum += weight;
      }
      if (!sum) return;
      // Оседание добавляется постепенно, без скачка силуэта.
      indices.forEach((i, k) => {
        bank.pending[i] = Math.min(
          Math.max(0, this.limit(bank, i) - bank.heights[i]),
          bank.pending[i] + (area * 0.18 * weights[k]) / (sum * bank.step),
        );
      });
      this.landed[bank.kind]++;
    }
    relax(bank, dt) {
      const a = bank.heights,
        next = a.slice();
      // Боковой перенос сглаживает склон, сохраняя массу снега.
      for (let i = 0; i < a.length - 1; i++) {
        const flow = (a[i] - a[i + 1]) * Math.min(0.18, dt * 1.4);
        next[i] -= flow;
        next[i + 1] += flow;
      }
      bank.heights = next;
    }
    settle(bank, dt) {
      const fraction = 1 - Math.exp(-dt / 8);
      for (let i = 0; i < bank.heights.length; i++) {
        const rise = Math.min(
          bank.pending[i] * fraction,
          0.055 * dt,
          Math.max(0, this.limit(bank, i) - bank.heights[i]),
        );
        bank.heights[i] += rise;
        bank.pending[i] -= rise;
      }
    }
    advance(dt) {
      this.time += dt;
      this.budget += dt * this.rate;
      while (this.budget >= 1) {
        this.addFlake();
        this.budget--;
      }
      const r = this.rect;
      this.flakes = this.flakes.filter((f) => {
        const previous = f.y;
        f.y += f.speed * dt;
        f.x += Math.sin(this.time * 0.45 + f.phase) * dt * 4;
        if (f.front && f.x >= r.left && f.x <= r.right) {
          const topY = this.baseY(this.top, f.x) - this.heightAt(this.top, f.x);
          if (previous <= topY + f.r && f.y + f.r >= topY) {
            this.deposit(this.top, f.x, 27 * f.r * f.r);
            return false;
          }
        }
        const floorY =
          this.baseY(this.bottom, f.x) - this.heightAt(this.bottom, f.x);
        if (f.y + f.r >= floorY) {
          this.deposit(this.bottom, f.x, 27 * f.r * f.r);
          return false;
        }
        return f.x >= -10 && f.x <= this.width + 10;
      });
      this.settle(this.top, dt);
      this.settle(this.bottom, dt);
      this.relax(this.top, dt);
      this.relax(this.bottom, dt);
      this.clampBanks();
    }
    sweep(x, y) {
      const r = this.rect;
      let bank = null;
      if (
        x >= r.left &&
        x <= r.right &&
        Math.abs(y - this.baseY(this.top, x)) < 36
      )
        bank = this.top;
      else if (y > this.height - 50) bank = this.bottom;
      if (!bank) return false;
      const brush = 34;
      for (let i = 0; i < bank.heights.length; i++) {
        const dx = Math.abs(bank.start + i * bank.step - x);
        if (dx < brush) {
          const keep = Math.pow(dx / brush, 4);
          bank.heights[i] *= keep;
          bank.pending[i] *= keep;
        }
      }
      return true;
    }
    snapshot() {
      return {
        time: this.time,
        spawned: this.spawned,
        rate: this.rate,
        landed: { ...this.landed },
        falling: this.flakes.length,
        top: Array.from(this.top.heights),
        bottom: Array.from(this.bottom.heights),
      };
    }
  }
  globalThis.AdventSnowModel = SnowModel;
})();

;
/* js/welcome-particles.js */
"use strict";
// Только данные/рисование приветствия: кадром и canvas владеет общий snow.js.
window.WelcomeParticleField = class WelcomeParticleField {
  constructor(random = Math.random) {
    this.random = random;
    this.width = this.height = this.time = 0;
    this.quiet = null;
    this.ink = "#fff4e3";
    this.presentation = "normal";
    this.snowEnabled = true;
    this.births = 0;
    this.flakes = Array.from({ length: 64 }, () => this.resetFlake({}, true));
    this.trail = [];
    this.pool = [];
    this.emitted = this.peak = this.allocated = 0;
    this.pointer = { x: 0, y: 0 };
    this.anchor = { x: 0, y: 0 };
    this.pending = this.hasAnchor = false;
    this.carry = 0;
    // Те же восемь тонких лучей, что у CSS-звёзд ёлки.
    this.star = new Path2D();
    for (let i = 0; i < 16; i++) {
      const angle = -Math.PI / 2 + i * Math.PI / 8,
        radius = i % 2 ? 0.1847759065 : 1,
        x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
      if (i) this.star.lineTo(x, y);
      else this.star.moveTo(x, y);
    }
    this.star.closePath();
  }
  get limit() { return this.presentation === "light" ? 8 : 20; }

  // Независимые случайные координаты; при выходе частица рождается заново сверху.
  resetFlake(flake, initial = false) {
    const r = this.random, depth = 0.2 + r() * 0.8;
    Object.assign(flake, {
      x: r(), y: initial ? r() : -0.02,
      size: 0.45 + depth * 1.05,
      alpha: 0.1 + depth * 0.18,
      speed: 4 + depth * 7 + r() * 5,
      drift: (r() - 0.5) * 6,
      sway: 1.5 + r() * 3.5,
      frequency: 0.3 + r() * 0.55,
      phase: r() * Math.PI * 2,
    });
    this.births++;
    return flake;
  }
  resize(width, height, quiet, ink) {
    this.width = width; this.height = height;
    this.quiet = quiet; this.ink = ink || "#fff4e3";
  }
  forgetPointer() { this.pending = this.hasAnchor = false; this.carry = 0; }
  clearTrail() {
    this.forgetPointer();
    while (this.trail.length) this.pool.push(this.trail.pop());
  }
  setPresentation(value) {
    this.presentation = value;
    if (value === "still") this.clearTrail();
    while (this.trail.length > this.limit) this.pool.push(this.trail.shift());
  }
  move(x, y) {
    if (this.presentation === "still") return;
    this.pointer.x = x; this.pointer.y = y;
    this.pending = true;
  }
  emit(x, y) {
    let particle;
    if (this.trail.length >= this.limit) particle = this.trail.shift();
    else if (this.pool.length) particle = this.pool.pop();
    else { particle = {}; this.allocated++; }
    const r = this.random;
    Object.assign(particle, {
      x: x + (r() - 0.5) * 5, y: y + (r() - 0.5) * 5,
      age: 0, life: 0.36 + r() * 0.18,
      size: 1.8 + r() * 2.4, alpha: 0.5 + r() * 0.25,
      rotation: r() * Math.PI / 4, turn: (r() - 0.5) * 0.8,
      vx: (r() - 0.5) * 6, vy: 4 + r() * 8,
    });
    this.trail.push(particle);
    this.emitted++;
    this.peak = Math.max(this.peak, this.trail.length);
  }
  // События указателя объединяются до кадра: нет DOM-узлов/рисования на каждое событие.
  flushPointer() {
    if (!this.pending) return;
    this.pending = false;
    const p = this.pointer, a = this.anchor;
    if (!this.hasAnchor) {
      a.x = p.x; a.y = p.y; this.hasAnchor = true; return;
    }
    const dx = p.x - a.x, dy = p.y - a.y, distance = Math.hypot(dx, dy);
    if (distance > 0) {
      const length = Math.min(distance, 100), spacing = this.presentation === "light" ? 22 : 14;
      if (distance > 100) this.carry = 0;
      this.carry += length;
      const count = Math.min(4, Math.floor(this.carry / spacing));
      this.carry %= spacing;
      for (let i = 0; i < count; i++) {
        const behind = length * (1 - (i + 0.5) / count);
        this.emit(p.x - dx / distance * behind, p.y - dy / distance * behind);
      }
    }
    a.x = p.x; a.y = p.y;
  }
  advance(dt) {
    this.time += dt;
    if (this.snowEnabled && this.presentation !== "still" && this.width && this.height) {
      for (const f of this.flakes) {
        f.x += (f.drift + Math.sin(this.time * f.frequency + f.phase) * f.sway) * dt / this.width;
        f.y += f.speed * dt / this.height;
        if (f.y > 1.025 || f.x < -0.03 || f.x > 1.03) this.resetFlake(f);
      }
    }
    for (let i = this.trail.length - 1; i >= 0; i--) {
      const p = this.trail[i];
      p.age += dt;
      if (p.age >= p.life) { this.pool.push(p); this.trail.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.rotation += p.turn * dt;
    }
  }
  needsFrame() {
    return this.presentation !== "still" && (this.snowEnabled || this.pending || this.trail.length > 0);
  }
  draw(ctx) {
    ctx.save();
    ctx.fillStyle = this.ink;
    if (this.snowEnabled) {
      const step = this.presentation === "light" ? 3 : 1;
      for (let i = 0; i < this.flakes.length; i += step) {
        const f = this.flakes[i], x = f.x * this.width, y = f.y * this.height;
        let quiet = 1;
        if (this.quiet) {
          const q = this.quiet, dx = Math.max(q.left - x, 0, x - q.right),
            dy = Math.max(q.top - y, 0, y - q.bottom);
          quiet = 0.1 + 0.9 * Math.min(1, Math.hypot(dx, dy) / 48);
        }
        const edge = Math.max(0, Math.min(1, y / 18, (this.height - y) / 24));
        ctx.globalAlpha = f.alpha * quiet * edge;
        ctx.beginPath(); ctx.arc(x, y, f.size, 0, Math.PI * 2); ctx.fill();
      }
    }
    for (const p of this.trail) {
      const progress = p.age / p.life, size = p.size * (1 - progress * 0.4);
      ctx.save();
      ctx.globalAlpha = p.alpha * Math.pow(1 - progress, 1.3);
      ctx.translate(p.x, p.y); ctx.rotate(p.rotation); ctx.scale(size, size);
      ctx.shadowColor = this.ink;
      ctx.shadowBlur = this.presentation === "light" ? 0 : 4;
      ctx.fill(this.star);
      ctx.restore();
    }
    ctx.restore();
  }
  snapshot() {
    return {
      time: this.time, flakes: this.flakes.length, births: this.births,
      snowEnabled: this.snowEnabled, trailCount: this.trail.length,
      trailLimit: this.limit, trailPeak: this.peak, trailAllocated: this.allocated,
      trailEmitted: this.emitted, trailPending: this.pending,
    };
  }
};

;
/* js/snow.js */
"use strict";
// Общий контроллер: геометрия рамки, отрисовка, пауза и сметание.
(() => {
  const canvas = document.querySelector("#snow"),
    ctx = canvas.getContext("2d");
  let modal = document.querySelector(".welcome");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const topBrush = document.querySelector(".snow-brush-top"),
    bottomBrush = document.querySelector(".snow-brush-bottom");
  let model,
    frame = null,
    last = null,
    residual = 0,
    renderedAt = 0,
    running = true;
  let activeSurface = null,
    paintFrame = null;
  // Варианты отрисовки: обычный, лёгкий и неподвижный.
  let presentation = "normal";
  // Полноэкранное приветствие использует тот же canvas/цикл без залежей рамки.
  // Модель обычных окон остаётся замороженной и не теряет сметённые участки.
  const sceneField = new WelcomeParticleField();
  let sceneWidth = 0, sceneHeight = 0;
  const isWelcomeScene = () => activeSurface === "welcome-scene";
  let touches = new Map();
  const hasSurface = () => activeSurface !== null && modal?.isConnected;
  function resize() {
    // Вертикальный экран не меняет сохранённую геометрию снега.
    
    if (!hasSurface()) return;
    const width = innerWidth,
      height = innerHeight,
      r = modal.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width * d;
    canvas.height = height * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (isWelcomeScene()) {
      sceneWidth = width;
      sceneHeight = height;
      const header = modal.querySelector(".modal-header").getBoundingClientRect(),
        copy = modal.querySelector(".copy").getBoundingClientRect();
      const quiet = { left: copy.left - 24, right: copy.right + 24, top: header.top - 24, bottom: copy.bottom + 24 };
      sceneField.resize(width, height, quiet, getComputedStyle(modal).getPropertyValue("--paper").trim());
      paint();
      return;
    }
    const radius = parseFloat(getComputedStyle(modal).borderRadius);
    if (model) model.resize(width, height, r, radius);
    else model = new AdventSnowModel(width, height, r, radius);
    const zoneTop = Math.max(0, r.top - 36);
    const edgePoints = [];
    for (let i = 32; i >= 0; i--) {
      const x = r.left + (r.width * i) / 32;
      edgePoints.push(
        x - r.left + "px " + (model.baseY(model.top, x) + 6 - zoneTop) + "px",
      );
    }
    Object.assign(topBrush.style, {
      left: r.left + "px",
      top: zoneTop + "px",
      width: r.width + "px",
      height: r.top - zoneTop + radius + 7 + "px",
      clipPath: "polygon(0 0,100% 0," + edgePoints.join(",") + ")",
    });
    bottomBrush.style.height =
      Math.min(48, Math.max(8, height - r.bottom - 2)) + "px";
    paint();
  }
  function path(points) {
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length - 1; i++)
      ctx.quadraticCurveTo(
        points[i].x,
        points[i].y,
        (points[i].x + points[i + 1].x) / 2,
        (points[i].y + points[i + 1].y) / 2,
      );
    ctx.lineTo(points.at(-1).x, points.at(-1).y);
  }
  function bankShape(bank) {
    const points = Array.from(bank.heights, (h, i) => {
      const x = bank.start + i * bank.step;
      return { x, y: model.baseY(bank, x) - h };
    });
    const base = bank.kind === "bottom" ? model.height : model.rect.top;
    const shade = ctx.createLinearGradient(0, base - 30, 0, base + 4);
    shade.addColorStop(0, "#ffffff");
    shade.addColorStop(0.65, "#f0f4f9");
    shade.addColorStop(1, "#cbd8e4");
    ctx.fillStyle = shade;
    ctx.beginPath();
    path(points);
    for (let i = points.length - 1; i >= 0; i--)
      ctx.lineTo(points[i].x, model.baseY(bank, points[i].x) + 0.5);
    ctx.closePath();
    ctx.fill();
  }
  function paint() {
    if (isWelcomeScene()) {
      ctx.clearRect(0, 0, sceneWidth, sceneHeight);
      sceneField.draw(ctx);
      return;
    }
    if (!model) return;
    if (!hasSurface()) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
    const r = model.rect;
    ctx.clearRect(0, 0, model.width, model.height);
    if (!hasSurface()) return;
    for (const [index, f] of model.flakes.entries()) {
      if (presentation === "still") break;
      if (presentation === "light" && index % 3 !== 0) continue;
      // Снежинки видны только за пределами рамки.
      if (
        f.x > r.left - 3 &&
        f.x < r.right + 3 &&
        f.y > r.top - 4 &&
        f.y < r.bottom + 3
      )
        continue;
      ctx.fillStyle = "#f1f6ffb0";
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      if (presentation !== "light") {
        ctx.fillStyle = "#f1f6ff22";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    bankShape(model.top);
    bankShape(model.bottom);
  }
  function tick(timestamp) {
    frame = null;
    if (!running || !hasSurface() || document.hidden || motion.matches) {
      last = null;
      return;
    }
    if (last !== null) residual += Math.min(0.1, (timestamp - last) / 1000);
    last = timestamp;
    while (residual >= 1 / 60) {
      if (isWelcomeScene()) sceneField.advance(1 / 60);
      else model.advance(1 / 60);
      residual -= 1 / 60;
    }
    if (isWelcomeScene()) sceneField.flushPointer();
    const sceneIdle = isWelcomeScene() && !sceneField.needsFrame();
    if (timestamp - renderedAt >= 1000 / 30 || sceneIdle) {
      paint();
      renderedAt = timestamp;
    }
    if (sceneIdle) { last = null; residual = 0; }
    schedule();
  }
  function schedule() {
    if (
      frame === null &&
      running &&
      hasSurface() &&
      !document.hidden &&
      (!isWelcomeScene() || sceneField.needsFrame()) &&
      !motion.matches
    )
      frame = requestAnimationFrame(tick);
  }
  function pause() {
    sceneField.clearTrail();
    running = false;
    if (frame !== null) cancelAnimationFrame(frame);
    if (paintFrame !== null) cancelAnimationFrame(paintFrame);
    paintFrame = null;
    frame = null;
    last = null;
    residual = 0;
  }
  function resume() {
    running = true;
    last = null;
    schedule();
  }
  function queuePaint() {
    if (
      !hasSurface() ||
      document.hidden ||
      frame !== null ||
      paintFrame !== null
    )
      return;
    paintFrame = requestAnimationFrame(() => {
      paintFrame = null;
      paint();
    });
  }
  const geometryObserver = new ResizeObserver(resize);
  function setSurface(kind, element = modal) {
    // Одна модель и один canvas переиспользуются между окнами.
    pause();
    if (activeSurface !== null && modal) geometryObserver.unobserve(modal);
    activeSurface =
      ["welcome", "welcome-scene", "day", "bonus"].includes(kind) ? kind : null;
    canvas.hidden =
      topBrush.hidden =
      bottomBrush.hidden =
        activeSurface === null;
    if (isWelcomeScene()) topBrush.hidden = bottomBrush.hidden = true;
    touches.clear();
    previousMouse = null;
    if (activeSurface === null) {
      paint();
      return;
    }
    if (
      !element?.isConnected ||
      typeof element.getBoundingClientRect !== "function"
    )
      throw new TypeError("Snow requires a connected frame element");
    modal = element;
    if (hasSurface()) geometryObserver.observe(modal);
    resize();
    resume();
  }
  function sweepSegment(x, y, previous) {
    if (!hasSurface() || isWelcomeScene()) return;
    const count = previous
      ? Math.max(1, Math.ceil(Math.hypot(x - previous.x, y - previous.y) / 8))
      : 1;
    let changed = false;
    for (let i = 1; i <= count; i++) {
      const u = i / count;
      changed =
        model.sweep(
          previous ? previous.x + (x - previous.x) * u : x,
          previous ? previous.y + (y - previous.y) * u : y,
        ) || changed;
    }
    // Частые события указателя объединяются в одну отрисовку.
    if (changed) queuePaint();
  }
  let previousMouse = null;
  document.addEventListener(
    "pointermove",
    (e) => {
      if (isWelcomeScene()) {
        if (e.pointerType !== "touch" && running && !document.hidden && presentation !== "still") {
          sceneField.move(e.clientX, e.clientY);
          schedule();
        }
        return;
      }
      if (e.pointerType === "touch") {
        if (!touches.has(e.pointerId)) return;
        sweepSegment(e.clientX, e.clientY, touches.get(e.pointerId));
        touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      } else {
        sweepSegment(e.clientX, e.clientY, previousMouse);
        previousMouse = { x: e.clientX, y: e.clientY };
      }
    },
    { passive: true },
  );
  document.addEventListener(
    "pointerleave",
    () => {
      previousMouse = null;
      sceneField.forgetPointer();
    },
    { passive: true },
  );
  for (const target of [topBrush, bottomBrush]) {
    target.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      target.setPointerCapture(e.pointerId);
    });
  }
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
    document.addEventListener(type, (e) => touches.delete(e.pointerId), {
      passive: true,
    });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
    else resume();
  });
  motion.addEventListener("change", () => {
    if (motion.matches) pause();
    else resume();
    paint();
  });
  if (hasSurface()) geometryObserver.observe(modal);
  addEventListener("resize", resize);
  resize();
  schedule();
  function setPresentation(value) {
    presentation = ["normal", "light", "still"].includes(value)
      ? value
      : "normal";
    sceneField.setPresentation(presentation);
    paint();
  }
  window.adventSnow = {
    snapshot: () => ({
      ...(model
        ? model.snapshot()
        : {
            time: 0,
            spawned: 0,
            rate: 0,
            landed: { top: 0, bottom: 0 },
            falling: 0,
            top: [],
            bottom: [],
          }),
      loopScheduled: frame !== null,
      activeSurface,
      sceneTime: sceneField.time,
      sceneFlakes: sceneField.flakes.length,
      sceneSnowEnabled: sceneField.snowEnabled,
      sceneInk: sceneField.ink,
      trailCount: sceneField.trail.length,
      trailLimit: sceneField.limit,
      trailPeak: sceneField.peak,
      trailAllocated: sceneField.allocated,
      trailEmitted: sceneField.emitted,
      presentation,
      canvasCount: document.querySelectorAll("#snow").length,
    }),
    pause,
    resume,
    setSurface,
    setPresentation,
    setSceneSnow(enabled) {
      sceneField.snowEnabled = Boolean(enabled);
      if (isWelcomeScene()) { paint(); schedule(); }
    },
  };
  if (new URLSearchParams(location.search).has("check"))
    window.adventSnow.check = {
      advance(seconds) {
        for (let t = 0; t < seconds - 1e-8; t += 1 / 60) {
          if (isWelcomeScene()) sceneField.advance(1 / 60);
          else model?.advance(1 / 60);
        }
        paint();
      },
      sweep: (x, y) => {
        if (!isWelcomeScene()) model?.sweep(x, y);
        paint();
      },
      sceneParticles: () => sceneField.flakes.map(f => ({ ...f })),
      trailParticles: () => sceneField.trail.map(p => ({ ...p })),
    };
})();

;
/* js/data/welcome-scene.js */
"use strict";
// Одна неизменённая пользовательская дорожка: финальный импульс звезды около 6,08с.
window.WelcomeSceneConfig = {
  audio: { file: "assets/audio/welcome/tree-and-star.mp3", volume: 0.65 },
  crownAt: 6.08,
  starFade: 0.2,
  crownFade: 0.6,
  arms: 2,
  starsPerArm: 100,
  turnSeconds: 24,
  // Запас включает перспективное увеличение, ореолы и все фазы вращения.
  bounds: { heightEm: 22.5, widthEm: 15.5 },
};

;
/* js/welcome-scene.js */
"use strict";
(() => {
  const config = WelcomeSceneConfig,
    root = document.getElementById("welcome-tree"),
    art = root.parentElement,
    spirals = root.querySelector(".welcome-tree-spirals"),
    replay = document.getElementById("welcome-replay");
  const state = { active: false, visible: false, motion: false, light: false, sound: true };
  let opened = false, animating = false, audio = null, serial = 0,
    blocked = false, audioFailed = false, audioWanted = false,
    starts = 0, crownAudioTime = null,
    pending = false, waitingForAudio = false, audioWaitTimer = null;
  const audioWaitLimit = 1500;
  const random = seed => {
    const value = Math.sin(seed * 999) * 10000;
    return value - Math.floor(value);
  };
  root.style.setProperty("--tree-assemble", (config.crownAt - config.starFade) + "s");
  root.style.setProperty("--tree-crown-at", config.crownAt + "s");
  root.style.setProperty("--tree-star-fade", config.starFade + "s");
  root.style.setProperty("--tree-crown-fade", config.crownFade + "s");
  root.style.setProperty("--tree-turn", config.turnSeconds + "s");

  // Узлы создаются один раз; декоративных таймеров и собственных rAF нет.
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < config.arms; i++) {
    for (let j = 0; j < config.starsPerArm; j++) {
      const spark = document.createElement("div"), index = i * config.starsPerArm + j;
      spark.className = "welcome-tree-spark";
      for (const [key, value] of Object.entries({
        i, j,
        rox: (random(index + 1) - 0.5) * 0.35,
        roy: (random(index + 2) - 0.5) * 0.25,
        roz: (random(index + 3) - 0.5) * 0.35,
        sf: 0.45 + random(index + 4) * 0.45,
      })) spark.style.setProperty("--" + key, Number(value).toFixed(3));
      fragment.append(spark);
    }
  }
  spirals.append(fragment);

  function fit() {
    const bounds = art.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const padding = bounds.width < 180 ? 8 : bounds.height <= 400 ? 16 : 24;
    const unit = Math.min(
      (bounds.height - padding * 2) / config.bounds.heightEm,
      (bounds.width - padding * 2) / config.bounds.widthEm,
    );
    root.style.setProperty("--tree-unit", Math.max(1, unit).toFixed(3) + "px");
  }

  new ResizeObserver(fit).observe(art);
  const greeting = document.getElementById("welcome");
  const paragraph = greeting.querySelector(".copy p");
  new ResizeObserver(() => {
    greeting.classList.toggle("large-text", parseFloat(getComputedStyle(paragraph).fontSize) > 24);
  }).observe(paragraph);
  // Фактическая высота общего предупреждения резервируется только в приветствии.
  const notice = document.getElementById("storage-notice");
  new ResizeObserver(() => {
    const height = notice.hidden ? 0 : notice.getBoundingClientRect().height,
      screen = document.getElementById("welcome");
    screen.classList.toggle("has-storage-notice", height > 0);
    screen.style.setProperty("--welcome-notice-height", height + "px");
  }).observe(notice);

  function prepareAudio() {
    // После ошибки декодирования новый явный повтор получает новый media-элемент.
    if (audio?.error) { audio.pause(); audio = null; }
    if (audio) return audio;
    audio = new Audio(config.audio.file);
    const voice = audio;
    audio.preload = "auto";
    audio.volume = config.audio.volume;
    audio.loop = false;
    // Реальное начало/возобновление и редкие штатные timeupdate удерживают
    // сборку у часов аудио, включая задержку устройства вывода и буферизацию.
    audio.addEventListener("playing", () => {
      if (audio !== voice) return;
      if (!canSound()) { audio.pause(); return; }
      clearAudioWait();
      waitingForAudio = false;
      alignToAudio();
      applyPause();
    });
    audio.addEventListener("waiting", () => {
      if (audio !== voice || !canSound() || !animating) return;
      waitForAudio();
    });
    audio.addEventListener("timeupdate", () => {
      if (audio !== voice || !animating || !canSound() || waitingForAudio) return;
      const animations = root.getAnimations({ subtree: true }),
        crown = animations.find(a => a.animationName === "welcomeTreeCrownIn");
      if (crown && Math.abs(Number(crown.currentTime) - audio.currentTime * 1000) > 40)
        alignToAudio(animations);
    });
    audio.addEventListener("ended", () => {
      if (audio !== voice) return;
      serial++;
      clearAudioWait();
      pending = false;
      waitingForAudio = false;
      audioWanted = false;
      applyPause();
      updateReplay();
    });
    audio.addEventListener("error", () => {
      if (audio === voice && canSound()) releaseFailedAudio();
    });
    return audio;
  }
  const canMove = () => state.active && state.visible && !state.motion;
  const canSound = () => canMove() && state.sound && audioWanted;

  // Сохраняем согласованный повтор без дополнительного шага включения звука.
  function updateReplay() {
    replay.disabled = state.motion;
    const label = state.motion ? "Анимация отключена настройками" :
      audioFailed ? "Попробовать воспроизвести озвучку ещё раз" :
      state.sound ? "Повторить анимацию со звуком" : "Повторить анимацию";
    replay.setAttribute("aria-label", label);
    replay.title = label;
  }
  function applyPause() {
    root.dataset.treePaused = String(!canMove() || waitingForAudio);
  }
  function clearAudioWait() {
    clearTimeout(audioWaitTimer);
    audioWaitTimer = null;
  }
  function releaseFailedAudio() {
    // Ошибка/незавершённый play не должны удерживать всю сцену на паузе.
    // Поздний ответ прежней попытки уже не вправе перемотать сборку назад.
    serial++;
    clearAudioWait();
    pending = false;
    waitingForAudio = false;
    audioWanted = false;
    audioFailed = true;
    if (audio) audio.pause();
    applyPause();
    updateReplay();
    if (state.active) document.getElementById("announcer").textContent =
      "Не получилось воспроизвести озвучку. Попробуйте ещё раз.";
  }
  function waitForAudio() {
    waitingForAudio = animating;
    // Краткая буферизация сохраняет синхронизацию. При длительном ожидании
    // сборка продолжается без звука; повтор озвучки остаётся явным действием.
    if (audioWaitTimer === null && canSound()) audioWaitTimer = setTimeout(() => {
      audioWaitTimer = null;
      if (canSound() && (pending || waitingForAudio)) releaseFailedAudio();
    }, audioWaitLimit);
    applyPause();
  }
  function pauseAudio() {
    serial++;
    clearAudioWait();
    pending = false;
    waitingForAudio = false;
    if (audio) audio.pause();
    applyPause();
  }
  function stopAudio() {
    pauseAudio();
    audioWanted = false;
    if (audio) audio.currentTime = 0;
  }
  // При действительном старте/возврате звука совмещаем только сборку и звезду.
  function alignToAudio(animations = root.getAnimations({ subtree: true })) {
    if (!animating || !audio || audio.paused) return;
    const time = audio.currentTime * 1000;
    for (const animation of animations) {
      if (["welcomeTreeSparkIn", "welcomeTreeCrownIn"].includes(animation.animationName))
        animation.currentTime = time;
    }
  }
  function playAudio() {
    if (!canSound() || blocked || audioFailed || pending) return;
    const voice = prepareAudio();
    if (!voice.paused) return;
    const token = ++serial;
    pending = true;
    waitForAudio();
    voice.play().then(() => {
      // Ответ прежнего play не должен останавливать более новый повтор.
      if (token !== serial) {
        if (!canSound()) voice.pause();
        return;
      }
      clearAudioWait();
      pending = false;
      waitingForAudio = false;
      if (!canSound()) { voice.pause(); applyPause(); return; }
      alignToAudio();
      applyPause();
      updateReplay();
    }).catch(error => {
      if (token !== serial) return;
      clearAudioWait();
      pending = false;
      waitingForAudio = false;
      if (error.name === "AbortError") { applyPause(); return; }
      if (error.name === "NotAllowedError") blocked = true;
      else { releaseFailedAudio(); return; }
      applyPause();
      updateReplay();
    });
  }
  function complete() {
    root.classList.add("tree-built");
    animating = false;
  }
  function restart() {
    if (!canMove()) return;
    stopAudio();
    blocked = false;
    audioFailed = false;
    crownAudioTime = null;
    root.dataset.treeReset = "true";
    root.classList.remove("tree-built");
    // Единственная синхронная геометрия на явном повторе, не в кадровом цикле.
    void root.offsetWidth;
    delete root.dataset.treeReset;
    root.dataset.treePaused = "false";
    animating = true;
    starts++;
    audioWanted = state.sound;
    if (audioWanted) playAudio();
    else applyPause();
    updateReplay();
  }
  root.addEventListener("animationstart", event => {
    if (event.animationName === "welcomeTreeCrownIn")
      crownAudioTime = audio && !audio.paused ? audio.currentTime : null;
  });
  root.addEventListener("animationend", event => {
    if (event.animationName === "welcomeTreeCrownIn") complete();
  });
  replay.addEventListener("click", restart);
  // Дорожка создаётся только при открытии приветствия, а не при входе сразу в комнату/день.

  window.AdventWelcomeScene = {
    present(next) {
      const previous = { ...state };
      Object.assign(state, next);
      document.getElementById("welcome").dataset.motion = String(state.motion);
      root.dataset.treeStill = String(state.motion);
      root.dataset.treeLight = String(state.light);
      if (state.active && !previous.active) {
        fit();
        if (!state.motion) restart();
        else complete();
        opened = true;
      }
      if (!state.active && previous.active) { complete(); stopAudio(); }
      if (state.motion) { complete(); stopAudio(); }
      if (!state.sound && previous.sound) { pauseAudio(); audioWanted = false; }
      if (!canSound()) pauseAudio();
      else if (!previous.visible && state.visible) playAudio();
      applyPause();
      updateReplay();
      if (state.active && state.visible) fit();
    },
    snapshot: () => ({
      ...state, opened, animating, starts,
      built: root.classList.contains("tree-built"),
      paused: root.dataset.treePaused === "true",
      stars: spirals.children.length,
      visibleStars: [...spirals.children].filter(e => e.getClientRects().length).length,
      unit: root.style.getPropertyValue("--tree-unit"),
      running: root.getAnimations({ subtree: true }).filter(a => a.playState === "running").length,
      spin: getComputedStyle(spirals).transform,
      crownAt: config.crownAt,
      crownAudioTime,
      audio: {
        instances: audio ? 1 : 0, wanted: audioWanted, blocked, failed: audioFailed,
        pending, waitingForAudio,
        playing: Boolean(audio && !audio.paused && !audio.ended),
        time: audio?.currentTime || 0,
        duration: Number.isFinite(audio?.duration) ? audio.duration : null,
        error: audio?.error?.code || null,
      },
    }),
  };
})();

;
/* js/activities/gift-preview.js */
"use strict";
// Общий просмотр предмета проверяет маршрут каркаса; он не подменяет игру дня.
(() => {
  let context = null;
  AdventActivities.register("gift-preview", {
    open(value) {
      context = value;
      value.root.replaceChildren(
        AdventGiftArt.make(value.day.gift, "gift-preview"),
      );
    },
    pause() {},
    close() {
      context?.root.replaceChildren();
      context = null;
    },
    restart() {
      if (context) this.open(context);
    },
  });
})();

;
/* js/findings.js */
"use strict";
(() => {
  const root = document.querySelector("#findings-content"),
    count = document.querySelector("#findings-count");
  function text(tag, cls, value) {
    const n = document.createElement(tag);
    n.className = cls;
    n.textContent = value;
    return n;
  }
  // Список берётся из каталога и множества находок, отдельной копии связей нет.
  function render(open) {
    const collected = AdventState.get().collectedIds;
    root.replaceChildren();
    count.textContent = collected.length + " из 10";
    if (!collected.length) {
      const empty = text("div", "empty", ""),
        image = document.createElement("img");
      image.src = RoomAssets.book.file;
      image.alt = "";
      const copy = text("div", "empty-copy", "");
      copy.append(
        text("h2", "ui-heading", "Пока пусто. Всё впереди."),
        text(
          "p",
          "ui-body",
          "Откройте любое окошко в домике и нажмите на предмет внутри. Он появится здесь.",
        ),
        text(
          "p",
          "ui-body",
          "А потом можно будет вернуться к игре или подарку, когда захочется.",
        ),
      );
      empty.append(image, copy);
      root.append(empty);
      return;
    }
    const grid = text("div", "cards", "");
    for (const day of AdventDays.filter((d) => collected.includes(d.id))) {
      const card = text("article", "gift-card", ""),
        top = text("div", "gift-top", "");
      top.append(
        text("p", "ui-caption", "День " + day.number),
        AdventGiftArt.make(day.gift, "gift-picture"),
      );
      const button = text("button", "ui-button", day.action);
      button.type = "button";
      button.dataset.dayId = day.id;
      button.setAttribute("aria-label", day.action + ": " + day.title);
      button.addEventListener("click", () => open(day, button));
      card.append(top, text("h2", "", day.title), button);
      grid.append(card);
    }
    root.append(grid);
  }
  window.AdventFindings = { render };
})();

;
/* js/windows.js */
"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    types = {
      day: "day-window",
      findings: "findings",
      settings: "settings",
      clue: "small-modal",
      locked: "small-modal",
      ready: "small-modal",
      bonus: "bonus",
    };
  let callbacks = {},
    panel = null;
  const systemMotion = matchMedia("(prefers-reduced-motion: reduce)");
  // Четыре настройки — одни и те же элементы, фокус не теряется при переключении.
  const settings = [
    ["sound", "Звук", "Музыка проигрывателя и мурлыканье кота."],
    ["snow", "Снег", "За окном комнаты и вокруг окон подарков."],
    ["light", "Лёгкий режим", "Меньше снежинок и мягкого свечения."],
    [
      "motion",
      "Уменьшить движение",
      "Без перелётов, вращения пластинки и мерцания огоньков.",
    ],
  ];
  for (const [key, title, copy] of settings) {
    const card = document.createElement("article");
    card.className = "setting";
    const top = document.createElement("div");
    top.className = "setting-top";
    const h = document.createElement("h2");
    h.id = "setting-title-" + key;
    h.textContent = title;
    const button = document.createElement("button");
    button.id = "setting-" + key;
    button.type = "button";
    button.className = "ui-switch";
    button.setAttribute("role", "switch");
    button.setAttribute("aria-labelledby", h.id);
    button.setAttribute("aria-describedby", "setting-copy-" + key);
    button.innerHTML = '<span class="switch-track" aria-hidden="true"></span>';
    button.addEventListener("click", () => {
      if (key === "motion" && systemMotion.matches) return;
      callbacks.setting?.(key, !AdventState.get().settings[key]);
    });
    const p = document.createElement("p");
    p.id = "setting-copy-" + key;
    p.className = "ui-body";
    p.textContent = copy;
    top.append(h, button);
    const copyGroup = document.createElement("div");
    copyGroup.className = "setting-copy";
    copyGroup.append(top, p);
    card.append(copyGroup);
    $("settings-grid").append(card);
  }
  function updateSettings() {
    const state = AdventState.get();
    for (const [key, , copy] of settings) {
      const effective =
        key === "motion"
          ? state.settings.motion || systemMotion.matches
          : state.settings[key];
      $("setting-" + key).setAttribute("aria-checked", String(effective));
      $("setting-" + key).setAttribute(
        "aria-disabled",
        String(key === "motion" && systemMotion.matches),
      );
      $("setting-copy-" + key).textContent =
        key === "motion" && systemMotion.matches
          ? "Уменьшение движения включено на устройстве."
          : copy;
    }
  }
  // Рисунок зависит от clueId, сообщение — от общего количества найденных бирок.
  function small(route) {
    AdventLoad.activate(document.getElementById("small-modal"));
    $("small-counter").hidden = true;
    $("tag-art").hidden = true;
    $("small-content").classList.remove("has-tag");
    $("small-modal").querySelector(".small-actions").hidden = true;
    let data;
    if (route.type === "clue") {
      data = ChestReviewData.found[route.count - 1];
      const clue = ChestReviewData.clues.find((c) => c.id === route.clueId);
      const symbols = ["reindeer", "tree", "heart", "bell", "glasses"];
      $("tag-image").setAttribute(
        "viewBox",
        `${symbols.indexOf(clue.symbol) * 434.4} 0 434.4 724`,
      );
      $("tag-image").setAttribute(
        "aria-label",
        "Найденная бирка: " + clue.title.toLowerCase(),
      );
      $("tag-art").hidden = false;
      $("small-content").classList.add("has-tag");
      if (route.count < 5) {
        $("small-counter").hidden = false;
        $("small-counter").textContent = route.count + " из 5";
      } else $("small-modal").querySelector(".small-actions").hidden = false;
    } else if (route.type === "ready") {
      data = ChestReviewData.ready;
      $("small-modal").querySelector(".small-actions").hidden = false;
    } else {
      data = ChestReviewData.locked;
      $("small-counter").hidden = false;
      $("small-counter").textContent =
        "Найдено " + AdventState.get().foundClueIds.length + " из 5 бирок";
    }
    $("small-title").textContent = data.title;
    $("small-copy").textContent = data.text;
  }
  function show(route) {
    for (const id of new Set(Object.values(types))) $(id).hidden = true;
    panel = types[route.type] ? $(types[route.type]) : null;
    if (panel) panel.hidden = false;
    if (["clue", "ready", "locked"].includes(route.type)) small(route);
    if (route.type === "settings") updateSettings();
    return panel;
  }
  // Каждый крестик получает рамку только после клавиатурного перехода.
  for (const button of document.querySelectorAll("[data-close]")) {
    button.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"></path></svg>';
    button.addEventListener("click", () => callbacks.close?.());
  }
  $("open-chest").addEventListener("click", () => callbacks.chest?.());
  $("welcome-again").addEventListener("click", () => callbacks.welcome?.());
  window.AdventWindows = {
    init(value) {
      callbacks = value;
    },
    show,
    updateSettings,
    panel: () => panel,
    controls: () =>
      panel
        ? [
            ...panel.querySelectorAll(
              panel.dataset.activity === "day-10"
                ? 'button,a[href],input,select,canvas[tabindex="0"]'
                : "button,a[href],input",
            ),
          ].filter(
            (n) =>
              !n.disabled &&
              n.getClientRects().length &&
              !n.hidden &&
              (panel.dataset.activity !== "day-10" || n.tabIndex >= 0),
          )
        : [],
  };
})();

;
/* js/day-01-services.js */
"use strict";
// Изолированные службы принятого дня 1: общие состояние и музыка v39 не заменяются.
window.AdventDay01Services = (() => {
  const activities = new Map();
  AdventMedia.registerChannel = (key, channel) => activities.set(key, channel);
  AdventMedia.channel = key => activities.get(key);
  AdventMedia.pauseAll = () => {
    AdventMedia.pause();
    for (const channel of activities.values()) channel.pause();
  };
  let service;
  function createState() {
    let storageAvailable = true, notice = "";
  function runStore(rulesVersion, maxScore) {
    const runKey = "winter-advent.reindeer-run.rules-" + rulesVersion;
    let record = { rulesVersion, maxScore, best: null },
      protectedRecord = false;
    function backup(text) {
      let key = runKey + ".invalid-backup",
        previous = AdventStorage.getItem(key);
      if (previous === text) return;
      if (previous !== null) key += "." + Date.now();
      AdventStorage.setItem(key, text);
    }
    function read() {
      const text = AdventStorage.getItem(runKey);
      if (!text) return null;
      let raw;
      try {
        raw = JSON.parse(text);
      } catch {
        backup(text);
        return null;
      }
      if (raw?.rulesVersion !== rulesVersion || raw.maxScore !== maxScore) {
        protectedRecord = true;
        notice ||=
          "Рекорд записан другой версией игры. В этой вкладке можно играть без его перезаписи.";
        return null;
      }
      if (
        raw.best !== null &&
        (!Number.isInteger(raw.best) || raw.best < 0 || raw.best > maxScore)
      ) {
        backup(text);
        return null;
      }
      return { rulesVersion, maxScore, best: raw.best };
    }
    try {
      const saved = read();
      if (saved) record = saved;
    } catch {
      storageAvailable = false;
      notice ||=
        "Не получается сохранить прогресс в этом браузере. В этой вкладке всё продолжит работать.";
    }
    return {
      get: () => ({ ...record }),
      finish(score) {
        if (!Number.isInteger(score) || score < 0 || score > maxScore)
          return record.best ?? 0;
        if (storageAvailable && !protectedRecord)
          try {
            const latest = read();
            if (Number.isInteger(latest?.best))
              record.best = Math.max(record.best ?? 0, latest.best);
          } catch {
            storageAvailable = false;
            notice ||=
              "Не получается сохранить рекорд в этом браузере. В этой вкладке он останется.";
          }
        record.best = Math.max(record.best ?? 0, score);
        if (storageAvailable && !protectedRecord)
          try {
            AdventStorage.setItem(runKey, JSON.stringify(record));
          } catch {
            storageAvailable = false;
            notice ||=
              "Не получается сохранить рекорд в этом браузере. В этой вкладке он останется.";
          }
        return record.best;
      },
    };
  }

    // Читаем и записываем только рекорд правил 3, когда впервые открывают игру.
    const store = runStore(3, 96);
    return {
      ...AdventState,
      status() {
        const base = AdventState.status();
        return { ...base, storageAvailable: base.storageAvailable && storageAvailable,
          notice: base.notice || notice };
      },
      getRunRecord(rulesVersion = 3) {
        return rulesVersion === 3 ? store.get() : null;
      },
      finishRun(score, rulesVersion = 3) {
        return rulesVersion === 3 ? store.finish(score) : 0;
      }
    };
  }
  return { state: () => service ||= createState() };
})();

;
/* js/data/day-01-art.js */
"use strict";
// Границы видимого рисунка: прозрачные поля не участвуют в опоре.
window.day01ArtBounds = {
  "bells": {
    "size": [
      1261,
      1247
    ],
    "bbox": [
      103,
      106,
      1154,
      1104
    ],
    "footX": 0.5
  },
  "stump": {
    "size": [
      1536,
      1024
    ],
    "bbox": [
      83,
      49,
      1450,
      980
    ],
    "footX": 0.5
  },
  "pit": {
    "size": [
      2022,
      778
    ],
    "bbox": [
      35,
      62,
      1987,
      696
    ],
    "footX": 0.5
  },
  "ramp": {
    "size": [
      1254,
      1254
    ],
    "bbox": [
      40,
      285,
      1212,
      1023
    ],
    "footX": 0.5
  },
  "deer": {
    "size": [
      1199,
      1312
    ],
    "bbox": [
      197,
      25,
      945,
      1289
    ],
    "footX": 0.5374331550802139
  },
  "deer-left": {
    "size": [
      1199,
      1312
    ],
    "bbox": [
      70,
      24,
      898,
      1288
    ],
    "footX": 0.3743961352657005
  },
  "deer-right": {
    "size": [
      1199,
      1312
    ],
    "bbox": [
      194,
      21,
      1106,
      1276
    ],
    "footX": 0.668859649122807
  },
  "cat": {
    "size": [
      1774,
      887
    ],
    "bbox": [
      144,
      120,
      1741,
      745
    ],
    "footX": 0.5
  }
};

;
/* js/data/day-01-config.js */
"use strict";
// Полный минутный заезд: согласованные скорость, высота и остановка из v45.
window.Day01Config = Object.freeze({
  demo: false,
  directEntry: true,
  duration: 60,
  routeDuration: 60,
  speedMultiplier: 1.25,
  step: 1 / 120,
  countdown: 3,
  turn: 0.22,
  jump: 0.8,
  safeStart: 0.18,
  safeEnd: 0.62,
  stumble: 1,
  protection: 1.5,
  laneWidth: 4.8,
  roadHalf: 7.2,
  cameraBehind: 7.1,
  cameraHeight: 4.8,
  horizon: 0.27,
  drawDistance: 165,
  bells: 96,
  minHazards: 30,
  maxHazards: 30,
  rulesVersion: 3,
  balanceVersion: 7,
  // Обычная связка касается рогов, высокая проходит над стоящим оленем.
  pickupHeight: 2.4,
  jumpHeight: 1.2,
  collectHeight: 0.26,
  gate: Object.freeze({ width: 19.6, height: 7.5 }),
  catLead: 3,
  catExit: 2.25,
  catContactDepth: 2,
  finishCabin: Object.freeze({
    x: 0,
    ahead: 17.5,
    height: 7,
    clearing: 28,
    contactY: 1048,
  }),
  obstacleWindow: 0.08,
  obstacleRadius: 1.55,
  rampTrigger: 0.015,
  collectDepth: 1.2,
  collectRadius: 1.8,
  catWindow: 0.12,
  catRadius: 1.8,
  speedAt(t) {
    return 16 + Math.min(45, Math.max(0, t)) * 0.18;
  },
  distance(t) {
    t = Math.max(0, t);
    return t <= 45
      ? 16 * t + 0.09 * t * t
      : 16 * 45 + 0.09 * 45 * 45 + 24.1 * (t - 45);
  },
  snow: Object.freeze({
    limit: 180,
    rate: 220,
    sideFraction: 0.82,
    frontMin: 1.4,
    frontSpan: 1.6,
    outMin: 2.5,
    outSpan: 3.5,
    upMin: 6.5,
    upSpan: 3,
    life: 0.48,
    nearFade: 4,
  }),
});

;
/* js/data/day-01-tracks.js */
"use strict";
// Двенадцать игровых эпизодов: цепочки, прыжковые дуги, выбор награды и перестроения.
(() => {
  const C = Day01Config,
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function random(seed) {
    let s = seed >>> 0;
    return () => {
      s += 0x6d2b79f5;
      let n = Math.imul(s ^ (s >>> 15), s | 1);
      n ^= n + Math.imul(n ^ (n >>> 7), n | 61);
      return ((n ^ (n >>> 14)) >>> 0) / 4294967296;
    };
  }
  function catX(cat, t) {
    const e = t - (cat.at - C.catLead),
      smooth = (p) => {
        p = clamp(p, 0, 1);
        return p * p * (3 - 2 * p);
      };
    if (e < 1.8) return cat.side * (18 - (18 - C.laneWidth) * smooth(e / 1.8));
    if (e < 4.2)
      return cat.side * C.laneWidth * (1 - 2 * smooth((e - 1.8) / 2.4));
    return (
      -cat.side * (C.laneWidth + (17 - C.laneWidth) * smooth((e - 4.2) / 1))
    );
  }
  // Проекция нужна и рендеру, и независимой проверке свободного пути кота.
  function box(o, t, aspect, cameraX) {
    const z = o.z - (C.distance(t) - C.cameraBehind);
    if (z < 3 || z > C.drawDistance) return null;
    const wx = o.type === "cat" ? catX(o, t) : o.x,
      y = C.horizon + (0.9 * C.cameraHeight) / z;
    if (y > 1.22) return null;
    if (o.type === "cat" && (t < o.at - C.catLead || t > o.at + C.catExit))
      return null;
    const w =
      ({ bells: 1.2, stump: 3.4, pit: 3.7, ramp: 3.2, cat: 3.2 }[o.type] *
        0.9) /
      z;
    const b = day01ArtBounds[o.type].bbox,
      h = (w * (b[3] - b[1])) / (b[2] - b[0]),
      x = aspect * 0.5 + ((16 / 9) * 0.48 * (wx - cameraX)) / z;
    const lift =
        o.type === "bells" ? (0.9 * (o.height ?? C.pickupHeight)) / z : 0,
      bob = o.type === "bells" ? h * 0.05 : 0,
      anchor = o.type === "pit" ? 0.5 : 1;
    return {
      left: x - w / 2,
      right: x + w / 2,
      top: y - lift - anchor * h - bob,
      bottom: y - lift + (1 - anchor) * h + bob,
    };
  }
  function clear(a, b) {
    if (Math.abs(a.at - b.at) > 12) return true;
    const lead = a.type === "cat" || b.type === "cat" ? 11 : 1.6;
    for (
      let t = Math.max(0, Math.max(a.at, b.at) - lead);
      t < Math.min(a.at, b.at) + 0.6;
      t += 0.06
    )
      for (const aspect of [16 / 9, 2.25, 3])
        for (const camera of [-0.72, 0, 0.72]) {
          const aa = box(a, t, aspect, camera),
            bb = box(b, t, aspect, camera);
          if (
            aa &&
            bb &&
            aa.left < bb.right + 0.001 &&
            aa.right > bb.left - 0.001 &&
            aa.top < bb.bottom + 0.001 &&
            aa.bottom > bb.top - 0.001
          )
            return false;
        }
    return true;
  }
  function build(seed) {
    const r = random(seed),
      objects = [],
      witness = [],
      episodes = [];
    let lane = 0,
      number = 0;
    const anchors = Array.from(
      { length: 12 },
      (_, i) =>
        3.45 +
        (i * (55.3 - 3.45)) / 11 +
        (i && i < 11 ? (r() - 0.5) * 0.12 : 0),
    );
    const cat = {
      id: "cat",
      type: "cat",
      side: r() < 0.5 ? -1 : 1,
      at: anchors[7] + 2.12,
    };
    cat.z = C.distance(cat.at);
    const adjacent = (from) => (from === 0 ? (r() < 0.5 ? -1 : 1) : 0);
    function move(to, time) {
      while (lane !== to) {
        const direction = Math.sign(to - lane);
        witness.push({ action: "steer", direction, time });
        lane += direction;
        time += (C.turn + 0.035) * C.speedMultiplier;
      }
    }
    const jump = (time) => witness.push({ action: "jump", time });
    function add(type, at, path, height = C.pickupHeight) {
      const o = {
        id: type === "bells" ? "bell-" + number++ : "hazard-" + objects.length,
        type,
        at,
        lane: path,
        x: path * C.laneWidth,
        z: C.distance(at),
        done: false,
      };
      if (type === "bells") o.height = height;
      objects.push(o);
      return o;
    }
    const chain = (times, path) => times.forEach((t) => add("bells", t, path));
    function arc(start, path) {
      for (const phase of [0.24, 0.4, 0.56])
        add(
          "bells",
          start + phase * C.speedMultiplier,
          path,
          C.pickupHeight + C.jumpHeight * Math.sin((Math.PI * phase) / C.jump),
        );
    }
    const kinds = [
      "slalom",
      "arc",
      "choice",
      "connector",
      "ramp",
      "slalom",
      "choice",
      "connector",
      "arc",
      "ramp",
      "choice",
      "connector",
    ];
    for (let i = 0; i < 12; i++) {
      const t = anchors[i],
        kind = kinds[i],
        first = objects.length;
      if (kind === "slalom") {
        const from = lane,
          to = adjacent(from);
        chain(i === 0 ? [1.1, 1.45] : [t - 1.05, t - 0.7], from);
        add("stump", t, from);
        add(
          "stump",
          t,
          [-1, 0, 1].find((l) => l !== from && l !== to),
        );
        move(to, t - 0.43);
        chain([t + 0.15, t + 0.45], to);
        move(from, t + 0.65);
        add("bells", t + 0.95, from);
      }
      if (kind === "arc") {
        chain([t - 0.95, t - 0.65], lane);
        add("pit", t, lane);
        jump(t - 0.4 * C.speedMultiplier);
        arc(t - 0.4 * C.speedMultiplier, lane);
        add("stump", t + 0.7, adjacent(lane));
      }
      if (kind === "choice") {
        const easy = lane,
          rich = adjacent(easy);
        chain([t - 0.95, t - 0.65], easy);
        add("pit", t, rich);
        add(
          "stump",
          t + 0.6,
          [-1, 0, 1].find((l) => l !== easy && l !== rich),
        );
        move(rich, t - 0.43);
        jump(t - 0.4 * C.speedMultiplier);
        arc(t - 0.4 * C.speedMultiplier, rich);
        move(
          [-1, 0, 1].find((l) => l !== easy && l !== rich),
          t + 0.6,
        );
        chain([t + 1.2, t + 1.5], lane);
      }
      if (kind === "connector") {
        const to = i === 7 ? cat.side : adjacent(lane);
        move(to, t - (i === 7 ? 1.95 : 1.2));
        if (i === 7) chain([t - 1.35, t - 0.95, t - 0.55], to);
        else {
          add("bells", t - 0.55, to);
          move(adjacent(to), t - 0.25);
          add("bells", t + 0.15, lane);
          move(to, t + 0.5);
          add("bells", t + 0.85, to);
        }
        for (const l of [-1, 0, 1].filter((l) => l !== to))
          add("stump", t + (i === 7 ? 0 : 1.25), l);
      }
      if (kind === "ramp") {
        chain([t - 0.95, t - 0.65], lane);
        add("ramp", t, lane);
        arc(t - 0.01, lane);
        add("pit", t + 0.65, adjacent(lane));
      }
      // Дополнительный шаг после награды меняет ритм, не перекрывая конец прыжковой дуги.
      if ([1, 4, 9].includes(i)) {
        add("stump", t + 1.65, lane);
        move(adjacent(lane), t + 1.05);
      }
      if ([3, 5, 8].includes(i)) {
        if (i === 3) add("ramp", t + 1.45, lane);
        else {
          add("pit", t + 1.55, lane);
          jump(t + 1.15);
        }
      }
      // Свободные дуги и цепочки связывают эпизоды; въезд кота остаётся открытым.
      if ([0, 2, 6, 10].includes(i)) {
        jump(t + 2.2);
        arc(t + 2.2, lane);
      } else if (i !== 7) {
        chain(
          i === 11 ? [t + 2.65, t + 3.25, 59.1] : [t + 2.45, t + 2.8, t + 3.15],
          lane,
        );
      }
      episodes.push({
        kind,
        at: t,
        bells: objects.slice(first).filter((o) => o.type === "bells").length,
      });
    }
    chain([0.75, 1.8, 2.15], 0);
    witness.sort((a, b) => a.time - b.time);
    objects.sort((a, b) => a.at - b.at);
    const track = { seed, cat, objects, witness, episodes };
    track.fingerprint = JSON.stringify([
      cat.at,
      cat.side,
      objects.map((o) => [o.type, o.at, o.lane, o.height]),
    ]);
    return track;
  }
  function validRoute(track) {
    const engine = new Day01Engine();
    engine.reset({
      ...track,
      objects: track.objects.map((o) => ({ ...o })),
      cat: { ...track.cat },
    });
    for (const command of track.witness) {
      while (engine.routeTime < command.time - 1e-8 && !engine.completed)
        engine.step(
          Math.min(
            C.step,
            (command.time - engine.routeTime) / C.speedMultiplier,
          ),
        );
      if (command.action === "jump") engine.jump();
      else engine.steer(command.direction);
    }
    engine.advance(C.duration - engine.time);
    return engine.score === C.bells && engine.hits === 0;
  }
  function generate(seed, previous = "") {
    for (let attempt = 0; attempt < 80; attempt++) {
      const track = build(seed >>> 0);
      if (
        track.fingerprint !== previous &&
        track.objects.every((o) => clear(o, track.cat)) &&
        validRoute(track)
      )
        return track;
      seed = (seed + 0x9e3779b9) >>> 0;
    }
    throw Error("Не удалось подготовить проходимую трассу");
  }
  window.Day01Tracks = { generate, catX, box, clear };
})();

;
/* js/data/day-01-copy.js */
"use strict";
// Обе редакции обложки согласованы пользователем 05.12.2026.
window.Day01CoverCopy = Object.freeze({
  full: [
    "План простой — спуститься к домику, собрать бубенчики и красиво затормозить.",
    "За высокими связками придётся подпрыгнуть. По дороге нам встретятся пни и ямы. А ещё кто-то выдал коту ледянку. Зря, наверное. Одно неловкое движение — и драгоценные секунды уйдут на купание в снегу. До праздника всего минута — разберёмся по дороге!",
  ],
  compact: [
    "Собираем бубенчики, прыгаем за высокими и мчимся к домику.",
    "По дороге нам встретятся пни и ямы. А ещё кто-то выдал коту ледянку. Зря, наверное. Одно неловкое движение — и купание в снегу. До праздника всего минута!",
  ],
});

;
/* js/activities/day-01-engine.js */
"use strict";
// Независимая от DOM физика: можно проверить весь маршрут без искусственного результата.
window.Day01Engine = class {
  constructor(onEvent = () => {}) {
    this.onEvent = onEvent;
  }
  reset(track) {
    this.track = track;
    this.time = 0;
    this.driveTime = 0;
    this.routeTime = 0;
    this.progress = 0;
    this.deltaDistance = 0;
    this.recoveryTime = 0;
    this.catStartedAt = null;
    this.catTime = -100;
    this.score = 0;
    this.collected = 0;
    this.hits = 0;
    this.x = 0;
    this.target = 0;
    this.move = null;
    this.queued = 0;
    this.jumpAt = -100;
    this.stumbleUntil = 0;
    this.protectUntil = 0;
    this.completed = false;
    this.catHit = false;
  }
  steer(d) {
    if (this.completed || this.time < this.stumbleUntil) return;
    if (this.move) {
      if (!this.queued) this.queued = d;
      return;
    }
    const next = Math.max(-1, Math.min(1, this.target + d));
    if (next === this.target) return;
    this.target = next;
    this.move = {
      from: this.x,
      to: next * Day01Config.laneWidth,
      start: this.driveTime,
    };
  }
  jump() {
    if (
      !this.completed &&
      this.time - this.jumpAt >= Day01Config.jump &&
      this.time >= this.stumbleUntil
    ) {
      this.jumpAt = this.time;
      this.onEvent({ type: "jump" });
    }
  }
  hit(object) {
    if (this.time < this.protectUntil) return false;
    this.hits++;
    this.stumbleUntil = this.time + Day01Config.stumble;
    this.protectUntil = this.time + Day01Config.protection;
    this.jumpAt = -100;
    this.queued = 0;
    this.impact = object.type;
    this.onEvent({ type: "hit", object, score: this.score });
    return true;
  }
  // Высота совпадает с визуальным прыжком, а не зависит от размера viewport.
  height() {
    const phase = this.time - this.jumpAt;
    return phase >= 0 && phase < Day01Config.jump
      ? Math.sin((Math.PI * phase) / Day01Config.jump) * Day01Config.jumpHeight
      : 0;
  }
  step(dt) {
    if (this.completed) return;
    const C = Day01Config;
    const before = this.time;
    this.time = Math.min(C.duration, this.time + dt);
    // Время заезда идёт всегда. Дорога и перестроение стоят на время отряхивания.
    const movingDt = Math.max(
      0,
      this.time - Math.max(before, this.stumbleUntil),
    );
    this.recoveryTime += this.time - before - movingDt;
    this.driveTime += movingDt;
    this.routeTime = Math.min(
      C.routeDuration,
      this.driveTime * C.speedMultiplier,
    );
    const previousZ = this.progress;
    this.progress = C.distance(this.routeTime);
    this.deltaDistance = this.progress - previousZ;
    if (this.move) {
      const p = Math.max(
        0,
        Math.min(1, (this.driveTime - this.move.start) / C.turn),
      );
      this.x =
        this.move.from + (this.move.to - this.move.from) * p * p * (3 - 2 * p);
      if (p >= 1 - 1e-8) {
        this.x = this.move.to;
        this.move = null;
        const q = this.queued;
        this.queued = 0;
        if (q) this.steer(q);
      }
    }
    const z = this.progress;
    let collided = false;
    for (const o of this.track.objects) {
      if (o.done || o.type === "bells") continue;
      if (this.routeTime > o.at + C.obstacleWindow) {
        o.done = true;
        continue;
      }
      if (
        this.routeTime < o.at - C.obstacleWindow ||
        Math.abs(o.x - this.x) > C.obstacleRadius
      )
        continue;
      const phase = this.time - this.jumpAt;
      if (o.type === "ramp") {
        if (phase >= C.jump && this.routeTime >= o.at - C.rampTrigger) {
          this.jump();
          o.done = true;
        }
      } else if (
        o.type === "stump" ||
        phase < C.safeStart ||
        phase > C.safeEnd
      ) {
        collided = this.hit(o) || collided;
        o.done = true;
      }
    }
    const cat = this.track.cat;
    // Кот начинает въезд по приближению оленя, а затем пересекает трассу своим ходом.
    if (this.catStartedAt === null && this.routeTime >= cat.at - C.catLead)
      this.catStartedAt =
        this.time - (this.routeTime - (cat.at - C.catLead)) / C.speedMultiplier;
    this.catTime =
      this.catStartedAt === null
        ? -100
        : cat.at -
          C.catLead +
          (this.time - this.catStartedAt) * C.speedMultiplier;
    if (
      !this.catHit &&
      Math.abs(cat.z - z) < C.catContactDepth &&
      Math.abs(Day01Tracks.catX(cat, this.catTime) - this.x) < C.catRadius
    ) {
      collided = this.hit(cat) || collided;
      this.catHit = true;
    }
    for (const o of this.track.objects) {
      if (
        o.done ||
        o.type !== "bells" ||
        Math.abs(o.z - z) > C.collectDepth ||
        Math.abs(o.x - this.x) > C.collectRadius ||
        Math.abs(
          (o.height ?? C.pickupHeight) - (C.pickupHeight + this.height()),
        ) > C.collectHeight ||
        collided ||
        this.time < this.stumbleUntil
      )
        continue;
      o.done = true;
      this.score++;
      this.collected++;
      this.onEvent({
        type: "collect",
        object: o,
        high: o.height > C.pickupHeight + 0.3,
      });
    }
    if (
      this.routeTime >= C.routeDuration - 1e-8 ||
      this.time >= C.duration - 1e-8
    ) {
      const arrived = this.routeTime >= C.routeDuration - 1e-8;
      if (arrived) {
        this.routeTime = C.routeDuration;
        this.progress = C.distance(this.routeTime);
      }
      if (this.time >= C.duration - 1e-8) this.time = C.duration;
      this.completed = true;
      this.onEvent({ type: "complete", score: this.score, arrived });
    }
  }
  advance(seconds) {
    for (let left = seconds; left > 1e-8 && !this.completed;) {
      const dt = Math.min(Day01Config.step, left);
      this.step(dt);
      left -= dt;
    }
  }
};

;
/* js/vendor/howler.core.js */
/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */

(function() {

  'use strict';

  /** Global Methods **/
  /***************************************************************************/

  /**
   * Create the global controller. All contained methods and properties apply
   * to all sounds that are currently playing or will be in the future.
   */
  var HowlerGlobal = function() {
    this.init();
  };
  HowlerGlobal.prototype = {
    /**
     * Initialize the global Howler object.
     * @return {Howler}
     */
    init: function() {
      var self = this || Howler;

      // Create a global ID counter.
      self._counter = 1000;

      // Pool of unlocked HTML5 Audio objects.
      self._html5AudioPool = [];
      self.html5PoolSize = 10;

      // Internal properties.
      self._codecs = {};
      self._howls = [];
      self._muted = false;
      self._volume = 1;
      self._canPlayEvent = 'canplaythrough';
      self._navigator = (typeof window !== 'undefined' && window.navigator) ? window.navigator : null;

      // Public properties.
      self.masterGain = null;
      self.noAudio = false;
      self.usingWebAudio = true;
      self.autoSuspend = true;
      self.ctx = null;

      // Set to false to disable the auto audio unlocker.
      self.autoUnlock = true;

      // Setup the various state values for global tracking.
      self._setup();

      return self;
    },

    /**
     * Get/set the global volume for all sounds.
     * @param  {Float} vol Volume from 0.0 to 1.0.
     * @return {Howler/Float}     Returns self or current volume.
     */
    volume: function(vol) {
      var self = this || Howler;
      vol = parseFloat(vol);

      // If we don't have an AudioContext created yet, run the setup.
      if (!self.ctx) {
        setupAudioContext();
      }

      if (typeof vol !== 'undefined' && vol >= 0 && vol <= 1) {
        self._volume = vol;

        // Don't update any of the nodes if we are muted.
        if (self._muted) {
          return self;
        }

        // When using Web Audio, we just need to adjust the master gain.
        if (self.usingWebAudio) {
          self.masterGain.gain.setValueAtTime(vol, Howler.ctx.currentTime);
        }

        // Loop through and change volume for all HTML5 audio nodes.
        for (var i=0; i<self._howls.length; i++) {
          if (!self._howls[i]._webAudio) {
            // Get all of the sounds in this Howl group.
            var ids = self._howls[i]._getSoundIds();

            // Loop through all sounds and change the volumes.
            for (var j=0; j<ids.length; j++) {
              var sound = self._howls[i]._soundById(ids[j]);

              if (sound && sound._node) {
                sound._node.volume = sound._volume * vol;
              }
            }
          }
        }

        return self;
      }

      return self._volume;
    },

    /**
     * Handle muting and unmuting globally.
     * @param  {Boolean} muted Is muted or not.
     */
    mute: function(muted) {
      var self = this || Howler;

      // If we don't have an AudioContext created yet, run the setup.
      if (!self.ctx) {
        setupAudioContext();
      }

      self._muted = muted;

      // With Web Audio, we just need to mute the master gain.
      if (self.usingWebAudio) {
        self.masterGain.gain.setValueAtTime(muted ? 0 : self._volume, Howler.ctx.currentTime);
      }

      // Loop through and mute all HTML5 Audio nodes.
      for (var i=0; i<self._howls.length; i++) {
        if (!self._howls[i]._webAudio) {
          // Get all of the sounds in this Howl group.
          var ids = self._howls[i]._getSoundIds();

          // Loop through all sounds and mark the audio node as muted.
          for (var j=0; j<ids.length; j++) {
            var sound = self._howls[i]._soundById(ids[j]);

            if (sound && sound._node) {
              sound._node.muted = (muted) ? true : sound._muted;
            }
          }
        }
      }

      return self;
    },

    /**
     * Handle stopping all sounds globally.
     */
    stop: function() {
      var self = this || Howler;

      // Loop through all Howls and stop them.
      for (var i=0; i<self._howls.length; i++) {
        self._howls[i].stop();
      }

      return self;
    },

    /**
     * Unload and destroy all currently loaded Howl objects.
     * @return {Howler}
     */
    unload: function() {
      var self = this || Howler;

      for (var i=self._howls.length-1; i>=0; i--) {
        self._howls[i].unload();
      }

      // Create a new AudioContext to make sure it is fully reset.
      if (self.usingWebAudio && self.ctx && typeof self.ctx.close !== 'undefined') {
        self.ctx.close();
        self.ctx = null;
        setupAudioContext();
      }

      return self;
    },

    /**
     * Check for codec support of specific extension.
     * @param  {String} ext Audio file extention.
     * @return {Boolean}
     */
    codecs: function(ext) {
      return (this || Howler)._codecs[ext.replace(/^x-/, '')];
    },

    /**
     * Setup various state values for global tracking.
     * @return {Howler}
     */
    _setup: function() {
      var self = this || Howler;

      // Keeps track of the suspend/resume state of the AudioContext.
      self.state = self.ctx ? self.ctx.state || 'suspended' : 'suspended';

      // Automatically begin the 30-second suspend process
      self._autoSuspend();

      // Check if audio is available.
      if (!self.usingWebAudio) {
        // No audio is available on this system if noAudio is set to true.
        if (typeof Audio !== 'undefined') {
          try {
            var test = new Audio();

            // Check if the canplaythrough event is available.
            if (typeof test.oncanplaythrough === 'undefined') {
              self._canPlayEvent = 'canplay';
            }
          } catch(e) {
            self.noAudio = true;
          }
        } else {
          self.noAudio = true;
        }
      }

      // Test to make sure audio isn't disabled in Internet Explorer.
      try {
        var test = new Audio();
        if (test.muted) {
          self.noAudio = true;
        }
      } catch (e) {}

      // Check for supported codecs.
      if (!self.noAudio) {
        self._setupCodecs();
      }

      return self;
    },

    /**
     * Check for browser support for various codecs and cache the results.
     * @return {Howler}
     */
    _setupCodecs: function() {
      var self = this || Howler;
      var audioTest = null;

      // Must wrap in a try/catch because IE11 in server mode throws an error.
      try {
        audioTest = (typeof Audio !== 'undefined') ? new Audio() : null;
      } catch (err) {
        return self;
      }

      if (!audioTest || typeof audioTest.canPlayType !== 'function') {
        return self;
      }

      var mpegTest = audioTest.canPlayType('audio/mpeg;').replace(/^no$/, '');

      // Opera version <33 has mixed MP3 support, so we need to check for and block it.
      var ua = self._navigator ? self._navigator.userAgent : '';
      var checkOpera = ua.match(/OPR\/(\d+)/g);
      var isOldOpera = (checkOpera && parseInt(checkOpera[0].split('/')[1], 10) < 33);
      var checkSafari = ua.indexOf('Safari') !== -1 && ua.indexOf('Chrome') === -1;
      var safariVersion = ua.match(/Version\/(.*?) /);
      var isOldSafari = (checkSafari && safariVersion && parseInt(safariVersion[1], 10) < 15);

      self._codecs = {
        mp3: !!(!isOldOpera && (mpegTest || audioTest.canPlayType('audio/mp3;').replace(/^no$/, ''))),
        mpeg: !!mpegTest,
        opus: !!audioTest.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ''),
        ogg: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ''),
        oga: !!audioTest.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ''),
        wav: !!(audioTest.canPlayType('audio/wav; codecs="1"') || audioTest.canPlayType('audio/wav')).replace(/^no$/, ''),
        aac: !!audioTest.canPlayType('audio/aac;').replace(/^no$/, ''),
        caf: !!audioTest.canPlayType('audio/x-caf;').replace(/^no$/, ''),
        m4a: !!(audioTest.canPlayType('audio/x-m4a;') || audioTest.canPlayType('audio/m4a;') || audioTest.canPlayType('audio/aac;')).replace(/^no$/, ''),
        m4b: !!(audioTest.canPlayType('audio/x-m4b;') || audioTest.canPlayType('audio/m4b;') || audioTest.canPlayType('audio/aac;')).replace(/^no$/, ''),
        mp4: !!(audioTest.canPlayType('audio/x-mp4;') || audioTest.canPlayType('audio/mp4;') || audioTest.canPlayType('audio/aac;')).replace(/^no$/, ''),
        weba: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, '')),
        webm: !!(!isOldSafari && audioTest.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/, '')),
        dolby: !!audioTest.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/, ''),
        flac: !!(audioTest.canPlayType('audio/x-flac;') || audioTest.canPlayType('audio/flac;')).replace(/^no$/, '')
      };

      return self;
    },

    /**
     * Some browsers/devices will only allow audio to be played after a user interaction.
     * Attempt to automatically unlock audio on the first user interaction.
     * Concept from: http://paulbakaus.com/tutorials/html5/web-audio-on-ios/
     * @return {Howler}
     */
    _unlockAudio: function() {
      var self = this || Howler;

      // Only run this if Web Audio is supported and it hasn't already been unlocked.
      if (self._audioUnlocked || !self.ctx) {
        return;
      }

      self._audioUnlocked = false;
      self.autoUnlock = false;

      // Some mobile devices/platforms have distortion issues when opening/closing tabs and/or web views.
      // Bugs in the browser (especially Mobile Safari) can cause the sampleRate to change from 44100 to 48000.
      // By calling Howler.unload(), we create a new AudioContext with the correct sampleRate.
      if (!self._mobileUnloaded && self.ctx.sampleRate !== 44100) {
        self._mobileUnloaded = true;
        self.unload();
      }

      // Scratch buffer for enabling iOS to dispose of web audio buffers correctly, as per:
      // http://stackoverflow.com/questions/24119684
      self._scratchBuffer = self.ctx.createBuffer(1, 1, 22050);

      // Call this method on touch start to create and play a buffer,
      // then check if the audio actually played to determine if
      // audio has now been unlocked on iOS, Android, etc.
      var unlock = function(e) {
        // Create a pool of unlocked HTML5 Audio objects that can
        // be used for playing sounds without user interaction. HTML5
        // Audio objects must be individually unlocked, as opposed
        // to the WebAudio API which only needs a single activation.
        // This must occur before WebAudio setup or the source.onended
        // event will not fire.
        while (self._html5AudioPool.length < self.html5PoolSize) {
          try {
            var audioNode = new Audio();

            // Mark this Audio object as unlocked to ensure it can get returned
            // to the unlocked pool when released.
            audioNode._unlocked = true;

            // Add the audio node to the pool.
            self._releaseHtml5Audio(audioNode);
          } catch (e) {
            self.noAudio = true;
            break;
          }
        }

        // Loop through any assigned audio nodes and unlock them.
        for (var i=0; i<self._howls.length; i++) {
          if (!self._howls[i]._webAudio) {
            // Get all of the sounds in this Howl group.
            var ids = self._howls[i]._getSoundIds();

            // Loop through all sounds and unlock the audio nodes.
            for (var j=0; j<ids.length; j++) {
              var sound = self._howls[i]._soundById(ids[j]);

              if (sound && sound._node && !sound._node._unlocked) {
                sound._node._unlocked = true;
                sound._node.load();
              }
            }
          }
        }

        // Fix Android can not play in suspend state.
        self._autoResume();

        // Create an empty buffer.
        var source = self.ctx.createBufferSource();
        source.buffer = self._scratchBuffer;
        source.connect(self.ctx.destination);

        // Play the empty buffer.
        if (typeof source.start === 'undefined') {
          source.noteOn(0);
        } else {
          source.start(0);
        }

        // Calling resume() on a stack initiated by user gesture is what actually unlocks the audio on Android Chrome >= 55.
        if (typeof self.ctx.resume === 'function') {
          self.ctx.resume();
        }

        // Setup a timeout to check that we are unlocked on the next event loop.
        source.onended = function() {
          source.disconnect(0);

          // Update the unlocked state and prevent this check from happening again.
          self._audioUnlocked = true;

          // Remove the touch start listener.
          document.removeEventListener('touchstart', unlock, true);
          document.removeEventListener('touchend', unlock, true);
          document.removeEventListener('click', unlock, true);
          document.removeEventListener('keydown', unlock, true);

          // Let all sounds know that audio has been unlocked.
          for (var i=0; i<self._howls.length; i++) {
            self._howls[i]._emit('unlock');
          }
        };
      };

      // Setup a touch start listener to attempt an unlock in.
      document.addEventListener('touchstart', unlock, true);
      document.addEventListener('touchend', unlock, true);
      document.addEventListener('click', unlock, true);
      document.addEventListener('keydown', unlock, true);

      return self;
    },

    /**
     * Get an unlocked HTML5 Audio object from the pool. If none are left,
     * return a new Audio object and throw a warning.
     * @return {Audio} HTML5 Audio object.
     */
    _obtainHtml5Audio: function() {
      var self = this || Howler;

      // Return the next object from the pool if one exists.
      if (self._html5AudioPool.length) {
        return self._html5AudioPool.pop();
      }

      //.Check if the audio is locked and throw a warning.
      var testPlay = new Audio().play();
      if (testPlay && typeof Promise !== 'undefined' && (testPlay instanceof Promise || typeof testPlay.then === 'function')) {
        testPlay.catch(function() {
          console.warn('HTML5 Audio pool exhausted, returning potentially locked audio object.');
        });
      }

      return new Audio();
    },

    /**
     * Return an activated HTML5 Audio object to the pool.
     * @return {Howler}
     */
    _releaseHtml5Audio: function(audio) {
      var self = this || Howler;

      // Don't add audio to the pool if we don't know if it has been unlocked.
      if (audio._unlocked) {
        self._html5AudioPool.push(audio);
      }

      return self;
    },

    /**
     * Automatically suspend the Web Audio AudioContext after no sound has played for 30 seconds.
     * This saves processing/energy and fixes various browser-specific bugs with audio getting stuck.
     * @return {Howler}
     */
    _autoSuspend: function() {
      var self = this;

      if (!self.autoSuspend || !self.ctx || typeof self.ctx.suspend === 'undefined' || !Howler.usingWebAudio) {
        return;
      }

      // Check if any sounds are playing.
      for (var i=0; i<self._howls.length; i++) {
        if (self._howls[i]._webAudio) {
          for (var j=0; j<self._howls[i]._sounds.length; j++) {
            if (!self._howls[i]._sounds[j]._paused) {
              return self;
            }
          }
        }
      }

      if (self._suspendTimer) {
        clearTimeout(self._suspendTimer);
      }

      // If no sound has played after 30 seconds, suspend the context.
      self._suspendTimer = setTimeout(function() {
        if (!self.autoSuspend) {
          return;
        }

        self._suspendTimer = null;
        self.state = 'suspending';

        // Handle updating the state of the audio context after suspending.
        var handleSuspension = function() {
          self.state = 'suspended';

          if (self._resumeAfterSuspend) {
            delete self._resumeAfterSuspend;
            self._autoResume();
          }
        };

        // Either the state gets suspended or it is interrupted.
        // Either way, we need to update the state to suspended.
        self.ctx.suspend().then(handleSuspension, handleSuspension);
      }, 30000);

      return self;
    },

    /**
     * Automatically resume the Web Audio AudioContext when a new sound is played.
     * @return {Howler}
     */
    _autoResume: function() {
      var self = this;

      if (!self.ctx || typeof self.ctx.resume === 'undefined' || !Howler.usingWebAudio) {
        return;
      }

      if (self.state === 'running' && self.ctx.state !== 'interrupted' && self._suspendTimer) {
        clearTimeout(self._suspendTimer);
        self._suspendTimer = null;
      } else if (self.state === 'suspended' || self.state === 'running' && self.ctx.state === 'interrupted') {
        self.ctx.resume().then(function() {
          self.state = 'running';

          // Emit to all Howls that the audio has resumed.
          for (var i=0; i<self._howls.length; i++) {
            self._howls[i]._emit('resume');
          }
        });

        if (self._suspendTimer) {
          clearTimeout(self._suspendTimer);
          self._suspendTimer = null;
        }
      } else if (self.state === 'suspending') {
        self._resumeAfterSuspend = true;
      }

      return self;
    }
  };

  // Setup the global audio controller.
  var Howler = new HowlerGlobal();

  /** Group Methods **/
  /***************************************************************************/

  /**
   * Create an audio group controller.
   * @param {Object} o Passed in properties for this group.
   */
  var Howl = function(o) {
    var self = this;

    // Throw an error if no source is provided.
    if (!o.src || o.src.length === 0) {
      console.error('An array of source files must be passed with any new Howl.');
      return;
    }

    self.init(o);
  };
  Howl.prototype = {
    /**
     * Initialize a new Howl group object.
     * @param  {Object} o Passed in properties for this group.
     * @return {Howl}
     */
    init: function(o) {
      var self = this;

      // If we don't have an AudioContext created yet, run the setup.
      if (!Howler.ctx) {
        setupAudioContext();
      }

      // Setup user-defined default properties.
      self._autoplay = o.autoplay || false;
      self._format = (typeof o.format !== 'string') ? o.format : [o.format];
      self._html5 = o.html5 || false;
      self._muted = o.mute || false;
      self._loop = o.loop || false;
      self._pool = o.pool || 5;
      self._preload = (typeof o.preload === 'boolean' || o.preload === 'metadata') ? o.preload : true;
      self._rate = o.rate || 1;
      self._sprite = o.sprite || {};
      self._src = (typeof o.src !== 'string') ? o.src : [o.src];
      self._volume = o.volume !== undefined ? o.volume : 1;
      self._xhr = {
        method: o.xhr && o.xhr.method ? o.xhr.method : 'GET',
        headers: o.xhr && o.xhr.headers ? o.xhr.headers : null,
        withCredentials: o.xhr && o.xhr.withCredentials ? o.xhr.withCredentials : false,
      };

      // Setup all other default properties.
      self._duration = 0;
      self._state = 'unloaded';
      self._sounds = [];
      self._endTimers = {};
      self._queue = [];
      self._playLock = false;

      // Setup event listeners.
      self._onend = o.onend ? [{fn: o.onend}] : [];
      self._onfade = o.onfade ? [{fn: o.onfade}] : [];
      self._onload = o.onload ? [{fn: o.onload}] : [];
      self._onloaderror = o.onloaderror ? [{fn: o.onloaderror}] : [];
      self._onplayerror = o.onplayerror ? [{fn: o.onplayerror}] : [];
      self._onpause = o.onpause ? [{fn: o.onpause}] : [];
      self._onplay = o.onplay ? [{fn: o.onplay}] : [];
      self._onstop = o.onstop ? [{fn: o.onstop}] : [];
      self._onmute = o.onmute ? [{fn: o.onmute}] : [];
      self._onvolume = o.onvolume ? [{fn: o.onvolume}] : [];
      self._onrate = o.onrate ? [{fn: o.onrate}] : [];
      self._onseek = o.onseek ? [{fn: o.onseek}] : [];
      self._onunlock = o.onunlock ? [{fn: o.onunlock}] : [];
      self._onresume = [];

      // Web Audio or HTML5 Audio?
      self._webAudio = Howler.usingWebAudio && !self._html5;

      // Automatically try to enable audio.
      if (typeof Howler.ctx !== 'undefined' && Howler.ctx && Howler.autoUnlock) {
        Howler._unlockAudio();
      }

      // Keep track of this Howl group in the global controller.
      Howler._howls.push(self);

      // If they selected autoplay, add a play event to the load queue.
      if (self._autoplay) {
        self._queue.push({
          event: 'play',
          action: function() {
            self.play();
          }
        });
      }

      // Load the source file unless otherwise specified.
      if (self._preload && self._preload !== 'none') {
        self.load();
      }

      return self;
    },

    /**
     * Load the audio file.
     * @return {Howler}
     */
    load: function() {
      var self = this;
      var url = null;

      // If no audio is available, quit immediately.
      if (Howler.noAudio) {
        self._emit('loaderror', null, 'No audio support.');
        return;
      }

      // Make sure our source is in an array.
      if (typeof self._src === 'string') {
        self._src = [self._src];
      }

      // Loop through the sources and pick the first one that is compatible.
      for (var i=0; i<self._src.length; i++) {
        var ext, str;

        if (self._format && self._format[i]) {
          // If an extension was specified, use that instead.
          ext = self._format[i];
        } else {
          // Make sure the source is a string.
          str = self._src[i];
          if (typeof str !== 'string') {
            self._emit('loaderror', null, 'Non-string found in selected audio sources - ignoring.');
            continue;
          }

          // Extract the file extension from the URL or base64 data URI.
          ext = /^data:audio\/([^;,]+);/i.exec(str);
          if (!ext) {
            ext = /\.([^.]+)$/.exec(str.split('?', 1)[0]);
          }

          if (ext) {
            ext = ext[1].toLowerCase();
          }
        }

        // Log a warning if no extension was found.
        if (!ext) {
          console.warn('No file extension was found. Consider using the "format" property or specify an extension.');
        }

        // Check if this extension is available.
        if (ext && Howler.codecs(ext)) {
          url = self._src[i];
          break;
        }
      }

      if (!url) {
        self._emit('loaderror', null, 'No codec support for selected audio sources.');
        return;
      }

      self._src = url;
      self._state = 'loading';

      // If the hosting page is HTTPS and the source isn't,
      // drop down to HTML5 Audio to avoid Mixed Content errors.
      if (window.location.protocol === 'https:' && url.slice(0, 5) === 'http:') {
        self._html5 = true;
        self._webAudio = false;
      }

      // Create a new sound object and add it to the pool.
      new Sound(self);

      // Load and decode the audio data for playback.
      if (self._webAudio) {
        loadBuffer(self);
      }

      return self;
    },

    /**
     * Play a sound or resume previous playback.
     * @param  {String/Number} sprite   Sprite name for sprite playback or sound id to continue previous.
     * @param  {Boolean} internal Internal Use: true prevents event firing.
     * @return {Number}          Sound ID.
     */
    play: function(sprite, internal) {
      var self = this;
      var id = null;

      // Determine if a sprite, sound id or nothing was passed
      if (typeof sprite === 'number') {
        id = sprite;
        sprite = null;
      } else if (typeof sprite === 'string' && self._state === 'loaded' && !self._sprite[sprite]) {
        // If the passed sprite doesn't exist, do nothing.
        return null;
      } else if (typeof sprite === 'undefined') {
        // Use the default sound sprite (plays the full audio length).
        sprite = '__default';

        // Check if there is a single paused sound that isn't ended.
        // If there is, play that sound. If not, continue as usual.
        if (!self._playLock) {
          var num = 0;
          for (var i=0; i<self._sounds.length; i++) {
            if (self._sounds[i]._paused && !self._sounds[i]._ended) {
              num++;
              id = self._sounds[i]._id;
            }
          }

          if (num === 1) {
            sprite = null;
          } else {
            id = null;
          }
        }
      }

      // Get the selected node, or get one from the pool.
      var sound = id ? self._soundById(id) : self._inactiveSound();

      // If the sound doesn't exist, do nothing.
      if (!sound) {
        return null;
      }

      // Select the sprite definition.
      if (id && !sprite) {
        sprite = sound._sprite || '__default';
      }

      // If the sound hasn't loaded, we must wait to get the audio's duration.
      // We also need to wait to make sure we don't run into race conditions with
      // the order of function calls.
      if (self._state !== 'loaded') {
        // Set the sprite value on this sound.
        sound._sprite = sprite;

        // Mark this sound as not ended in case another sound is played before this one loads.
        sound._ended = false;

        // Add the sound to the queue to be played on load.
        var soundId = sound._id;
        self._queue.push({
          event: 'play',
          action: function() {
            self.play(soundId);
          }
        });

        return soundId;
      }

      // Don't play the sound if an id was passed and it is already playing.
      if (id && !sound._paused) {
        // Trigger the play event, in order to keep iterating through queue.
        if (!internal) {
          self._loadQueue('play');
        }

        return sound._id;
      }

      // Make sure the AudioContext isn't suspended, and resume it if it is.
      if (self._webAudio) {
        Howler._autoResume();
      }

      // Determine how long to play for and where to start playing.
      var seek = Math.max(0, sound._seek > 0 ? sound._seek : self._sprite[sprite][0] / 1000);
      var duration = Math.max(0, ((self._sprite[sprite][0] + self._sprite[sprite][1]) / 1000) - seek);
      var timeout = (duration * 1000) / Math.abs(sound._rate);
      var start = self._sprite[sprite][0] / 1000;
      var stop = (self._sprite[sprite][0] + self._sprite[sprite][1]) / 1000;
      sound._sprite = sprite;

      // Mark the sound as ended instantly so that this async playback
      // doesn't get grabbed by another call to play while this one waits to start.
      sound._ended = false;

      // Update the parameters of the sound.
      var setParams = function() {
        sound._paused = false;
        sound._seek = seek;
        sound._start = start;
        sound._stop = stop;
        sound._loop = !!(sound._loop || self._sprite[sprite][2]);
      };

      // End the sound instantly if seek is at the end.
      if (seek >= stop) {
        self._ended(sound);
        return;
      }

      // Begin the actual playback.
      var node = sound._node;
      if (self._webAudio) {
        // Fire this when the sound is ready to play to begin Web Audio playback.
        var playWebAudio = function() {
          self._playLock = false;
          setParams();
          self._refreshBuffer(sound);

          // Setup the playback params.
          var vol = (sound._muted || self._muted) ? 0 : sound._volume;
          node.gain.setValueAtTime(vol, Howler.ctx.currentTime);
          sound._playStart = Howler.ctx.currentTime;

          // Play the sound using the supported method.
          if (typeof node.bufferSource.start === 'undefined') {
            sound._loop ? node.bufferSource.noteGrainOn(0, seek, 86400) : node.bufferSource.noteGrainOn(0, seek, duration);
          } else {
            sound._loop ? node.bufferSource.start(0, seek, 86400) : node.bufferSource.start(0, seek, duration);
          }

          // Start a new timer if none is present.
          if (timeout !== Infinity) {
            self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
          }

          if (!internal) {
            setTimeout(function() {
              self._emit('play', sound._id);
              self._loadQueue();
            }, 0);
          }
        };

        if (Howler.state === 'running' && Howler.ctx.state !== 'interrupted') {
          playWebAudio();
        } else {
          self._playLock = true;

          // Wait for the audio context to resume before playing.
          self.once('resume', playWebAudio);

          // Cancel the end timer.
          self._clearTimer(sound._id);
        }
      } else {
        // Fire this when the sound is ready to play to begin HTML5 Audio playback.
        var playHtml5 = function() {
          node.currentTime = seek;
          node.muted = sound._muted || self._muted || Howler._muted || node.muted;
          node.volume = sound._volume * Howler.volume();
          node.playbackRate = sound._rate;

          // Some browsers will throw an error if this is called without user interaction.
          try {
            var play = node.play();

            // Support older browsers that don't support promises, and thus don't have this issue.
            if (play && typeof Promise !== 'undefined' && (play instanceof Promise || typeof play.then === 'function')) {
              // Implements a lock to prevent DOMException: The play() request was interrupted by a call to pause().
              self._playLock = true;

              // Set param values immediately.
              setParams();

              // Releases the lock and executes queued actions.
              play
                .then(function() {
                  self._playLock = false;
                  node._unlocked = true;
                  if (!internal) {
                    self._emit('play', sound._id);
                  } else {
                    self._loadQueue();
                  }
                })
                .catch(function() {
                  self._playLock = false;
                  self._emit('playerror', sound._id, 'Playback was unable to start. This is most commonly an issue ' +
                    'on mobile devices and Chrome where playback was not within a user interaction.');

                  // Reset the ended and paused values.
                  sound._ended = true;
                  sound._paused = true;
                });
            } else if (!internal) {
              self._playLock = false;
              setParams();
              self._emit('play', sound._id);
            }

            // Setting rate before playing won't work in IE, so we set it again here.
            node.playbackRate = sound._rate;

            // If the node is still paused, then we can assume there was a playback issue.
            if (node.paused) {
              self._emit('playerror', sound._id, 'Playback was unable to start. This is most commonly an issue ' +
                'on mobile devices and Chrome where playback was not within a user interaction.');
              return;
            }

            // Setup the end timer on sprites or listen for the ended event.
            if (sprite !== '__default' || sound._loop) {
              self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
            } else {
              self._endTimers[sound._id] = function() {
                // Fire ended on this audio node.
                self._ended(sound);

                // Clear this listener.
                node.removeEventListener('ended', self._endTimers[sound._id], false);
              };
              node.addEventListener('ended', self._endTimers[sound._id], false);
            }
          } catch (err) {
            self._emit('playerror', sound._id, err);
          }
        };

        // If this is streaming audio, make sure the src is set and load again.
        if (node.src === 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA') {
          node.src = self._src;
          node.load();
        }

        // Play immediately if ready, or wait for the 'canplaythrough'e vent.
        var loadedNoReadyState = (window && window.ejecta) || (!node.readyState && Howler._navigator.isCocoonJS);
        if (node.readyState >= 3 || loadedNoReadyState) {
          playHtml5();
        } else {
          self._playLock = true;
          self._state = 'loading';

          var listener = function() {
            self._state = 'loaded';
            
            // Begin playback.
            playHtml5();

            // Clear this listener.
            node.removeEventListener(Howler._canPlayEvent, listener, false);
          };
          node.addEventListener(Howler._canPlayEvent, listener, false);

          // Cancel the end timer.
          self._clearTimer(sound._id);
        }
      }

      return sound._id;
    },

    /**
     * Pause playback and save current position.
     * @param  {Number} id The sound ID (empty to pause all in group).
     * @return {Howl}
     */
    pause: function(id) {
      var self = this;

      // If the sound hasn't loaded or a play() promise is pending, add it to the load queue to pause when capable.
      if (self._state !== 'loaded' || self._playLock) {
        self._queue.push({
          event: 'pause',
          action: function() {
            self.pause(id);
          }
        });

        return self;
      }

      // If no id is passed, get all ID's to be paused.
      var ids = self._getSoundIds(id);

      for (var i=0; i<ids.length; i++) {
        // Clear the end timer.
        self._clearTimer(ids[i]);

        // Get the sound.
        var sound = self._soundById(ids[i]);

        if (sound && !sound._paused) {
          // Reset the seek position.
          sound._seek = self.seek(ids[i]);
          sound._rateSeek = 0;
          sound._paused = true;

          // Stop currently running fades.
          self._stopFade(ids[i]);

          if (sound._node) {
            if (self._webAudio) {
              // Make sure the sound has been created.
              if (!sound._node.bufferSource) {
                continue;
              }

              if (typeof sound._node.bufferSource.stop === 'undefined') {
                sound._node.bufferSource.noteOff(0);
              } else {
                sound._node.bufferSource.stop(0);
              }

              // Clean up the buffer source.
              self._cleanBuffer(sound._node);
            } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
              sound._node.pause();
            }
          }
        }

        // Fire the pause event, unless `true` is passed as the 2nd argument.
        if (!arguments[1]) {
          self._emit('pause', sound ? sound._id : null);
        }
      }

      return self;
    },

    /**
     * Stop playback and reset to start.
     * @param  {Number} id The sound ID (empty to stop all in group).
     * @param  {Boolean} internal Internal Use: true prevents event firing.
     * @return {Howl}
     */
    stop: function(id, internal) {
      var self = this;

      // If the sound hasn't loaded, add it to the load queue to stop when capable.
      if (self._state !== 'loaded' || self._playLock) {
        self._queue.push({
          event: 'stop',
          action: function() {
            self.stop(id);
          }
        });

        return self;
      }

      // If no id is passed, get all ID's to be stopped.
      var ids = self._getSoundIds(id);

      for (var i=0; i<ids.length; i++) {
        // Clear the end timer.
        self._clearTimer(ids[i]);

        // Get the sound.
        var sound = self._soundById(ids[i]);

        if (sound) {
          // Reset the seek position.
          sound._seek = sound._start || 0;
          sound._rateSeek = 0;
          sound._paused = true;
          sound._ended = true;

          // Stop currently running fades.
          self._stopFade(ids[i]);

          if (sound._node) {
            if (self._webAudio) {
              // Make sure the sound's AudioBufferSourceNode has been created.
              if (sound._node.bufferSource) {
                if (typeof sound._node.bufferSource.stop === 'undefined') {
                  sound._node.bufferSource.noteOff(0);
                } else {
                  sound._node.bufferSource.stop(0);
                }

                // Clean up the buffer source.
                self._cleanBuffer(sound._node);
              }
            } else if (!isNaN(sound._node.duration) || sound._node.duration === Infinity) {
              sound._node.currentTime = sound._start || 0;
              sound._node.pause();

              // If this is a live stream, stop download once the audio is stopped.
              if (sound._node.duration === Infinity) {
                self._clearSound(sound._node);
              }
            }
          }

          if (!internal) {
            self._emit('stop', sound._id);
          }
        }
      }

      return self;
    },

    /**
     * Mute/unmute a single sound or all sounds in this Howl group.
     * @param  {Boolean} muted Set to true to mute and false to unmute.
     * @param  {Number} id    The sound ID to update (omit to mute/unmute all).
     * @return {Howl}
     */
    mute: function(muted, id) {
      var self = this;

      // If the sound hasn't loaded, add it to the load queue to mute when capable.
      if (self._state !== 'loaded'|| self._playLock) {
        self._queue.push({
          event: 'mute',
          action: function() {
            self.mute(muted, id);
          }
        });

        return self;
      }

      // If applying mute/unmute to all sounds, update the group's value.
      if (typeof id === 'undefined') {
        if (typeof muted === 'boolean') {
          self._muted = muted;
        } else {
          return self._muted;
        }
      }

      // If no id is passed, get all ID's to be muted.
      var ids = self._getSoundIds(id);

      for (var i=0; i<ids.length; i++) {
        // Get the sound.
        var sound = self._soundById(ids[i]);

        if (sound) {
          sound._muted = muted;

          // Cancel active fade and set the volume to the end value.
          if (sound._interval) {
            self._stopFade(sound._id);
          }

          if (self._webAudio && sound._node) {
            sound._node.gain.setValueAtTime(muted ? 0 : sound._volume, Howler.ctx.currentTime);
          } else if (sound._node) {
            sound._node.muted = Howler._muted ? true : muted;
          }

          self._emit('mute', sound._id);
        }
      }

      return self;
    },

    /**
     * Get/set the volume of this sound or of the Howl group. This method can optionally take 0, 1 or 2 arguments.
     *   volume() -> Returns the group's volume value.
     *   volume(id) -> Returns the sound id's current volume.
     *   volume(vol) -> Sets the volume of all sounds in this Howl group.
     *   volume(vol, id) -> Sets the volume of passed sound id.
     * @return {Howl/Number} Returns self or current volume.
     */
    volume: function() {
      var self = this;
      var args = arguments;
      var vol, id;

      // Determine the values based on arguments.
      if (args.length === 0) {
        // Return the value of the groups' volume.
        return self._volume;
      } else if (args.length === 1 || args.length === 2 && typeof args[1] === 'undefined') {
        // First check if this is an ID, and if not, assume it is a new volume.
        var ids = self._getSoundIds();
        var index = ids.indexOf(args[0]);
        if (index >= 0) {
          id = parseInt(args[0], 10);
        } else {
          vol = parseFloat(args[0]);
        }
      } else if (args.length >= 2) {
        vol = parseFloat(args[0]);
        id = parseInt(args[1], 10);
      }

      // Update the volume or return the current volume.
      var sound;
      if (typeof vol !== 'undefined' && vol >= 0 && vol <= 1) {
        // If the sound hasn't loaded, add it to the load queue to change volume when capable.
        if (self._state !== 'loaded'|| self._playLock) {
          self._queue.push({
            event: 'volume',
            action: function() {
              self.volume.apply(self, args);
            }
          });

          return self;
        }

        // Set the group volume.
        if (typeof id === 'undefined') {
          self._volume = vol;
        }

        // Update one or all volumes.
        id = self._getSoundIds(id);
        for (var i=0; i<id.length; i++) {
          // Get the sound.
          sound = self._soundById(id[i]);

          if (sound) {
            sound._volume = vol;

            // Stop currently running fades.
            if (!args[2]) {
              self._stopFade(id[i]);
            }

            if (self._webAudio && sound._node && !sound._muted) {
              sound._node.gain.setValueAtTime(vol, Howler.ctx.currentTime);
            } else if (sound._node && !sound._muted) {
              sound._node.volume = vol * Howler.volume();
            }

            self._emit('volume', sound._id);
          }
        }
      } else {
        sound = id ? self._soundById(id) : self._sounds[0];
        return sound ? sound._volume : 0;
      }

      return self;
    },

    /**
     * Fade a currently playing sound between two volumes (if no id is passed, all sounds will fade).
     * @param  {Number} from The value to fade from (0.0 to 1.0).
     * @param  {Number} to   The volume to fade to (0.0 to 1.0).
     * @param  {Number} len  Time in milliseconds to fade.
     * @param  {Number} id   The sound id (omit to fade all sounds).
     * @return {Howl}
     */
    fade: function(from, to, len, id) {
      var self = this;

      // If the sound hasn't loaded, add it to the load queue to fade when capable.
      if (self._state !== 'loaded' || self._playLock) {
        self._queue.push({
          event: 'fade',
          action: function() {
            self.fade(from, to, len, id);
          }
        });

        return self;
      }

      // Make sure the to/from/len values are numbers.
      from = Math.min(Math.max(0, parseFloat(from)), 1);
      to = Math.min(Math.max(0, parseFloat(to)), 1);
      len = parseFloat(len);

      // Set the volume to the start position.
      self.volume(from, id);

      // Fade the volume of one or all sounds.
      var ids = self._getSoundIds(id);
      for (var i=0; i<ids.length; i++) {
        // Get the sound.
        var sound = self._soundById(ids[i]);

        // Create a linear fade or fall back to timeouts with HTML5 Audio.
        if (sound) {
          // Stop the previous fade if no sprite is being used (otherwise, volume handles this).
          if (!id) {
            self._stopFade(ids[i]);
          }

          // If we are using Web Audio, let the native methods do the actual fade.
          if (self._webAudio && !sound._muted) {
            var currentTime = Howler.ctx.currentTime;
            var end = currentTime + (len / 1000);
            sound._volume = from;
            sound._node.gain.setValueAtTime(from, currentTime);
            sound._node.gain.linearRampToValueAtTime(to, end);
          }

          self._startFadeInterval(sound, from, to, len, ids[i], typeof id === 'undefined');
        }
      }

      return self;
    },

    /**
     * Starts the internal interval to fade a sound.
     * @param  {Object} sound Reference to sound to fade.
     * @param  {Number} from The value to fade from (0.0 to 1.0).
     * @param  {Number} to   The volume to fade to (0.0 to 1.0).
     * @param  {Number} len  Time in milliseconds to fade.
     * @param  {Number} id   The sound id to fade.
     * @param  {Boolean} isGroup   If true, set the volume on the group.
     */
    _startFadeInterval: function(sound, from, to, len, id, isGroup) {
      var self = this;
      var vol = from;
      var diff = to - from;
      var steps = Math.abs(diff / 0.01);
      var stepLen = Math.max(4, (steps > 0) ? len / steps : len);
      var lastTick = Date.now();

      // Store the value being faded to.
      sound._fadeTo = to;

      // Update the volume value on each interval tick.
      sound._interval = setInterval(function() {
        // Update the volume based on the time since the last tick.
        var tick = (Date.now() - lastTick) / len;
        lastTick = Date.now();
        vol += diff * tick;

        // Round to within 2 decimal points.
        vol = Math.round(vol * 100) / 100;

        // Make sure the volume is in the right bounds.
        if (diff < 0) {
          vol = Math.max(to, vol);
        } else {
          vol = Math.min(to, vol);
        }

        // Change the volume.
        if (self._webAudio) {
          sound._volume = vol;
        } else {
          self.volume(vol, sound._id, true);
        }

        // Set the group's volume.
        if (isGroup) {
          self._volume = vol;
        }

        // When the fade is complete, stop it and fire event.
        if ((to < from && vol <= to) || (to > from && vol >= to)) {
          clearInterval(sound._interval);
          sound._interval = null;
          sound._fadeTo = null;
          self.volume(to, sound._id);
          self._emit('fade', sound._id);
        }
      }, stepLen);
    },

    /**
     * Internal method that stops the currently playing fade when
     * a new fade starts, volume is changed or the sound is stopped.
     * @param  {Number} id The sound id.
     * @return {Howl}
     */
    _stopFade: function(id) {
      var self = this;
      var sound = self._soundById(id);

      if (sound && sound._interval) {
        if (self._webAudio) {
          sound._node.gain.cancelScheduledValues(Howler.ctx.currentTime);
        }

        clearInterval(sound._interval);
        sound._interval = null;
        self.volume(sound._fadeTo, id);
        sound._fadeTo = null;
        self._emit('fade', id);
      }

      return self;
    },

    /**
     * Get/set the loop parameter on a sound. This method can optionally take 0, 1 or 2 arguments.
     *   loop() -> Returns the group's loop value.
     *   loop(id) -> Returns the sound id's loop value.
     *   loop(loop) -> Sets the loop value for all sounds in this Howl group.
     *   loop(loop, id) -> Sets the loop value of passed sound id.
     * @return {Howl/Boolean} Returns self or current loop value.
     */
    loop: function() {
      var self = this;
      var args = arguments;
      var loop, id, sound;

      // Determine the values for loop and id.
      if (args.length === 0) {
        // Return the grou's loop value.
        return self._loop;
      } else if (args.length === 1) {
        if (typeof args[0] === 'boolean') {
          loop = args[0];
          self._loop = loop;
        } else {
          // Return this sound's loop value.
          sound = self._soundById(parseInt(args[0], 10));
          return sound ? sound._loop : false;
        }
      } else if (args.length === 2) {
        loop = args[0];
        id = parseInt(args[1], 10);
      }

      // If no id is passed, get all ID's to be looped.
      var ids = self._getSoundIds(id);
      for (var i=0; i<ids.length; i++) {
        sound = self._soundById(ids[i]);

        if (sound) {
          sound._loop = loop;
          if (self._webAudio && sound._node && sound._node.bufferSource) {
            sound._node.bufferSource.loop = loop;
            if (loop) {
              sound._node.bufferSource.loopStart = sound._start || 0;
              sound._node.bufferSource.loopEnd = sound._stop;

              // If playing, restart playback to ensure looping updates.
              if (self.playing(ids[i])) {
                self.pause(ids[i], true);
                self.play(ids[i], true);
              }
            }
          }
        }
      }

      return self;
    },

    /**
     * Get/set the playback rate of a sound. This method can optionally take 0, 1 or 2 arguments.
     *   rate() -> Returns the first sound node's current playback rate.
     *   rate(id) -> Returns the sound id's current playback rate.
     *   rate(rate) -> Sets the playback rate of all sounds in this Howl group.
     *   rate(rate, id) -> Sets the playback rate of passed sound id.
     * @return {Howl/Number} Returns self or the current playback rate.
     */
    rate: function() {
      var self = this;
      var args = arguments;
      var rate, id;

      // Determine the values based on arguments.
      if (args.length === 0) {
        // We will simply return the current rate of the first node.
        id = self._sounds[0]._id;
      } else if (args.length === 1) {
        // First check if this is an ID, and if not, assume it is a new rate value.
        var ids = self._getSoundIds();
        var index = ids.indexOf(args[0]);
        if (index >= 0) {
          id = parseInt(args[0], 10);
        } else {
          rate = parseFloat(args[0]);
        }
      } else if (args.length === 2) {
        rate = parseFloat(args[0]);
        id = parseInt(args[1], 10);
      }

      // Update the playback rate or return the current value.
      var sound;
      if (typeof rate === 'number') {
        // If the sound hasn't loaded, add it to the load queue to change playback rate when capable.
        if (self._state !== 'loaded' || self._playLock) {
          self._queue.push({
            event: 'rate',
            action: function() {
              self.rate.apply(self, args);
            }
          });

          return self;
        }

        // Set the group rate.
        if (typeof id === 'undefined') {
          self._rate = rate;
        }

        // Update one or all volumes.
        id = self._getSoundIds(id);
        for (var i=0; i<id.length; i++) {
          // Get the sound.
          sound = self._soundById(id[i]);

          if (sound) {
            // Keep track of our position when the rate changed and update the playback
            // start position so we can properly adjust the seek position for time elapsed.
            if (self.playing(id[i])) {
              sound._rateSeek = self.seek(id[i]);
              sound._playStart = self._webAudio ? Howler.ctx.currentTime : sound._playStart;
            }
            sound._rate = rate;

            // Change the playback rate.
            if (self._webAudio && sound._node && sound._node.bufferSource) {
              sound._node.bufferSource.playbackRate.setValueAtTime(rate, Howler.ctx.currentTime);
            } else if (sound._node) {
              sound._node.playbackRate = rate;
            }

            // Reset the timers.
            var seek = self.seek(id[i]);
            var duration = ((self._sprite[sound._sprite][0] + self._sprite[sound._sprite][1]) / 1000) - seek;
            var timeout = (duration * 1000) / Math.abs(sound._rate);

            // Start a new end timer if sound is already playing.
            if (self._endTimers[id[i]] || !sound._paused) {
              self._clearTimer(id[i]);
              self._endTimers[id[i]] = setTimeout(self._ended.bind(self, sound), timeout);
            }

            self._emit('rate', sound._id);
          }
        }
      } else {
        sound = self._soundById(id);
        return sound ? sound._rate : self._rate;
      }

      return self;
    },

    /**
     * Get/set the seek position of a sound. This method can optionally take 0, 1 or 2 arguments.
     *   seek() -> Returns the first sound node's current seek position.
     *   seek(id) -> Returns the sound id's current seek position.
     *   seek(seek) -> Sets the seek position of the first sound node.
     *   seek(seek, id) -> Sets the seek position of passed sound id.
     * @return {Howl/Number} Returns self or the current seek position.
     */
    seek: function() {
      var self = this;
      var args = arguments;
      var seek, id;

      // Determine the values based on arguments.
      if (args.length === 0) {
        // We will simply return the current position of the first node.
        if (self._sounds.length) {
          id = self._sounds[0]._id;
        }
      } else if (args.length === 1) {
        // First check if this is an ID, and if not, assume it is a new seek position.
        var ids = self._getSoundIds();
        var index = ids.indexOf(args[0]);
        if (index >= 0) {
          id = parseInt(args[0], 10);
        } else if (self._sounds.length) {
          id = self._sounds[0]._id;
          seek = parseFloat(args[0]);
        }
      } else if (args.length === 2) {
        seek = parseFloat(args[0]);
        id = parseInt(args[1], 10);
      }

      // If there is no ID, bail out.
      if (typeof id === 'undefined') {
        return 0;
      }

      // If the sound hasn't loaded, add it to the load queue to seek when capable.
      if (typeof seek === 'number' && (self._state !== 'loaded' || self._playLock)) {
        self._queue.push({
          event: 'seek',
          action: function() {
            self.seek.apply(self, args);
          }
        });

        return self;
      }

      // Get the sound.
      var sound = self._soundById(id);

      if (sound) {
        if (typeof seek === 'number' && seek >= 0) {
          // Pause the sound and update position for restarting playback.
          var playing = self.playing(id);
          if (playing) {
            self.pause(id, true);
          }

          // Move the position of the track and cancel timer.
          sound._seek = seek;
          sound._ended = false;
          self._clearTimer(id);

          // Update the seek position for HTML5 Audio.
          if (!self._webAudio && sound._node && !isNaN(sound._node.duration)) {
            sound._node.currentTime = seek;
          }

          // Seek and emit when ready.
          var seekAndEmit = function() {
            // Restart the playback if the sound was playing.
            if (playing) {
              self.play(id, true);
            }

            self._emit('seek', id);
          };

          // Wait for the play lock to be unset before emitting (HTML5 Audio).
          if (playing && !self._webAudio) {
            var emitSeek = function() {
              if (!self._playLock) {
                seekAndEmit();
              } else {
                setTimeout(emitSeek, 0);
              }
            };
            setTimeout(emitSeek, 0);
          } else {
            seekAndEmit();
          }
        } else {
          if (self._webAudio) {
            var realTime = self.playing(id) ? Howler.ctx.currentTime - sound._playStart : 0;
            var rateSeek = sound._rateSeek ? sound._rateSeek - sound._seek : 0;
            return sound._seek + (rateSeek + realTime * Math.abs(sound._rate));
          } else {
            return sound._node.currentTime;
          }
        }
      }

      return self;
    },

    /**
     * Check if a specific sound is currently playing or not (if id is provided), or check if at least one of the sounds in the group is playing or not.
     * @param  {Number}  id The sound id to check. If none is passed, the whole sound group is checked.
     * @return {Boolean} True if playing and false if not.
     */
    playing: function(id) {
      var self = this;

      // Check the passed sound ID (if any).
      if (typeof id === 'number') {
        var sound = self._soundById(id);
        return sound ? !sound._paused : false;
      }

      // Otherwise, loop through all sounds and check if any are playing.
      for (var i=0; i<self._sounds.length; i++) {
        if (!self._sounds[i]._paused) {
          return true;
        }
      }

      return false;
    },

    /**
     * Get the duration of this sound. Passing a sound id will return the sprite duration.
     * @param  {Number} id The sound id to check. If none is passed, return full source duration.
     * @return {Number} Audio duration in seconds.
     */
    duration: function(id) {
      var self = this;
      var duration = self._duration;

      // If we pass an ID, get the sound and return the sprite length.
      var sound = self._soundById(id);
      if (sound) {
        duration = self._sprite[sound._sprite][1] / 1000;
      }

      return duration;
    },

    /**
     * Returns the current loaded state of this Howl.
     * @return {String} 'unloaded', 'loading', 'loaded'
     */
    state: function() {
      return this._state;
    },

    /**
     * Unload and destroy the current Howl object.
     * This will immediately stop all sound instances attached to this group.
     */
    unload: function() {
      var self = this;

      // Stop playing any active sounds.
      var sounds = self._sounds;
      for (var i=0; i<sounds.length; i++) {
        // Stop the sound if it is currently playing.
        if (!sounds[i]._paused) {
          self.stop(sounds[i]._id);
        }

        // Remove the source or disconnect.
        if (!self._webAudio) {
          // Set the source to 0-second silence to stop any downloading (except in IE).
          self._clearSound(sounds[i]._node);

          // Remove any event listeners.
          sounds[i]._node.removeEventListener('error', sounds[i]._errorFn, false);
          sounds[i]._node.removeEventListener(Howler._canPlayEvent, sounds[i]._loadFn, false);
          sounds[i]._node.removeEventListener('ended', sounds[i]._endFn, false);

          // Release the Audio object back to the pool.
          Howler._releaseHtml5Audio(sounds[i]._node);
        }

        // Empty out all of the nodes.
        delete sounds[i]._node;

        // Make sure all timers are cleared out.
        self._clearTimer(sounds[i]._id);
      }

      // Remove the references in the global Howler object.
      var index = Howler._howls.indexOf(self);
      if (index >= 0) {
        Howler._howls.splice(index, 1);
      }

      // Delete this sound from the cache (if no other Howl is using it).
      var remCache = true;
      for (i=0; i<Howler._howls.length; i++) {
        if (Howler._howls[i]._src === self._src || self._src.indexOf(Howler._howls[i]._src) >= 0) {
          remCache = false;
          break;
        }
      }

      if (cache && remCache) {
        delete cache[self._src];
      }

      // Clear global errors.
      Howler.noAudio = false;

      // Clear out `self`.
      self._state = 'unloaded';
      self._sounds = [];
      self = null;

      return null;
    },

    /**
     * Listen to a custom event.
     * @param  {String}   event Event name.
     * @param  {Function} fn    Listener to call.
     * @param  {Number}   id    (optional) Only listen to events for this sound.
     * @param  {Number}   once  (INTERNAL) Marks event to fire only once.
     * @return {Howl}
     */
    on: function(event, fn, id, once) {
      var self = this;
      var events = self['_on' + event];

      if (typeof fn === 'function') {
        events.push(once ? {id: id, fn: fn, once: once} : {id: id, fn: fn});
      }

      return self;
    },

    /**
     * Remove a custom event. Call without parameters to remove all events.
     * @param  {String}   event Event name.
     * @param  {Function} fn    Listener to remove. Leave empty to remove all.
     * @param  {Number}   id    (optional) Only remove events for this sound.
     * @return {Howl}
     */
    off: function(event, fn, id) {
      var self = this;
      var events = self['_on' + event];
      var i = 0;

      // Allow passing just an event and ID.
      if (typeof fn === 'number') {
        id = fn;
        fn = null;
      }

      if (fn || id) {
        // Loop through event store and remove the passed function.
        for (i=0; i<events.length; i++) {
          var isId = (id === events[i].id);
          if (fn === events[i].fn && isId || !fn && isId) {
            events.splice(i, 1);
            break;
          }
        }
      } else if (event) {
        // Clear out all events of this type.
        self['_on' + event] = [];
      } else {
        // Clear out all events of every type.
        var keys = Object.keys(self);
        for (i=0; i<keys.length; i++) {
          if ((keys[i].indexOf('_on') === 0) && Array.isArray(self[keys[i]])) {
            self[keys[i]] = [];
          }
        }
      }

      return self;
    },

    /**
     * Listen to a custom event and remove it once fired.
     * @param  {String}   event Event name.
     * @param  {Function} fn    Listener to call.
     * @param  {Number}   id    (optional) Only listen to events for this sound.
     * @return {Howl}
     */
    once: function(event, fn, id) {
      var self = this;

      // Setup the event listener.
      self.on(event, fn, id, 1);

      return self;
    },

    /**
     * Emit all events of a specific type and pass the sound id.
     * @param  {String} event Event name.
     * @param  {Number} id    Sound ID.
     * @param  {Number} msg   Message to go with event.
     * @return {Howl}
     */
    _emit: function(event, id, msg) {
      var self = this;
      var events = self['_on' + event];

      // Loop through event store and fire all functions.
      for (var i=events.length-1; i>=0; i--) {
        // Only fire the listener if the correct ID is used.
        if (!events[i].id || events[i].id === id || event === 'load') {
          setTimeout(function(fn) {
            fn.call(this, id, msg);
          }.bind(self, events[i].fn), 0);

          // If this event was setup with `once`, remove it.
          if (events[i].once) {
            self.off(event, events[i].fn, events[i].id);
          }
        }
      }

      // Pass the event type into load queue so that it can continue stepping.
      self._loadQueue(event);

      return self;
    },

    /**
     * Queue of actions initiated before the sound has loaded.
     * These will be called in sequence, with the next only firing
     * after the previous has finished executing (even if async like play).
     * @return {Howl}
     */
    _loadQueue: function(event) {
      var self = this;

      if (self._queue.length > 0) {
        var task = self._queue[0];

        // Remove this task if a matching event was passed.
        if (task.event === event) {
          self._queue.shift();
          self._loadQueue();
        }

        // Run the task if no event type is passed.
        if (!event) {
          task.action();
        }
      }

      return self;
    },

    /**
     * Fired when playback ends at the end of the duration.
     * @param  {Sound} sound The sound object to work with.
     * @return {Howl}
     */
    _ended: function(sound) {
      var self = this;
      var sprite = sound._sprite;

      // If we are using IE and there was network latency we may be clipping
      // audio before it completes playing. Lets check the node to make sure it
      // believes it has completed, before ending the playback.
      if (!self._webAudio && sound._node && !sound._node.paused && !sound._node.ended && sound._node.currentTime < sound._stop) {
        setTimeout(self._ended.bind(self, sound), 100);
        return self;
      }

      // Should this sound loop?
      var loop = !!(sound._loop || self._sprite[sprite][2]);

      // Fire the ended event.
      self._emit('end', sound._id);

      // Restart the playback for HTML5 Audio loop.
      if (!self._webAudio && loop) {
        self.stop(sound._id, true).play(sound._id);
      }

      // Restart this timer if on a Web Audio loop.
      if (self._webAudio && loop) {
        self._emit('play', sound._id);
        sound._seek = sound._start || 0;
        sound._rateSeek = 0;
        sound._playStart = Howler.ctx.currentTime;

        var timeout = ((sound._stop - sound._start) * 1000) / Math.abs(sound._rate);
        self._endTimers[sound._id] = setTimeout(self._ended.bind(self, sound), timeout);
      }

      // Mark the node as paused.
      if (self._webAudio && !loop) {
        sound._paused = true;
        sound._ended = true;
        sound._seek = sound._start || 0;
        sound._rateSeek = 0;
        self._clearTimer(sound._id);

        // Clean up the buffer source.
        self._cleanBuffer(sound._node);

        // Attempt to auto-suspend AudioContext if no sounds are still playing.
        Howler._autoSuspend();
      }

      // When using a sprite, end the track.
      if (!self._webAudio && !loop) {
        self.stop(sound._id, true);
      }

      return self;
    },

    /**
     * Clear the end timer for a sound playback.
     * @param  {Number} id The sound ID.
     * @return {Howl}
     */
    _clearTimer: function(id) {
      var self = this;

      if (self._endTimers[id]) {
        // Clear the timeout or remove the ended listener.
        if (typeof self._endTimers[id] !== 'function') {
          clearTimeout(self._endTimers[id]);
        } else {
          var sound = self._soundById(id);
          if (sound && sound._node) {
            sound._node.removeEventListener('ended', self._endTimers[id], false);
          }
        }

        delete self._endTimers[id];
      }

      return self;
    },

    /**
     * Return the sound identified by this ID, or return null.
     * @param  {Number} id Sound ID
     * @return {Object}    Sound object or null.
     */
    _soundById: function(id) {
      var self = this;

      // Loop through all sounds and find the one with this ID.
      for (var i=0; i<self._sounds.length; i++) {
        if (id === self._sounds[i]._id) {
          return self._sounds[i];
        }
      }

      return null;
    },

    /**
     * Return an inactive sound from the pool or create a new one.
     * @return {Sound} Sound playback object.
     */
    _inactiveSound: function() {
      var self = this;

      self._drain();

      // Find the first inactive node to recycle.
      for (var i=0; i<self._sounds.length; i++) {
        if (self._sounds[i]._ended) {
          return self._sounds[i].reset();
        }
      }

      // If no inactive node was found, create a new one.
      return new Sound(self);
    },

    /**
     * Drain excess inactive sounds from the pool.
     */
    _drain: function() {
      var self = this;
      var limit = self._pool;
      var cnt = 0;
      var i = 0;

      // If there are less sounds than the max pool size, we are done.
      if (self._sounds.length < limit) {
        return;
      }

      // Count the number of inactive sounds.
      for (i=0; i<self._sounds.length; i++) {
        if (self._sounds[i]._ended) {
          cnt++;
        }
      }

      // Remove excess inactive sounds, going in reverse order.
      for (i=self._sounds.length - 1; i>=0; i--) {
        if (cnt <= limit) {
          return;
        }

        if (self._sounds[i]._ended) {
          // Disconnect the audio source when using Web Audio.
          if (self._webAudio && self._sounds[i]._node) {
            self._sounds[i]._node.disconnect(0);
          }

          // Remove sounds until we have the pool size.
          self._sounds.splice(i, 1);
          cnt--;
        }
      }
    },

    /**
     * Get all ID's from the sounds pool.
     * @param  {Number} id Only return one ID if one is passed.
     * @return {Array}    Array of IDs.
     */
    _getSoundIds: function(id) {
      var self = this;

      if (typeof id === 'undefined') {
        var ids = [];
        for (var i=0; i<self._sounds.length; i++) {
          ids.push(self._sounds[i]._id);
        }

        return ids;
      } else {
        return [id];
      }
    },

    /**
     * Load the sound back into the buffer source.
     * @param  {Sound} sound The sound object to work with.
     * @return {Howl}
     */
    _refreshBuffer: function(sound) {
      var self = this;

      // Setup the buffer source for playback.
      sound._node.bufferSource = Howler.ctx.createBufferSource();
      sound._node.bufferSource.buffer = cache[self._src];

      // Connect to the correct node.
      if (sound._panner) {
        sound._node.bufferSource.connect(sound._panner);
      } else {
        sound._node.bufferSource.connect(sound._node);
      }

      // Setup looping and playback rate.
      sound._node.bufferSource.loop = sound._loop;
      if (sound._loop) {
        sound._node.bufferSource.loopStart = sound._start || 0;
        sound._node.bufferSource.loopEnd = sound._stop || 0;
      }
      sound._node.bufferSource.playbackRate.setValueAtTime(sound._rate, Howler.ctx.currentTime);

      return self;
    },

    /**
     * Prevent memory leaks by cleaning up the buffer source after playback.
     * @param  {Object} node Sound's audio node containing the buffer source.
     * @return {Howl}
     */
    _cleanBuffer: function(node) {
      var self = this;
      var isIOS = Howler._navigator && Howler._navigator.vendor.indexOf('Apple') >= 0;

      if (!node.bufferSource) {
        return self;
      }

      if (Howler._scratchBuffer && node.bufferSource) {
        node.bufferSource.onended = null;
        node.bufferSource.disconnect(0);
        if (isIOS) {
          try { node.bufferSource.buffer = Howler._scratchBuffer; } catch(e) {}
        }
      }
      node.bufferSource = null;

      return self;
    },

    /**
     * Set the source to a 0-second silence to stop any downloading (except in IE).
     * @param  {Object} node Audio node to clear.
     */
    _clearSound: function(node) {
      var checkIE = /MSIE |Trident\//.test(Howler._navigator && Howler._navigator.userAgent);
      if (!checkIE) {
        node.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      }
    }
  };

  /** Single Sound Methods **/
  /***************************************************************************/

  /**
   * Setup the sound object, which each node attached to a Howl group is contained in.
   * @param {Object} howl The Howl parent group.
   */
  var Sound = function(howl) {
    this._parent = howl;
    this.init();
  };
  Sound.prototype = {
    /**
     * Initialize a new Sound object.
     * @return {Sound}
     */
    init: function() {
      var self = this;
      var parent = self._parent;

      // Setup the default parameters.
      self._muted = parent._muted;
      self._loop = parent._loop;
      self._volume = parent._volume;
      self._rate = parent._rate;
      self._seek = 0;
      self._paused = true;
      self._ended = true;
      self._sprite = '__default';

      // Generate a unique ID for this sound.
      self._id = ++Howler._counter;

      // Add itself to the parent's pool.
      parent._sounds.push(self);

      // Create the new node.
      self.create();

      return self;
    },

    /**
     * Create and setup a new sound object, whether HTML5 Audio or Web Audio.
     * @return {Sound}
     */
    create: function() {
      var self = this;
      var parent = self._parent;
      var volume = (Howler._muted || self._muted || self._parent._muted) ? 0 : self._volume;

      if (parent._webAudio) {
        // Create the gain node for controlling volume (the source will connect to this).
        self._node = (typeof Howler.ctx.createGain === 'undefined') ? Howler.ctx.createGainNode() : Howler.ctx.createGain();
        self._node.gain.setValueAtTime(volume, Howler.ctx.currentTime);
        self._node.paused = true;
        self._node.connect(Howler.masterGain);
      } else if (!Howler.noAudio) {
        // Get an unlocked Audio object from the pool.
        self._node = Howler._obtainHtml5Audio();

        // Listen for errors (http://dev.w3.org/html5/spec-author-view/spec.html#mediaerror).
        self._errorFn = self._errorListener.bind(self);
        self._node.addEventListener('error', self._errorFn, false);

        // Listen for 'canplaythrough' event to let us know the sound is ready.
        self._loadFn = self._loadListener.bind(self);
        self._node.addEventListener(Howler._canPlayEvent, self._loadFn, false);

        // Listen for the 'ended' event on the sound to account for edge-case where
        // a finite sound has a duration of Infinity.
        self._endFn = self._endListener.bind(self);
        self._node.addEventListener('ended', self._endFn, false);

        // Setup the new audio node.
        self._node.src = parent._src;
        self._node.preload = parent._preload === true ? 'auto' : parent._preload;
        self._node.volume = volume * Howler.volume();

        // Begin loading the source.
        self._node.load();
      }

      return self;
    },

    /**
     * Reset the parameters of this sound to the original state (for recycle).
     * @return {Sound}
     */
    reset: function() {
      var self = this;
      var parent = self._parent;

      // Reset all of the parameters of this sound.
      self._muted = parent._muted;
      self._loop = parent._loop;
      self._volume = parent._volume;
      self._rate = parent._rate;
      self._seek = 0;
      self._rateSeek = 0;
      self._paused = true;
      self._ended = true;
      self._sprite = '__default';

      // Generate a new ID so that it isn't confused with the previous sound.
      self._id = ++Howler._counter;

      return self;
    },

    /**
     * HTML5 Audio error listener callback.
     */
    _errorListener: function() {
      var self = this;

      // Fire an error event and pass back the code.
      self._parent._emit('loaderror', self._id, self._node.error ? self._node.error.code : 0);

      // Clear the event listener.
      self._node.removeEventListener('error', self._errorFn, false);
    },

    /**
     * HTML5 Audio canplaythrough listener callback.
     */
    _loadListener: function() {
      var self = this;
      var parent = self._parent;

      // Round up the duration to account for the lower precision in HTML5 Audio.
      parent._duration = Math.ceil(self._node.duration * 10) / 10;

      // Setup a sprite if none is defined.
      if (Object.keys(parent._sprite).length === 0) {
        parent._sprite = {__default: [0, parent._duration * 1000]};
      }

      if (parent._state !== 'loaded') {
        parent._state = 'loaded';
        parent._emit('load');
        parent._loadQueue();
      }

      // Clear the event listener.
      self._node.removeEventListener(Howler._canPlayEvent, self._loadFn, false);
    },

    /**
     * HTML5 Audio ended listener callback.
     */
    _endListener: function() {
      var self = this;
      var parent = self._parent;

      // Only handle the `ended`` event if the duration is Infinity.
      if (parent._duration === Infinity) {
        // Update the parent duration to match the real audio duration.
        // Round up the duration to account for the lower precision in HTML5 Audio.
        parent._duration = Math.ceil(self._node.duration * 10) / 10;

        // Update the sprite that corresponds to the real duration.
        if (parent._sprite.__default[1] === Infinity) {
          parent._sprite.__default[1] = parent._duration * 1000;
        }

        // Run the regular ended method.
        parent._ended(self);
      }

      // Clear the event listener since the duration is now correct.
      self._node.removeEventListener('ended', self._endFn, false);
    }
  };

  /** Helper Methods **/
  /***************************************************************************/

  var cache = {};

  /**
   * Buffer a sound from URL, Data URI or cache and decode to audio source (Web Audio API).
   * @param  {Howl} self
   */
  var loadBuffer = function(self) {
    var url = self._src;

    // Check if the buffer has already been cached and use it instead.
    if (cache[url]) {
      // Set the duration from the cache.
      self._duration = cache[url].duration;

      // Load the sound into this Howl.
      loadSound(self);

      return;
    }

    if (/^data:[^;]+;base64,/.test(url)) {
      // Decode the base64 data URI without XHR, since some browsers don't support it.
      var data = atob(url.split(',')[1]);
      var dataView = new Uint8Array(data.length);
      for (var i=0; i<data.length; ++i) {
        dataView[i] = data.charCodeAt(i);
      }

      decodeAudioData(dataView.buffer, self);
    } else {
      // Load the buffer from the URL.
      var xhr = new XMLHttpRequest();
      xhr.open(self._xhr.method, url, true);
      xhr.withCredentials = self._xhr.withCredentials;
      xhr.responseType = 'arraybuffer';

      // Apply any custom headers to the request.
      if (self._xhr.headers) {
        Object.keys(self._xhr.headers).forEach(function(key) {
          xhr.setRequestHeader(key, self._xhr.headers[key]);
        });
      }

      xhr.onload = function() {
        // Make sure we get a successful response back.
        var code = (xhr.status + '')[0];
        if (code !== '0' && code !== '2' && code !== '3') {
          self._emit('loaderror', null, 'Failed loading audio file with status: ' + xhr.status + '.');
          return;
        }

        decodeAudioData(xhr.response, self);
      };
      xhr.onerror = function() {
        // If there is an error, switch to HTML5 Audio.
        if (self._webAudio) {
          self._html5 = true;
          self._webAudio = false;
          self._sounds = [];
          delete cache[url];
          self.load();
        }
      };
      safeXhrSend(xhr);
    }
  };

  /**
   * Send the XHR request wrapped in a try/catch.
   * @param  {Object} xhr XHR to send.
   */
  var safeXhrSend = function(xhr) {
    try {
      xhr.send();
    } catch (e) {
      xhr.onerror();
    }
  };

  /**
   * Decode audio data from an array buffer.
   * @param  {ArrayBuffer} arraybuffer The audio data.
   * @param  {Howl}        self
   */
  var decodeAudioData = function(arraybuffer, self) {
    // Fire a load error if something broke.
    var error = function() {
      self._emit('loaderror', null, 'Decoding audio data failed.');
    };

    // Load the sound on success.
    var success = function(buffer) {
      if (buffer && self._sounds.length > 0) {
        cache[self._src] = buffer;
        loadSound(self, buffer);
      } else {
        error();
      }
    };

    // Decode the buffer into an audio source.
    if (typeof Promise !== 'undefined' && Howler.ctx.decodeAudioData.length === 1) {
      Howler.ctx.decodeAudioData(arraybuffer).then(success).catch(error);
    } else {
      Howler.ctx.decodeAudioData(arraybuffer, success, error);
    }
  }

  /**
   * Sound is now loaded, so finish setting everything up and fire the loaded event.
   * @param  {Howl} self
   * @param  {Object} buffer The decoded buffer sound source.
   */
  var loadSound = function(self, buffer) {
    // Set the duration.
    if (buffer && !self._duration) {
      self._duration = buffer.duration;
    }

    // Setup a sprite if none is defined.
    if (Object.keys(self._sprite).length === 0) {
      self._sprite = {__default: [0, self._duration * 1000]};
    }

    // Fire the loaded event.
    if (self._state !== 'loaded') {
      self._state = 'loaded';
      self._emit('load');
      self._loadQueue();
    }
  };

  /**
   * Setup the audio context when available, or switch to HTML5 Audio mode.
   */
  var setupAudioContext = function() {
    // If we have already detected that Web Audio isn't supported, don't run this step again.
    if (!Howler.usingWebAudio) {
      return;
    }

    // Check if we are using Web Audio and setup the AudioContext if we are.
    try {
      if (typeof AudioContext !== 'undefined') {
        Howler.ctx = new AudioContext();
      } else if (typeof webkitAudioContext !== 'undefined') {
        Howler.ctx = new webkitAudioContext();
      } else {
        Howler.usingWebAudio = false;
      }
    } catch(e) {
      Howler.usingWebAudio = false;
    }

    // If the audio context creation still failed, set using web audio to false.
    if (!Howler.ctx) {
      Howler.usingWebAudio = false;
    }

    // Check if a webview is being used on iOS8 or earlier (rather than the browser).
    // If it is, disable Web Audio as it causes crashing.
    var iOS = (/iP(hone|od|ad)/.test(Howler._navigator && Howler._navigator.platform));
    var appVersion = Howler._navigator && Howler._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/);
    var version = appVersion ? parseInt(appVersion[1], 10) : null;
    if (iOS && version && version < 9) {
      var safari = /safari/.test(Howler._navigator && Howler._navigator.userAgent.toLowerCase());
      if (Howler._navigator && !safari) {
        Howler.usingWebAudio = false;
      }
    }

    // Create and expose the master GainNode when using Web Audio (useful for plugins or advanced usage).
    if (Howler.usingWebAudio) {
      Howler.masterGain = (typeof Howler.ctx.createGain === 'undefined') ? Howler.ctx.createGainNode() : Howler.ctx.createGain();
      Howler.masterGain.gain.setValueAtTime(Howler._muted ? 0 : Howler._volume, Howler.ctx.currentTime);
      Howler.masterGain.connect(Howler.ctx.destination);
    }

    // Re-run the setup on Howler.
    Howler._setup();
  };

  // Add support for AMD (Asynchronous Module Definition) libraries such as require.js.
  if (typeof define === 'function' && define.amd) {
    define([], function() {
      return {
        Howler: Howler,
        Howl: Howl
      };
    });
  }

  // Add support for CommonJS libraries such as browserify.
  if (typeof exports !== 'undefined') {
    exports.Howler = Howler;
    exports.Howl = Howl;
  }

  // Add to global in Node.js (for testing, etc).
  if (typeof global !== 'undefined') {
    global.HowlerGlobal = HowlerGlobal;
    global.Howler = Howler;
    global.Howl = Howl;
    global.Sound = Sound;
  } else if (typeof window !== 'undefined') {  // Define globally in case AMD is not available or unused.
    window.HowlerGlobal = HowlerGlobal;
    window.Howler = Howler;
    window.Howl = Howl;
    window.Sound = Sound;
  }
})();

;
/* js/data/day-01-sounds.js */
"use strict";
// Библиотечный Kenney CC0: короткие события без петли скольжения.
window.Day01SoundFiles = Object.freeze({
  collect: { file: "collect", volume: 0.57 },
  high: { file: "high", volume: 0.24 },
  jump: { file: "jump", volume: 0.49 },
  land: { file: "land", volume: 0.47 },
  "land-alt": { file: "land-alt", volume: 0.32 },
  hit: { file: "hit", volume: 0.9 },
  tick: { file: "tick", volume: 0.26 },
  start: { file: "start", volume: 0.18 },
  finish: { file: "finish", volume: 0.42 },
});

;
/* js/day-01-audio.js */
"use strict";
// Короткие библиотечные эффекты, ограниченные голоса, общая пауза и никакого фонового шума.
window.Day01Audio = (() => {
  const sounds = new Map(),
    voices = [],
    events = [],
    errors = [],
    counts = {},
    permits = new Map();
  let enabled = true,
    unlocked = false,
    running = false,
    grounded = true,
    lastCollect = -100,
    streak = 0,
    landing = 0,
    epoch = 0;
  function prepare() {
    if (sounds.size || typeof Howl !== "function") return;
    for (const [name, config] of Object.entries(Day01SoundFiles))
      sounds.set(
        name,
        new Howl({
          src: [window.AdventPackedAudio?.[config.file] || "assets/audio/day-01/" + config.file + ".wav"],
          format: ["wav"],
          // В сети короткий эффект декодируется один раз, без новых media-загрузок на каждый голос.
          html5: location.protocol === "file:",
          preload: true,
          volume: config.volume,
          pool: 3,
          onloaderror: (id, error) =>
            errors.push({ name, error: String(error) }),
          onplayerror: (id, error) =>
            errors.push({ name, error: String(error) }),
          onplay(id) {
            if (
              !enabled ||
              permits.get(id) !== epoch ||
              (!running && name !== "finish")
            )
              this.stop(id);
          },
          onend(id) {
            permits.delete(id);
            const i = voices.findIndex((v) => v.howl === this && v.id === id);
            if (i >= 0) voices.splice(i, 1);
          },
        }),
      );
  }
  function play(name, options = {}) {
    if (!enabled || !unlocked || (!running && name !== "finish")) return;
    if (name === "land") name = landing++ % 2 ? "land-alt" : "land";
    const howl = sounds.get(name);
    if (!howl || howl.state() !== "loaded") return;
    for (let i = voices.length - 1; i >= 0; i--)
      if (!voices[i].howl.playing(voices[i].id)) voices.splice(i, 1);
    const collecting = name === "collect" || name === "high";
    if (collecting) {
      const time = options.time ?? performance.now() / 1000;
      streak = time - lastCollect < 0.55 ? (streak + 1) % 4 : 0;
      lastCollect = time;
    }
    // События звучат вместе; повтор одного короткого сигнала использует тот же канал.
    const same = voices.filter((v) => v.name === name);
    if (same.length) {
      same[0].howl.stop(same[0].id);
      permits.delete(same[0].id);
      voices.splice(voices.indexOf(same[0]), 1);
    }
    while (voices.length >= 6) {
      const old = voices.shift();
      old.howl.stop(old.id);
    }
    const id = howl.play();
    permits.set(id, epoch);
    if (collecting) howl.rate(1 + streak * 0.035, id);
    voices.push({ name, howl, id });
    events.push(name);
    if (events.length > 80) events.shift();
    counts[name] = (counts[name] || 0) + 1;
  }
  function pause() {
    running = false;
    epoch++;
    permits.clear();
    for (const h of sounds.values()) h.stop();
    voices.length = 0;
    lastCollect = -100;
    streak = 0;
  }
  return {
    prepare,
    // Отсчёт не опережает декодирование коротких сигналов. Ошибка звука
    // или запрет автозапуска не должны заблокировать старт забега.
    async ready() {
      if (!enabled) return;
      prepare();
      const loading=[...sounds.values()].filter(h=>h.state()==="loading");
      if (!loading.length) return;
      await new Promise(resolve=>{
        const finish=()=>{
          clearTimeout(timer);
          for(const h of loading){h.off("load",check);h.off("loaderror",finish)}
          resolve();
        };
        const check=()=>{if(loading.every(h=>h.state()!=="loading"))finish()};
        const timer=setTimeout(finish,900);
        for(const h of loading){h.on("load",check);h.on("loaderror",finish)}
        check();
      });
    },
    unlock() {
      unlocked = true;
      prepare();
    },
    play,
    pause,
    update(active, onGround) {
      running = active;
      grounded = onGround;
      if (!active)
        for (const v of voices.slice())
          if (v.name !== "finish") {
            v.howl.stop(v.id);
            voices.splice(voices.indexOf(v), 1);
          }
    },
    setEnabled(value) {
      enabled = !!value;
      if (!enabled) pause();
    },
    get state() {
      return {
        enabled,
        unlocked,
        running,
        grounded,
        effects:
          sounds.size &&
          [...sounds.values()].every((h) => h.state() === "loaded")
            ? "loaded"
            : "loading",
        playingSlide: false,
        playingEffect: voices.some((v) => v.howl.playing(v.id)),
        voices: voices.length,
        events: [...events],
        counts: { ...counts },
        errors: [...errors],
      };
    },
  };
})();
AdventMedia.registerChannel("day-01", Day01Audio);

;
/* js/activities/day-01.js */
"use strict";

// Продвижение по неподвижному миру: дорога, декорации и предметы используют одну камеру.
(() => {
  // Учитываем внутренний размер курса, в том числе при просмотре мышью.
  const handheld = () => innerHeight > innerWidth || innerHeight <= 550 || matchMedia("(pointer:coarse)").matches && innerWidth <= 1200;
  let phoneLayout=false, lastShape=null;
  const dayWindow = document.getElementById("day-window");
  let root = null,
    heading = null;
  const C = Day01Config,
    $ = (id) => (id === "gift" ? root : root?.querySelector("#d1-" + id)),
    clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const images = {},
    nodes = new Map(),
    held = new Set();
  let context = {},
    opened = false,
    ready = false,
    mode = "loading",
    time = 0,
    countdown = 3,
    score = 0,
    best = 0,
    hits = 0;
  let x = 0,
    target = 0,
    move = null,
    queued = 0,
    jumpAt = -100,
    stumbleUntil = 0,
    protectUntil = 0,
    objects = [],
    trees = [],
    catHit = false;
  let width = 1,
    height = 1,
    frame = 0,
    last = 0,
    controller = null,
    observer = null,
    portrait = false,
    savedFocus = null;
  const systemMotion = matchMedia("(prefers-reduced-motion:reduce)");
  const reduced = {
    get matches() {
      return systemMotion.matches || context.motion === true;
    },
  };
  let track = null,
    seed = 0,
    previousFingerprint = "",
    finishTime = 0;
  let lastCountdown = 0;
  let scormPending = null;
  let loadPromise = null,
    serial = 0,
    seedCounter = 0;
  const engine = new Day01Engine(onEngineEvent);
  const worldZ = () =>
    (engine.progress || 0) +
    (mode === "finishing"
      ? C.speedAt(C.routeDuration) *
        C.speedMultiplier *
        (finishTime - (finishTime * finishTime) / 2)
      : 0);
  const shines = [];
  let shakeBeat = -1;
  const audio = AdventMedia.channel("day-01"),
    flakes = [];
  let snowBudget = 0,
    airborne = false;
  const projection = (wx, wz, wy = 0) => {
    const z = wz - (worldZ() - C.cameraBehind),
      cameraX = x * 0.15;
    return {
      // Центральная сцена 16:9 вписывается целиком; по бокам продолжается лес.
      x: width / 2 + ((phoneLayout ? Math.min(width * .49, height * .96) : Math.min(height * (16 / 9),width) * .48) * (wx - cameraX)) / z,
      y: height * C.horizon + (height * .9 * C.cameraHeight -
        (phoneLayout ? Math.min(width * .55,height * .9) : height * .9) * wy) / z,
      scale: (phoneLayout ? Math.min(width * .55,height * .9) : height * .9) / z,
      z,
    };
  };
  function pull() {
    time = engine.time;
    score = engine.score;
    hits = engine.hits;
    x = engine.x;
    target = engine.target;
    jumpAt = engine.jumpAt;
    stumbleUntil = engine.stumbleUntil;
    protectUntil = engine.protectUntil;
    objects = engine.track.objects;
  }
  function makeWorld() {
    track = Day01Tracks.generate(seed, previousFingerprint);
    previousFingerprint = track.fingerprint;
    engine.reset(track);
    pull();
    trees = [];
    for (
      let i = 0;
      i < Math.ceil((C.distance(C.routeDuration) + 220) / 7.6);
      i++
    )
      for (const side of [-1, 1]) {
        const n = (Math.sin(i * 13.47 + side * 23.1) * 43758.5) % 1;
        trees.push({
          x: side * (9.5 + Math.abs(n) * 8),
          z: i * 7.6 + (side > 0 ? 3.8 : 0),
          h: 11 + Math.abs(n) * 7,
        });
      }
    // Открытая площадка у домика: деревья не растут сквозь стены.
    trees = trees.filter(
      (t) =>
        !(
          Math.abs(t.x - C.finishCabin.x) < C.roadHalf + 7 &&
          Math.abs(t.z - (C.distance(C.routeDuration) + C.finishCabin.ahead)) <
            C.finishCabin.clearing
        ),
    );
    for (const node of nodes.values()) {
      node.shadow?.remove();
      node.remove();
    }
    nodes.clear();
  }
  function onEngineEvent(event) {
    if (event.type === "jump") {
      airborne = true;
      audio.play("jump");
    }
    if (event.type === "hit") {
      airborne = false;
      throwSnow(16, true);
      audio.play("hit");
      shakeBeat = 0;
      $("impact-status").textContent =
        "Столкновение " +
        engine.hits +
        ". Движение остановлено на одну секунду.";
    }
    if (event.type === "collect") {
      audio.play(event.high ? "high" : "collect", { time: engine.time });
      if (!reduced.matches)
        for (let i = 0; i < 6 && shines.length < 36; i++)
          shines.push({
            x: event.object.x,
            z: event.object.z,
            y: event.object.height,
            age: 0,
            life: 0.28,
            vx: (Math.random() - 0.5) * 3,
            vy: 0.7 + Math.random() * 1.4,
          });
      const n = nodes.get(event.object.id);
      n?.shadow?.remove();
      n?.remove();
      nodes.delete(event.object.id);
      const readout = root.querySelector(".score .ui-number");
      readout.classList.remove("score-pop");
      void readout.offsetWidth;
      readout.classList.add("score-pop");
    }
    if (event.type === "complete") {
      if (!event.arrived) {
        show("timeout");
        stop();
        return;
      }
      best = C.demo
        ? Math.max(best, event.score)
        : context.services.state.finishRun(event.score, C.rulesVersion);
      finishTime = 0;
      show("finishing");
      audio.play("finish");
    }
  }
  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }
  function schedule() {
    if (
      !frame &&
      opened &&
      !portrait &&
      !document.hidden &&
      ["running", "countdown", "finishing"].includes(mode)
    )
      frame = requestAnimationFrame(tick);
  }
  function tick(now) {
    frame = 0;
    const dt = last ? (now - last) / 1000 : 0;
    last = now;
    advance(dt);
    render();
    schedule();
  }
  function begin() {
    if (portrait) return;
    // Сохраняем жест запуска звука, даже если пакет трассы ещё в пути.
    if (context.soundEnabled && location.protocol!=="file:" && window.Howler) {
      Howler.volume();
      if(Howler.ctx?.state==="suspended")Howler.ctx.resume().catch(()=>{});
    }
    if (!ready) { waitToStart(); return; }
    audio.unlock();
    audio.pause();
    flakes.length = 0;
    shines.length = 0;
    shakeBeat = -1;
    $("impact-status").textContent = "";
    snowBudget = 0;
    airborne = false;
    stop();
    time = 0;
    score = 0;
    hits = 0;
    x = 0;
    target = 0;
    move = null;
    queued = 0;
    jumpAt = -100;
    stumbleUntil = 0;
    protectUntil = 0;
    catHit = false;
    countdown = C.countdown;
    finishTime = 0;
    seed = new Uint32Array(1);
    crypto.getRandomValues(seed);
    seed = seed[0];
    const q = new URLSearchParams(location.search);
    if (q.has("test") && q.has("seed"))
      seed = (Number(q.get("seed")) + seedCounter++) >>> 0;
    makeWorld();
    show("countdown");
    schedule();
  }
  function steer(direction) {
    if (mode === "running") {
      engine.steer(direction);
      pull();
    }
  }
  function jump() {
    if (mode === "running") {
      engine.jump();
      pull();
    }
  }
  // Широкий боковой веер от передней части полозьев и небольшой задний след.
  function throwSnow(count, burst = false) {
    if (reduced.matches || context.snowEnabled === false) return;
    const half =
      ((phoneLayout ? Math.min(width * .34, height * .37) : height * .37) * 0.591 * 0.38 * C.cameraBehind) / (width * 0.48);
    for (
      let i = 0;
      i < count && flakes.length < C.snow.limit * (context.light ? 0.5 : 1);
      i++
    ) {
      const side = i % 2 ? 1 : -1;
      const spray = burst || Math.random() < C.snow.sideFraction;
      flakes.push({
        x: x + side * half + (Math.random() - 0.5) * 0.18,
        z:
          worldZ() +
          (spray
            ? C.snow.frontMin + Math.random() * C.snow.frontSpan
            : -0.1 - Math.random() * 0.25),
        y: 0.04,
        vx:
          side *
          (spray
            ? C.snow.outMin + Math.random() * C.snow.outSpan
            : 1.5 + Math.random() * 4),
        vz: -1 - Math.random() * 2,
        vy: spray
          ? C.snow.upMin + Math.random() * C.snow.upSpan
          : 2 + Math.random() * 2,
        age: 0,
        life: (burst ? 0.6 : C.snow.life) + Math.random() * 0.12,
        size: (spray ? 0.02 : 0.012) + Math.random() * 0.045,
      });
    }
  }
  function updateSnow(dt) {
    // Снег с боков санок и шерсти показывает восстановление без надписей.
    if (
      time < stumbleUntil &&
      !reduced.matches &&
      context.snowEnabled !== false
    ) {
      const beat = Math.floor((1 - (stumbleUntil - time) / C.stumble) * 4);
      if (beat > shakeBeat && beat < 4) {
        shakeBeat = beat;
        for (const side of [-1, 1])
          for (let i = 0; i < 4; i++)
            flakes.push({
              x: x + side * (0.45 + Math.random() * 0.25),
              z: worldZ() + 0.8,
              y: 1.25 + Math.random() * 0.55,
              vx: side * (1.2 + Math.random() * 1.6),
              vz: 0,
              vy: 1.2 + Math.random() * 1.5,
              age: 0,
              life: 0.38,
              size: 0.035 + Math.random() * 0.035,
            });
      }
    }
    for (let i = shines.length - 1; i >= 0; i--) {
      const p = shines[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += mode === "running" ? engine.deltaDistance : 0;
      if (p.age > p.life) shines.splice(i, 1);
    }
    for (let i = flakes.length - 1; i >= 0; i--) {
      const p = flakes[i];
      p.age += dt;
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.y += p.vy * dt;
      p.vy -= 8 * dt;
      if (p.age > p.life || p.y < -0.1) flakes.splice(i, 1);
    }
    const onGround =
      time + (mode === "finishing" ? finishTime : 0) - jumpAt >= C.jump;
    if (airborne && onGround) {
      airborne = false;
      throwSnow(20, true);
      audio.play("land");
    }
    if (onGround && mode === "running" && time >= stumbleUntil) {
      snowBudget += dt * C.snow.rate * (context.light ? 0.5 : 1);
      while (snowBudget >= 2) {
        throwSnow(2);
        snowBudget -= 2;
      }
    }
  }
  function catX() {
    return Day01Tracks.catX(track.cat, engine.catTime);
  }
  function step(dt) {
    engine.step(dt);
    pull();
    updateSnow(dt);
  }
  function advance(seconds) {
    let left = Math.max(0, seconds);
    if (mode === "countdown") {
      const used = Math.min(left, countdown);
      left -= used;
      countdown -= used;
      if (countdown <= 1e-8) show("running");
    }
    while (left > 1e-8 && mode === "running") {
      const dt = Math.min(C.step, left);
      step(dt);
      left -= dt;
    }
    if (mode === "finishing") {
      finishTime = Math.min(1, finishTime + left);
      updateSnow(left);
      if (finishTime >= 1) {
        show("result");
        stop();
      }
    }
  }
  function pause() {
    if (phoneLayout) for (const id of ["left", "right", "jump"]) delete $(id).dataset.down;
    audio.pause();
    if (mode === "finishing") {
      finishTime = 1;
      show("result");
    }
    if (["running", "countdown", "finishing"].includes(mode)) {
      stop();
      engine.queued = 0;
      held.clear();
      show("pause");
    }
  }
  function resume() {
    if (mode !== "pause") return;
    audio.unlock();
    stop();
    countdown = C.countdown;
    show("countdown");
    schedule();
  }
  function show(next) {
    mode = next;
    const view = next === "running" ? "game" : next;
    if (["pause", "cover", "loading", "error", "countdown"].includes(next))
      audio.pause();
    root.dataset.view = view;
    root.classList.toggle("paused", next !== "running");
    const field = [
      "running",
      "countdown",
      "pause",
      "finishing",
      "timeout",
    ].includes(next);
    $("cover").hidden = next !== "cover";
    $("game").hidden = !field;
    $("game").inert = next === "pause" || next === "timeout";
    $("pause-view").hidden = next !== "pause" && next !== "timeout";
    $("pause-panel").querySelector("h2").textContent =
      next === "timeout" ? "Время вышло" : "Пауза";
    $("pause-panel").ariaLabel = next === "timeout" ? "Время вышло" : "Пауза";
    $("continue").hidden = next === "timeout";
    $("restart").classList.toggle("secondary", next !== "timeout");
    $("hud").hidden = !field;
    root.querySelector(".game-sound").hidden = !field;
    $("pause-slot").hidden = !field;
    $("pause").hidden = next !== "running" && next !== "countdown";
    $("countdown-layer").hidden = next !== "countdown";
    $("finish-layer").hidden = true;
    for (const id of ["result", "loading", "error"])
      $(id + "-view").hidden = next !== id;
    $("result-title").hidden = next !== "result";
    $("cover-backdrop").hidden = !["cover", "result"].includes(next);
    const warning = Boolean(context.services?.state.status().notice);
    root.dataset.warning = String(warning);
    $("storage-status").hidden =
      !warning || !["cover", "pause", "result"].includes(next);
    if (warning)
      $("storage-status").textContent = context.services.state.status().notice;
    (next === "cover"
      ? $("cover-panel")
      : next === "pause" || next === "timeout"
        ? $("pause-panel")
        : next === "result"
          ? $("result-panel")
          : root
    ).append($("storage-status"));
    // На иллюстративных экранах закрытие относится ко всей карточке, как в дне 2.
    if (next === "cover" || next === "result") {
      $(next === "cover" ? "panel-heading" : "result-heading").append(heading);
      root.append($("close"));
    }
    else {
      $("gift-header").prepend(heading);
      $("gift-header").append($("close"));
    }
    layout();
    render();
    if (next === "running") audio.play("start");
    if (opened && !portrait)
      (next === "running" ? $("field") : root).focus({ preventScroll: true });
  }
  function layout() {
    if (!opened) return;
    const w = innerWidth,
      h = innerHeight,
      was = portrait;
    portrait = false;
    phoneLayout=handheld();
    const effectsButton=root.querySelector(".game-sound");
    if (effectsButton) {
      if(phoneLayout && effectsButton.parentElement!==$("gift-header")) $("gift-header").insertBefore(effectsButton,$("pause-slot"));
      if(!phoneLayout && effectsButton.parentElement!==$("controls")) $("controls").append(effectsButton);
    }
    const turned=lastShape!==null && lastShape!==(h>w);
    lastShape=h>w;
    root.dataset.handheld=String(phoneLayout);
    if(turned && ["running","countdown"].includes(mode)){pause();return;}

    document.documentElement.dataset.profile =
      w <= 1200 || h <= 680 ? "mobile" : "desktop";
    const compact = w <= 1200 || h <= 680 || w / h < 1.6 || w / h > 2.1;
    root.dataset.compactArt = String(compact);
    const photoPanel =
      mode === "cover" ? $("cover-panel") : mode === "result" ? $("result-panel") : null;
    const separateTitle = Boolean(photoPanel && w >= 560 && h<=w && (w <= 1200 || h <= 680));
    heading.classList.toggle("photo-title", separateTitle);
    heading.style.removeProperty("left");
    if (photoPanel) {
      // На коротком телефоне заголовок занимает верхний ряд рядом с закрытием.
      // Так иллюстрация остаётся открытой, а текст не уменьшается ради новой кнопки.
      if (separateTitle) root.prepend(heading);
      else $(mode === "cover" ? "panel-heading" : "result-heading").append(heading);
    }
    photoPanel?.style.removeProperty("width");
    if (mode === "cover") {
      const intro = $("cover").querySelector(".cover-intro"),
        panel = $("cover-panel");
      const applyCopy = (profile) => {
        root.dataset.copyProfile = profile;
        [...intro.children].forEach((node, i) => {
          const text = Day01CoverCopy[profile][i];
          if (node.textContent !== text) node.textContent = text;
        });
      };
      applyCopy(
        document.documentElement.dataset.profile === "mobile"
          ? "compact"
          : "full",
      );
      const a = root.getBoundingClientRect(),
        b = panel.getBoundingClientRect(),
        closeBottom = $("close").getBoundingClientRect().bottom;
      if (b.top < closeBottom || b.bottom > a.bottom + 0.5)
        applyCopy("compact");
    }
    // Оставляем отдельный ряд крестика; при нехватке высоты расширяем текст по шагу 8.
    // Размеры букв, принятые тексты и общая правая ось остаются прежними.
    if (photoPanel) {
      const available = photoPanel.parentElement.clientHeight -
        parseFloat(getComputedStyle(photoPanel.parentElement).paddingTop);
      const maxWidth = photoPanel.parentElement.clientWidth;
      for (let width = photoPanel.getBoundingClientRect().width;
        photoPanel.getBoundingClientRect().height > available + 0.5 && width < maxWidth;
        width = Math.min(maxWidth, width + 8)) {
        photoPanel.style.width = Math.min(maxWidth, width + 8) + "px";
      }
      if (separateTitle) {
        heading.style.left = photoPanel.getBoundingClientRect().left -
          root.getBoundingClientRect().left - root.clientLeft +
          parseFloat(getComputedStyle(photoPanel).paddingLeft) + photoPanel.clientLeft + "px";
      }
    }
    const art =
      mode === "result"
        ? compact
          ? root.dataset.warning === "true"
            ? "finish-at-cabin-warning"
            : "finish-at-cabin-compact"
          : "finish-at-cabin"
        : compact
          ? "cover-scene-phone"
          : "cover-scene";
    const src = AdventLoad.imageURL("assets/images/day-01/" + art + ".webp");
    if (["cover","result"].includes(mode) && $("cover-background").getAttribute("src") !== src)
      $("cover-background").src = src;
    if (portrait && !was) {
      savedFocus = document.activeElement;
      pause();
    }
    if (!portrait && was) {
      const f =
        savedFocus?.isConnected &&
        savedFocus.getClientRects().length &&
        !savedFocus.closest("[inert]")
          ? savedFocus
          : root;
      f.focus({ preventScroll: true });
    }
    if (
      ["running", "countdown", "pause", "finishing", "timeout"].includes(mode)
    ) {
      const game = $("game").getBoundingClientRect(),
        controls = $("controls").getBoundingClientRect();
      height = Math.max(
        1,
        Math.min(game.height - controls.height - 16, game.width * (w<560 || h>w ? 1.15 : 9/16)),
      );
      width = Math.min(game.width, height * 3);
      if (phoneLayout) {
        width = game.width;
        height = Math.max(1, game.height - controls.height - 8);
      }
      Object.assign($("field").style, {
        width: width + "px",
        height: height + "px",
        flex: "0 0 auto",
      });
      const dpr = Math.min(2, devicePixelRatio || 1);
      for (const id of ["ground-flow", "runner-wake"]) {
        const canvas = $(id);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
    }
  }
  // Следы и сугробы имеют неподвижные мировые координаты, как деревья и препятствия.
  function ground(drawing) {
    const d = drawing;
    d.clearRect(0, 0, width, height);
    const far = images.distance,
      farWidth = (phoneLayout ? Math.max(width, height * 1.85) : Math.max(width,height*1.7)) + 24,
      farHeight = (farWidth * far.height) / far.width;
    const drift = -x * 0.7;
    d.drawImage(
      far,
      drift + (width-farWidth)/2,
      height * 0.29 - farHeight * 0.39,
      farWidth,
      farHeight,
    );
    const gradient = d.createLinearGradient(0, height * 0.28, 0, height);
    gradient.addColorStop(0, "rgba(182,195,223,0)");
    gradient.addColorStop(0.16, "rgba(195,205,226,.96)");
    gradient.addColorStop(1, "#d9dfeb");
    d.fillStyle = gradient;
    d.fillRect(0, height * 0.28, width, height * 0.72);
    const playerZ = worldZ();
    // Короткая фактура снега движется под полозьями, без сплошных границ полос.
    for (
      let i = Math.floor(playerZ / 2) - 5;
      i < (playerZ + C.drawDistance) / 2;
      i++
    ) {
      for (let n = 0; n < 7; n++) {
        const wx = ((Math.sin(i * 9.37 + n * 21.1) * 0.5 + 0.5) * 2 - 1) * 7.1;
        const a = projection(wx, i * 2),
          b = projection(wx + 0.035, i * 2 + 0.8);
        if (a.z < 3 || a.y > height + 10) continue;
        d.strokeStyle =
          n % 2 ? "rgba(255,250,242,.30)" : "rgba(103,126,163,.12)";
        d.lineWidth = Math.max(0.5, a.scale * 0.012);
        d.beginPath();
        d.moveTo(a.x, a.y);
        d.lineTo(b.x, b.y);
        d.stroke();
      }
    }
    // Неровные сугробы с обеих сторон ограничивают ровно три равных пути.
    for (
      let i = Math.floor(playerZ / 4) - 3;
      i < (playerZ + C.drawDistance) / 4;
      i++
    )
      for (const side of [-1, 1]) {
        if (
          Math.abs(
            i * 4 - (C.distance(C.routeDuration) + C.finishCabin.ahead),
          ) < 20
        )
          continue;
        const p = projection(side * (C.roadHalf + 1.5), i * 4);
        if (p.z < 3) continue;
        const s = p.scale,
          shade = d.createRadialGradient(
            p.x - s * 0.4,
            p.y - s * 0.2,
            s * 0.1,
            p.x,
            p.y,
            s * 2.4,
          );
        shade.addColorStop(0, "rgba(250,245,236,.85)");
        shade.addColorStop(1, "rgba(166,186,218,0)");
        d.fillStyle = shade;
        d.beginPath();
        d.ellipse(p.x, p.y, s * 2.8, s * 0.8, 0, 0, Math.PI * 2);
        d.fill();
      }
    // Деревья проходят мимо камеры, а дальние остаются медленнее на горизонте.
    const tree = images.fir,
      b = [27, 6, 984, 1511];
    // Заснеженный двор связывает ступени и трассу: все точки лежат на той же земле.
    const cabin = {
      x: C.finishCabin.x,
      z: C.distance(C.routeDuration) + C.finishCabin.ahead,
      h: C.finishCabin.height,
      kind: "cabin",
    };
    const gate = {
      x: 0,
      z: C.distance(C.routeDuration),
      h: (C.gate.width * 778) / 2002,
      kind: "gate",
    };
    const visible = [...trees, cabin, gate]
      .map((t) => ({ t, p: projection(t.x, t.z) }))
      .filter((v) => v.p.z > 3 && v.p.z < C.drawDistance)
      .sort((a, b) => b.p.z - a.p.z);
    for (const { t, p } of visible) {
      const isCabin = t.kind === "cabin",
        isGate = t.kind === "gate",
        bounds = isCabin
          ? [79, 23, 1375, 1065]
          : isGate
            ? [9, 0, 2011, 778]
            : b;
      const h = t.h * p.scale,
        w = (h * (bounds[2] - bounds[0])) / (bounds[3] - bounds[1]);
      if (isCabin) {
        const yard = projection(t.x, t.z - 3.5);
        // Мягкое пятно снега без прямоугольной площадки или видимой границы.
        d.save();
        d.translate(yard.x, yard.y);
        d.scale(1, 0.28);
        const snowGlow = d.createRadialGradient(0, 0, 0, 0, 0, w * 0.75);
        snowGlow.addColorStop(0, "rgba(234,231,239,.22)");
        snowGlow.addColorStop(1, "rgba(234,231,239,0)");
        d.fillStyle = snowGlow;
        d.fillRect(-w * 0.75, -w * 0.75, w * 1.5, w * 1.5);
        d.restore();
        for (const side of [-1, 1]) {
          const a = projection(t.x + side * 0.45, t.z - 0.6),
            b = projection(t.x + side * 0.65, t.z - 9);
          d.strokeStyle = "rgba(103,126,163,.15)";
          d.lineWidth = Math.max(0.7, p.scale * 0.035);
          d.beginPath();
          d.moveTo(a.x, a.y);
          d.lineTo(b.x, b.y);
          d.stroke();
        }
        d.fillStyle = "rgba(48,74,104,.16)";
        d.beginPath();
        d.ellipse(
          p.x,
          p.y,
          w * 0.44,
          Math.max(0.7, h * 0.006),
          0,
          0,
          Math.PI * 2,
        );
        d.fill();
      }
      const sprite=isCabin?images.cabin:isGate?images["finish-gate"]:tree;
      const sx=sprite.naturalWidth/(isCabin?1448:isGate?2022:1024);
      const sy=sprite.naturalHeight/(isCabin?1086:isGate?778:1536);
      d.drawImage(
        sprite, bounds[0]*sx,bounds[1]*sy,
        (bounds[2]-bounds[0])*sx,(bounds[3]-bounds[1])*sy,
        p.x - w / 2,
        p.y -
          h +
          (isCabin
            ? (h * (bounds[3] - C.finishCabin.contactY)) /
              (bounds[3] - bounds[1])
            : 0),
        w,
        h,
      );
    }
  }
  function fit(node, img, type, w) {
    const art = day01ArtBounds[type],
      [l, t, r, b] = art.bbox,
      s = w / (r - l),
      h = (b - t) * s;
    Object.assign(node.style, { width: w + "px", height: h + "px" });
    Object.assign(img.style, {
      position: "absolute",
      width: art.size[0] * s + "px",
      height: art.size[1] * s + "px",
      left: -l * s + "px",
      top: -t * s + "px",
    });
    return h;
  }
  function nodeFor(o) {
    if (nodes.has(o.id)) return nodes.get(o.id);
    const n = document.createElement("div");
    n.className = "track-object " + o.type;
    n.dataset.objectId = o.id;
    const img = document.createElement("img");
    img.src = AdventLoad.imageURL(
      "assets/images/day-01/" +
      (o.type === "ramp" ? "ramp-forward" : o.type) +
      ".webp");
    img.alt = "";
    n.append(img);
    if (o.type === "bells") {
      n.shadow = document.createElement("div");
      n.shadow.className = "bell-shadow";
      $("track-objects").append(n.shadow);
    }
    $("track-objects").append(n);
    nodes.set(o.id, n);
    return n;
  }
  function sprites() {
    const cat = {
      id: "cat",
      type: "cat",
      x: catX(),
      z: C.distance(track.cat.at),
    };
    const visible = new Set();
    for (const o of [...objects, cat]) {
      if (
        (o.type === "bells" && o.done) ||
        (o.type === "cat" &&
          (engine.catTime < track.cat.at - C.catLead ||
            engine.catTime > track.cat.at + C.catExit))
      )
        continue;
      const ground = projection(o.x, o.z);
      if (ground.z < 3 || ground.z > C.drawDistance || ground.y > height * 1.22)
        continue;
      const n = nodeFor(o),
        lift = o.type === "bells" ? (o.height ?? C.pickupHeight) : 0,
        p = projection(o.x, o.z, lift);
      const worldWidth = {
        bells: 1.2,
        stump: 3.4,
        pit: 3.7,
        ramp: 3.2,
        cat: 3.2,
      }[o.type];
      const w = worldWidth * p.scale,
        h = fit(n, n.firstChild, o.type, w);
      const high = o.type === "bells" && o.height > C.pickupHeight + 0.3;
      // Пропущенная высокая связка уходит за оленя, не прорисовываясь сквозь его тело.
      const visibility =
        clamp((C.drawDistance - p.z) / 20, 0, 1) *
        (high
          ? clamp((o.z - worldZ() + C.collectDepth) / C.collectDepth, 0, 1)
          : 1);
      const anchor = o.type === "pit" ? 0.5 : 1;
      Object.assign(n.style, {
        left: p.x - w / 2 + "px",
        top: p.y - h * anchor + "px",
        zIndex: String(Math.round(10000 - p.z * 10)),
        opacity: String(visibility),
        transform:
          o.type === "cat" && track.cat.side < 0 ? "scaleX(-1)" : "none",
      });
      n.dataset.lane = String(o.lane ?? "crossing");
      n.dataset.height = String(o.height ?? 0);
      n.classList.toggle("high", high);
      n.dataset.worldX = String(o.x);
      n.dataset.worldZ = String(o.z);
      if (n.shadow) {
        n.shadow.classList.toggle("high", high);
        // Косой свет выносит тень из-под силуэта: высота читается и перед самым подбором.
        const footprint = projection(o.x - lift * 0.45, o.z);
        const shadowWidth = w * (high ? 1.3 : 0.55),
          shadowHeight = Math.max(1, w * (high ? 0.25 : 0.09));
        Object.assign(n.shadow.style, {
          width: shadowWidth + "px",
          height: shadowHeight + "px",
          left: footprint.x - shadowWidth / 2 + "px",
          top: footprint.y - shadowHeight / 2 + "px",
          zIndex: String(Math.round(9999 - p.z * 10)),
          opacity: String(visibility),
        });
      }
      visible.add(o.id);
    }
    for (const [id, n] of nodes)
      if (!visible.has(id)) {
        n.shadow?.remove();
        n.remove();
        nodes.delete(id);
      }
    const p = projection(x, worldZ()),
      phase = time + (mode === "finishing" ? finishTime : 0) - jumpAt;
    const type = x < -0.9 ? "deer-left" : x > 0.9 ? "deer-right" : "deer";
    const img = $("player-image");
    if (img.dataset.art !== type) {
      img.dataset.art = type;
      img.src = AdventLoad.imageURL("assets/images/day-01/" + type + ".webp");
    }
    const a = day01ArtBounds[type],
      h = phoneLayout ? Math.min(width * .34, height * .37) : height * .37,
      w = (h * (a.bbox[2] - a.bbox[0])) / (a.bbox[3] - a.bbox[1]);
    fit($("player"), img, type, w);
    Object.assign($("player").style, {
      transform: `translate(${p.x - w * a.footX}px,${p.y - h}px)`,
      zIndex: String(Math.round(10000 - p.z * 10)),
    });
    const lift =
      phase >= 0 && phase < C.jump
        ? Math.sin((Math.PI * phase) / C.jump) * C.jumpHeight * p.scale
        : 0;
    const recovering = time < stumbleUntil;
    const recoveryPhase = clamp(1 - (stumbleUntil - time) / C.stumble, 0, 1);
    const dip =
      recovering && engine.impact === "pit" && !reduced.matches
        ? Math.sin(Math.PI * recoveryPhase) * h * 0.1
        : 0;
    img.style.translate = "0 " + (dip - lift) + "px";
    img.style.rotate =
      recovering && !reduced.matches
        ? Math.sin(recoveryPhase * Math.PI * 6) * 6 * (1 - recoveryPhase) +
          "deg"
        : "none";
    img.style.filter =
      time < protectUntil
        ? "drop-shadow(1px 0 1px #294A34) drop-shadow(-1px 0 1px #294A34)"
        : "none";
    $("stumble-powder").hidden = !recovering || reduced.matches;
  }
  function render() {
    audio.update(
      ["running", "countdown", "finishing"].includes(mode),
      time + (mode === "finishing" ? finishTime : 0) - jumpAt >= C.jump,
    );
    const seconds = Math.ceil(C.duration - time - 1e-8);
    root.querySelector(".score .ui-number").textContent = String(score);
    root.querySelector(".time .ui-number").textContent =
      String(Math.floor(Math.max(0, seconds) / 60)).padStart(2, "0") +
      ":" +
      String(Math.max(0, seconds) % 60).padStart(2, "0");
    root.querySelector(".score").ariaLabel = "Везём связок: " + score;
    root.querySelector(".time").ariaLabel =
      "До финиша: " + Math.max(0, seconds);
    $("result-score").textContent = score;
    $("result-best").textContent = best;
    $("countdown-digit").textContent = Math.max(1, Math.ceil(countdown));
    if (mode === "countdown") {
      const n = Math.max(1, Math.ceil(countdown));
      if (n !== lastCountdown) {
        lastCountdown = n;
        audio.play("tick");
      }
    } else lastCountdown = 0;
    $("left").disabled =
      mode !== "running" || time < stumbleUntil || target === -1;
    $("right").disabled =
      mode !== "running" || time < stumbleUntil || target === 1;
    $("jump").disabled =
      mode !== "running" || time - jumpAt < C.jump || time < stumbleUntil;
    if (
      ready &&
      ["running", "pause", "countdown", "finishing", "timeout"].includes(mode)
    ) {
      const canvas = $("ground-flow"),
        d = canvas.getContext("2d");
      d.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      ground(d);
      sprites();
      const wake = $("runner-wake"),
        w = wake.getContext("2d");
      w.setTransform(wake.width / width, 0, 0, wake.height / height, 0, 0);
      w.clearRect(0, 0, width, height);
      if (!reduced.matches && context.snowEnabled !== false)
        for (const f of flakes) {
          const p = projection(f.x, f.z, Math.max(0, f.y));
          if (p.z < C.snow.nearFade) continue;
          const fade =
              (1 - f.age / f.life) * clamp((p.z - C.snow.nearFade) / 3, 0, 1),
            r = Math.max(0.6, f.size * p.scale),
            previous = projection(
              f.x - f.vx * 0.035,
              f.z - f.vz * 0.035,
              Math.max(0, f.y - f.vy * 0.035),
            );
          w.strokeStyle = "rgba(255,251,244," + 0.35 * fade + ")";
          w.lineWidth = r * 0.7;
          w.beginPath();
          w.moveTo(previous.x, previous.y);
          w.lineTo(p.x, p.y);
          w.stroke();
          w.fillStyle = "rgba(255,251,244," + 0.12 * fade + ")";
          w.beginPath();
          w.ellipse(p.x, p.y, r * 2.2, r * 1.5, 0, 0, Math.PI * 2);
          w.fill();
          w.fillStyle = "rgba(255,251,244," + 0.8 * fade + ")";
          w.beginPath();
          w.ellipse(p.x, p.y, r, r * 0.7, f.age * 3, 0, Math.PI * 2);
          w.fill();
        }
      if (!reduced.matches)
        for (const p of shines) {
          const s = projection(p.x, p.z, p.y);
          if (s.z < 3) continue;
          const r = Math.max(1, 2.5 * (1 - p.age / p.life));
          w.strokeStyle = "rgba(255,244,227," + (1 - p.age / p.life) + ")";
          w.lineWidth = 1.5;
          w.beginPath();
          w.moveTo(s.x - r, s.y);
          w.lineTo(s.x + r, s.y);
          w.moveTo(s.x, s.y - r);
          w.lineTo(s.x, s.y + r);
          w.stroke();
        }
    }
  }
  // Не грузим альтернативные обложки другого профиля. Все ресурсы текущего заезда готовы до старта.
  const compactArt = () => innerWidth<=1200 || innerHeight<=680 || innerWidth/innerHeight<1.6 || innerWidth/innerHeight>2.1;
  const artPath = name => "assets/images/day-01/"+name+".webp";
  const coverImage = () => AdventLoad.image(artPath(compactArt()?"cover-scene-phone":"cover-scene"),4);
  // Чтение правил доступно, пока готовится трасса. Отсчёт начнётся только
  // после декодирования всех предметов и явного нажатия на старт.
  let starting=false;
  async function race(priority){
    try { await AdventLoad.pack("day1",priority); }
    catch { /* Если часть пакета недоступна, читаем отдельные WebP и WAV. */ }
    if(AdventState.get().settings.sound)audio.prepare();
    const names=["fir","distance","cabin","finish-gate","deer","deer-left","deer-right","bells","stump","pit","ramp","cat"];
    const finish=compactArt()?(context.services?.state.status().notice?"finish-at-cabin-warning":"finish-at-cabin-compact"):"finish-at-cabin";
    await Promise.all([...names,finish].map(async name=>{
      const file=artPath(name==="fir"?"fir-clean":name==="ramp"?"ramp-forward":name);
      images[name]=await AdventLoad.image(file,priority);
    }));
    if(root)AdventLoad.activate(root);
    if(AdventState.get().settings.sound)await audio.ready();
    ready=true;
  }
  function preload(priority=2){
    if(location.protocol==="file:" && AdventState.get().settings.sound)audio.prepare();
    if(!loadPromise)loadPromise=coverImage().then(()=>race(priority)).catch(error=>{loadPromise=null;throw error});
    return loadPromise;
  }
  async function waitToStart(){
    if(starting)return;
    const token=serial;
    starting=true;
    show("loading");
    try {
      await preload();
      if(opened&&token===serial) {
        AdventLoad.activate(root);
        if(document.hidden) show("cover");
        else begin();
      }
    }catch{
      if(opened&&token===serial) show("error");
    }finally{if(token===serial)starting=false;}
  }
  async function prepare(){
    const token=serial;
    show("loading");
    try{
      const cover=await coverImage();
      if(!opened||token!==serial)return;
      $("cover-background").src=cover.src;
      if(scormPending){
        await preload();
        if(opened&&token===serial){AdventLoad.activate(root);restoreSCORM()}
      }else{
        show("cover");
        preload().catch(()=>{if(opened&&token===serial&&mode==="cover")show("error")});
      }
    }catch{if(opened&&token===serial)show("error");}
  }
  function bind() {
    controller = new AbortController();
    const on = (n, t, f) =>
      n.addEventListener(t, f, { signal: controller.signal });
    if( !$("countdown-layer").querySelector(".gesture-help")){
      const note=document.createElement("p");
      note.className="gesture-help ui-body";
      note.textContent="Свайп в сторону — поворот, вверх — прыжок";
      $("countdown-layer").append(note);
    }
    for (const id of ["start", "restart", "again"]) on($(id), "click", begin);
    on($("continue"), "click", resume);
    // После смены ориентации браузер может не прислать click за завершённым касанием.
    // Учитываем только короткое касание той же кнопки. resume защищён текущим состоянием.
     {
      let pressed;
      const button=$("continue");
      on(button,"pointerdown",e=>{
        if (e.pointerType==="touch" && e.isPrimary) pressed={x:e.clientX,y:e.clientY,id:e.pointerId};
      });
      on(button,"pointercancel",()=>{pressed=null});
      on(button,"pointerup",e=>{
        const first=pressed;
        pressed=null;
        if (first?.id!==e.pointerId || Math.hypot(first.x-e.clientX,first.y-e.clientY)>8) return;
        if (button.contains(document.elementFromPoint(e.clientX,e.clientY))) resume();
      });
    }
    on($("pause"), "click", pause);
    on($("close"), "click", () => context.close());
    on($("retry"), "click", prepare);
    // Быстрый доступ к общему звуку, без обхода сохранённого выключения.
    for (const button of root.querySelectorAll(".sound-control"))
      on(button, "click", (event) => {
        const sound = !context.soundEnabled;
        audio.unlock();
        context.services.state.setting("sound", sound);
        configure({
          ...context.services.state.get().settings,
          motion: context.motion,
        });
        if (event.detail > 0 && mode === "running")
          $("field").focus({ preventScroll: true });
      });
    for (const [id, action] of [
      ["left", () => steer(-1)],
      ["right", () => steer(1)],
      ["jump", jump],
    ]) {
      on($(id), "pointerdown", (e) => {
        if (!e.currentTarget.disabled) {
          e.currentTarget.setPointerCapture(e.pointerId);
          e.currentTarget.dataset.down = "true";
          action();
          schedule();
        }
      });
      on($(id), "click", (e) => {
        if (e.detail === 0) {
          action();
          schedule();
        }
      });
      for (const t of ["pointerup", "pointercancel", "lostpointercapture"])
        on($(id), t, () => delete $(id).dataset.down);
    }
    // Короткий жест выдаёт единственную команду в момент пересечения порога.
     {
      const strokes = new Map(), field = $("field");
      on(field, "pointerdown", e => {
        if (!phoneLayout || mode !== "running" || e.button !== 0) return;
        strokes.set(e.pointerId, [e.clientX, e.clientY]);
        field.setPointerCapture(e.pointerId);
      });
      on(field, "pointermove", e => {
        const start = strokes.get(e.pointerId);
        if (!start || mode !== "running") return;
        const dx=e.clientX-start[0], dy=e.clientY-start[1];
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
        strokes.delete(e.pointerId);
        if (Math.abs(dx)>Math.abs(dy)) steer(Math.sign(dx));
        else if (dy<0) jump();
        schedule();
      });
      for (const name of ["lostpointercapture","pointerup","pointercancel"]) on(field,name,e=>strokes.delete(e.pointerId));
      on(window,"blur",()=>strokes.clear());
      on(window,"resize",()=>strokes.clear());
    }
    on(document, "keydown", (e) => {
      if (portrait) return;
      if (e.key === "Escape" || e.key === "Tab") return;
      if (
        mode !== "running" ||
        !["ArrowLeft", "ArrowRight", " "].includes(e.key) ||
        (e.key === " " && document.activeElement.closest("button"))
      )
        return;
      e.preventDefault();
      if (e.repeat || held.has(e.code)) return;
      held.add(e.code);
      if (e.key === " ") jump();
      else steer(e.key === "ArrowLeft" ? -1 : 1);
      // Ввод обновляет физику немедленно, тяжёлый рисунок — ближайшим RAF.
      schedule();
    });
    on(document, "keyup", (e) => held.delete(e.code));
    on(window, "blur", () => {
      held.clear();
      for (const id of ["left", "right", "jump"]) delete $(id).dataset.down;
      pause();
    });
    on(document, "visibilitychange", () => {
      if (document.hidden) pause();
    });
    observer = new ResizeObserver(() => {
      layout();
      render();
    });
    observer.observe(root.parentElement);
  }
  function configure(prefs) {
    context.soundEnabled = prefs.sound;
    context.snowEnabled = prefs.snow;
    context.motion = prefs.motion;
    context.light = prefs.light;
    root?.classList.toggle("reduced-motion", reduced.matches);
    audio.setEnabled(prefs.sound !== false);
    if (opened) {
      layout();
      render();
    }
    for (const button of root?.querySelectorAll(".sound-control") || []) {
      button.setAttribute("aria-pressed", String(prefs.sound !== false));
      const label = prefs.sound !== false ? "Выключить звук" : "Включить звук";
      button.setAttribute("aria-label", label);
      button.title = label;
    }
  }
  async function open(value = {}) {
    // Рисунки дня начинают загружаться при первом входе, а не при открытии комнаты.
    if (!root) {
      root = document
        .getElementById("day-01-template")
        .content.firstElementChild.cloneNode(true);
      heading = root.querySelector(".heading");
      $("controls").querySelector(".sound-control").classList.add("game-sound");
      dayWindow.append(root);
    }
    context = { ...context, ...value };
    configure(value.preferences || value.services.state.get().settings);
    if (opened) return;
    opened = true;
    serial++;
    root.hidden = false;
    dayWindow.dataset.activity = "day-01";
    dayWindow.setAttribute("aria-labelledby", "d1-game-title");
    if (!C.demo)
      best = context.services.state.getRunRecord(C.rulesVersion)?.best ?? 0;
    bind();
    lastShape=null;
    layout();
    if (ready) AdventLoad.activate(root);
    if (ready && scormPending) restoreSCORM();
    else if (ready) show(mode === "loading" ? "cover" : mode);
    else await prepare();
  }
  function close() {
    if (!opened) return;
    pause();
    audio.pause();
    stop();
    opened = false;
    starting=false;
    serial++;
    controller?.abort();
    observer?.disconnect();
    root.hidden = true;
    delete dayWindow.dataset.activity;
    dayWindow.setAttribute("aria-labelledby", "day-title");
  }
  const engineFields = ['time','driveTime','routeTime','progress','deltaDistance','recoveryTime','catStartedAt','catTime','score','collected','hits','x','target','move','jumpAt','stumbleUntil','protectUntil','completed','catHit','impact'];
  function restoreSCORM() {
    const saved = scormPending; scormPending = null;
    if (!saved || !Number.isInteger(saved.seed)) { show('cover'); return; }
    seed = saved.seed; previousFingerprint = ''; makeWorld();
    for (const key of engineFields) if (Object.hasOwn(saved.engine || {}, key)) engine[key] = structuredClone(saved.engine[key]);
    for (let index = 0; index < track.objects.length; index++) track.objects[index].done = saved.done?.includes(index) || false;
    engine.queued = 0; held.clear(); pull(); finishTime = saved.finishTime || 0;
    show(['running','countdown','finishing','pause'].includes(saved.mode) ? 'pause' : ['result','timeout','cover'].includes(saved.mode) ? saved.mode : 'cover');
  }
  const api = {
    scormSnapshot() {
      if (scormPending) return scormPending;
      if (!track) return null;
      return { seed: track.seed, mode, finishTime, engine: Object.fromEntries(engineFields.filter(key => engine[key] !== undefined).map(key => [key, structuredClone(engine[key])])), done: track.objects.flatMap((object,index)=>object.done?[index]:[]) };
    },
    scormRestore(value) { if (value && Number.isInteger(value.seed) && value.engine && typeof value.engine === 'object') scormPending = value; },
    preload,
    open,
    pause,
    close,
    restart: begin,
    configure,
    get state() {
      return {
        opened,
        mode,
        time,
        routeTime: engine.routeTime,
        recovering: time < stumbleUntil,
        recoveryTime: engine.recoveryTime,
        score,
        best,
        hits,
        collected: engine.collected,
        x,
        lane: target,
        seed: track?.seed,
        fingerprint: track?.fingerprint,
        playerZ: worldZ(),
        portrait,
        framePending: !!frame,
        snowParticles: flakes.length,
        airborne,
        audio: audio.state,
      };
    },
  };
  if (new URLSearchParams(location.search).has("test"))
    api.debug = {
      freeze: stop,
      advanceRoute(to) {
        while (mode === "running" && engine.routeTime < to - 1e-8) {
          const dt =
            time < stumbleUntil
              ? C.step
              : Math.min(C.step, (to - engine.routeTime) / C.speedMultiplier);
          advance(dt);
        }
        last = performance.now();
        render();
      },
      advance(s) {
        advance(s);
        last = performance.now();
        render();
      },
      steer,
      jump,
      projection,
      objects: () => objects,
      track: () => track,
      engine,
      render,
    };
  AdventActivities.register("day-01", api);
  window.ReindeerGame = api;
})();

;
/* js/data/day-02-art.js */
/* Шесть изолированных рисунков на настоящей альфе. Координаты в исходном атласе 1536×1024. */
(() => {
  window.Day02Art = {
    sourceWidth: 1881, sourceHeight: 836,
    atlas: 'assets/images/day-02/optimized/mandarin-atlas-05.webp', atlasWidth:1536, atlasHeight:1024,
    // contact — фактический низ кожуры, ниже остаётся только прозрачная контактная тень.
    variants: [
      {x:79,y:100,w:337,h:340,contact:425},
      {x:606,y:124,w:319,h:315,contact:424},
      {x:1117,y:116,w:317,h:325,contact:425},
      {x:108,y:636,w:307,h:308,contact:923},
      {x:610,y:596,w:349,h:349,contact:925},
      {x:1120,y:629,w:317,h:317,contact:928}
    ],
    // После переноса спорных мест остаётся только корректное перекрытие кружкой.
    occlusions: {
      'mug-left': 'M327 466 Q347 460 369 468 L372 503 Q352 519 331 507 Z',
      'mug-right': 'M1634 516 Q1656 506 1680 517 L1678 552 Q1654 564 1637 552 Z',
      'box-left': 'M787 408 L855 406 L867 413 L866 458 L787 458 Z',
      'box-right': 'M998 419 L1054 417 L1067 421 L1067 459 L999 460 Z',
      'white-gift': 'M1098 433 L1135 420 L1195 436 L1193 500 L1099 482 Z',
      'monitor-left': 'M238 311 L372 300 L385 405 L249 425 Z',
      'basket-right': 'M998 360 Q1033 354 1076 361 L1075 390 L999 391 Z',
      'desk-leg-left': 'M367 516 L412 515 L413 792 L398 805 L368 802 Z',
      'flower-pot': 'M858 276 Q881 272 900 278 L895 313 Q880 319 863 313 Z',
      'lantern': 'M1068 276 L1117 273 L1117 316 Q1094 324 1071 317 Z',
      'pencil-holder': 'M1732 498 Q1758 493 1787 502 L1786 552 Q1764 566 1735 555 Z'
    }
  };
})();

;
/* js/data/day-02-places.js */
/* Фиксированная раскладка: x/y — точка контакта с поверхностью, а не центр картинки. */
(() => {
  const groups=['Левые полки','Окно и задние полки','Левый стол','Правый стол','Пол, кресла и корзина','Подарки, ёлка и правые полки'];
  // x, y, ширина, ракурс атласа, освещённость, опора, передний предмет.
  const rows=[
    [318,173,25,1,.90,'Верхняя плоскость второй полки слева от книг'],
    [443,255,24,2,.86,'Верхняя плоскость полки справа от лошадки'],
    [531,141,24,0,.92,'Верхняя обложка книги в стопке'],
    [683,182,23,2,.90,'Верхняя плоскость полки справа от деревянной ёлочки'],
    [536,274,23,3,.78,'Верхняя плоскость зелёной коробки'],
    [601,255,24,1,.83,'Свободная часть полки между книгами и папками'],
    [685,354,24,2,.88,'Верхняя книга в нижней стопке'],
    [832,511,25,4,.77,'Пол перед левым отделением заднего стеллажа'],
    [625,603,30,5,.78,'Пол справа от левой тумбы'],
    [509,372,28,1,.95,'Бумага в верхнем лотке'],
    [922,315,24,2,.90,'Свободный подоконник между горшком и подсвечником'],
    [1026,317,24,1,.94,'Подоконник справа от подсвечника'],
    [1133,317,22,0,.91,'Подоконник между фонарём и оленем'],
    [1234,319,24,2,.86,'Правый край подоконника'],
    [844,361,24,0,.81,'Верхняя книга под окном'],
    [923,583,28,3,.80,'Поверхность ковра ближе к заднему краю'],
    [1080,569,30,4,.80,'Поверхность ковра перед правой частью стеллажа'],
    [882,435,23,2,.78,'Крышка маленькой плетёной коробки'],
    [1077,466,23,3,.72,'Нижняя полка у правой стойки'],
    [980,491,25,5,.79,'Пол перед задним стеллажом'],
    [205,485,31,0,.96,'Обложка зелёной книги'],
    [254,461,30,2,.98,'Столешница слева от монитора'],
    [1704,36,20,1,.97,'Наклонная крышка средней коробки на верхней правой полке, по красной отметке'],
    [468,374,25,3,.84,'Бумага в левой части верхнего лотка'],
    [584,437,28,2,.87,'Дальний угол левой столешницы'],
    [1772,82,18,2,.89,'Верхняя правая полка между коробкой и домиком'],
    [481,485,30,1,.96,'Столешница справа от блокнота'],
    [1804,199,22,2,.95,'Нижняя правая полка между корзинкой и подставкой снежинки'],
    [1467,507,33,2,.89,'Левый край коврика на правом столе'],
    [1538,588,36,0,.94,'Столешница рядом с открытым блокнотом'],
    [1707,545,33,1,.87,'Столешница справа от кружки'],
    [1784,580,34,2,.88,'Верхняя красная книга у вазы'],
    [1586,416,27,0,.96,'Бумага в правом верхнем лотке'],
    [1628,503,31,3,.82,'Столешница перед монитором'],
    [1745,316,25,1,.89,'Маленькая тумба между чашками и чайником'],
    [1838,328,26,2,.85,'Ткань у правого края тумбы'],
    [322,832,31,3,.77,'Пол перед нижней перекладиной левого кресла'],
    [325,697,35,5,.85,'Сиденье левого кресла справа от пледа'],
    [383,831,32,4,.77,'Пол справа от передней ножки левого кресла'],
    [462,775,35,3,.72,'Пол перед мусорной корзиной'],
    [535,780,33,5,.78,'Пол справа от мусорной корзины'],
    [574,702,33,4,.70,'Пол под столом возле колёсика'],
    [640,534,27,3,.75,'Пол в проходе за левым столом'],
    [646,739,36,1,.88,'Поверхность ковра у левого края'],
    [1277,826,35,5,.76,'Пол под рабочим креслом возле левого колёсика'],
    [1159,768,35,3,.82,'Ковёр перед рабочим креслом'],
    [1450,824,37,4,.65,'Пол под правым столом'],
    [1215,719,31,5,.69,'Пол за рабочим креслом у края ковра'],
    [1092,507,27,4,.77,'Пол слева от светлого подарка'],
    [1165,526,28,3,.78,'Пол между подарками и краем ковра'],
    [1320,410,24,2,.89,'Верхняя грань высокого подарка'],
    [705,606,31,5,.72,'Поверхность ковра ближе к левому краю'],
    [1368,444,24,1,.82,'Верхняя грань зелёного подарка'],
    [974,679,33,3,.75,'Поверхность ковра справа от центра'],
    [792,647,32,4,.80,'Поверхность ковра в центральной части'],
    [1510,483,25,5,.79,'Задняя часть правой столешницы перед маленьким подарком'],
    [1510,416,24,2,.83,'Верхняя грань маленького зелёного подарка'],
    [1570,298,22,0,.94,'Свободный левый край тумбы перед подносом'],
    [1100,690,34,1,.84,'Поверхность ковра справа от центра'],
    [133,515,31,2,.87,'Передняя часть левой столешницы между вазой и книгами']
  ];
  // Трудные места закрывает реальный предмет перед плодом. Точка контакта остаётся на опоре.
  const concealed={
    '08':{px:1750,py:152,width:20,mask:null,support:'Крышка плетёной корзины на правой настенной полке'},
    '11':{px:899,py:314,width:23,mask:'flower-pot',visibleAnchor:[906,304],support:'Подоконник за правым краем цветочного горшка'},
    '12':{px:1066,py:317,width:23,mask:'lantern',visibleAnchor:[1058,306],support:'Подоконник за левым краем фонаря'},
    '16':{px:327,py:493,width:30,mask:'mug-left',visibleAnchor:[316,481],support:'Коврик стола за левым краем кружки'},
    '17':{px:1633,py:548,width:31,mask:'mug-right',visibleAnchor:[1622,535],support:'Коврик правого стола за кружкой'},
    '19':{px:1057,py:520,width:27,mask:null,support:'Пол перед задней полкой, до края ковра'},
    '20':{px:1073,py:459,width:23,mask:'box-right',visibleAnchor:[1080,448],support:'Нижняя полка за правым краем зелёной коробки'},
    '30':{px:1517,py:588,width:34,mask:null,support:'Свободная столешница слева от раскрытого блокнота'},
    '31':{px:1734,py:553,width:30,mask:'pencil-holder',visibleAnchor:[1723,540],support:'Столешница за левым краем стакана с карандашами'},
    '49':{px:1097,py:478,width:26,mask:'white-gift',visibleAnchor:[1087,467],support:'Пол за левым краем светлого подарка'},
    '52':{px:382,py:420,width:27,mask:'monitor-left',visibleAnchor:[391,409],support:'Столешница за правым нижним углом монитора'},
    '54':{px:1059,py:368,width:22,mask:'basket-right',visibleAnchor:[1059,354],support:'Внутри плетёной корзины на бумагах; нижнюю часть закрывает передняя стенка'},
    '59':{px:416,py:802,width:33,mask:'desk-leg-left',visibleAnchor:[428,788],support:'Пол за правым краем передней ножки левого стола'}
  };
  const places=rows.map(([px,py,width,variant,light,support,mask],i)=>({
    id:String(i+1).padStart(2,'0'),group:groups[[22,25,27].includes(i)?5:i<10?0:i<20?1:i<28?2:i<36?3:i<48?4:5],
    px,py,width,variant,light,mask:mask||null,support,label:support,occluder:mask||'нет',
    x:px/1881*100,y:py/836*100,status:'visual-review',source:'office-clean-study-05.png',
    shadow:'attached-atlas-alpha',hitArea:'to-prototype'
  })).map(p=>{Object.assign(p,concealed[p.id]||{});p.x=p.px/1881*100;p.y=p.py/836*100;p.label=p.support;p.occluder=p.mask||'нет';p.difficulty=p.mask?'частично скрыт':p.width<=25?'небольшой в предметной группе':'открытый';p.hitArea=p.visibleAnchor?'видимая часть, удобная зона от 44 CSS px':'центр плода, удобная зона от 44 CSS px';return p;});
  window.Day02PlacePlan={total:60,active:45,places,sample(random=Math.random){
    const ids=places.map(p=>p.id);
    for(let i=ids.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]];}
    return ids.slice(0,45);
  }};
})();

;
/* js/data/office-portrait.js */
"use strict";
// Второй ракурс офиса. Каждый номер относится к той же попытке и отметке при повороте.
// В каждой строке точка опоры, ширина плода, предмет и при необходимости передний край.
window.OfficePortrait = (() => {
  const rows = [
    [133,204,37,"полка с книгами"], [196,314,38,"полка под лошадкой"],
    [226,165,37,"книги в стопке"], [383,228,36,"полка у деревянной ели"],
    [107,347,40,"зелёная коробка"], [306,311,35,"перед папками"],
    [154,411,35,"полка перед ящиком"], [365,338,39,"корзина этажерки"],
    [354,424,36,"крышка плетёной коробки"], [398,534,42,"верхний лоток с бумагой","tray"],
    [522,404,36,"подоконник за кашпо","pot"], [672,408,36,"подоконник у фонаря","lamp"],
    [738,403,33,"у фигурки оленя"], [808,496,38,"полка под оленем"],
    [509,458,35,"верхняя обложка"], [223,710,43,"стол у кружки","mug"],
    [772,1115,47,"коврик за чашкой","cup"], [556,539,37,"плетёная шкатулка"],
    [572,601,39,"пол перед стеллажом"], [727,574,37,"за коробкой под окном","box"],
    [134,686,46,"зелёная книга"], [163,604,42,"стол у экрана","screen"],
    [180,92,33,"полка у красной коробки"], [311,579,40,"левый край лотка"],
    [455,587,40,"дальний угол стола"], [261,111,36,"полка рядом со звездой"],
    [331,669,43,"лист блокнота"], [611,491,36,"полка перед карандашами"],
    [633,1060,48,"коврик у клавиатуры"], [569,1192,51,"стол слева от записной книжки"],
    [872,1149,47,"стол у вазы","vase"], [917,1205,49,"красная обложка"],
    [626,963,43,"дальний край правого стола"], [804,989,47,"стол перед экраном"],
    [763,1262,49,"правый лист записной книжки"], [943,1300,52,"правый край стола"],
    [66,1158,53,"пол у пледа"], [252,967,48,"сиденье кресла"],
    [238,1162,49,"пол у ножки кресла"], [357,975,51,"пол перед корзиной"],
    [407,854,45,"пол между корзиной и ковром"], [217,859,39,"подлокотник кресла"],
    [518,648,41,"проход за столом"], [497,886,47,"ковёр слева"],
    [295,1484,58,"пол у колеса"], [458,999,49,"ближний край ковра"],
    [459,1580,57,"пол у основания кресла"], [464,1097,47,"пол позади кресла"],
    [665,646,40,"пол за светлым подарком","gift"], [731,700,41,"пол перед подарками"],
    [795,554,37,"верх большого подарка"], [538,774,42,"дальний край ковра"],
    [862,588,36,"верх зелёного подарка"], [644,894,44,"ковёр в центре"],
    [739,802,44,"правая сторона ковра"], [924,618,39,"верх золотого подарка"],
    [884,762,40,"пол за монитором","rightMonitor"], [698,461,35,"край корзинки под окном","basket"],
    [181,1350,56,"пол у спинки кресла"], [40,713,44,"край стола у кувшина"]
  ];
  const masks={

    tray:"M362 534 L441 525 L440 546 L362 556Z",
    pot:"M524 360 L561 360 L556 404 Q540 410 529 404Z",
    lamp:"M680 371 L721 371 L724 409 L678 409Z",
    mug:"M225 672 Q247 658 268 671 L267 715 Q243 728 225 715Z",
    cup:"M781 1098 L830 1098 L831 1149 L780 1154Z",
    box:"M655 522 H718 V580 H655Z",
    screen:"M157 484 L273 461 L285 559 L167 593Z",
    vase:"M876 1090 L913 1082 L950 1105 L949 1166 L889 1166Z",
    gift:"M672 601 L730 610 V680 H672Z",
    rightMonitor:"M835 744 L952 804 L951 905 L814 866Z",
    basket:"M650 454 L721 458 L722 501 H650Z"
  };
  const places=rows.map(([px,py,width,support,mask],i)=>{
    const {id,variant,light}=Day02PlacePlan.places[i];
    return {id,variant,light,px,py,width,mask,support};
  });
  return {sourceWidth:971,sourceHeight:1619,places,masks,src:"assets/scene/office-portrait.webp"};
})();

;
/* js/data/day-02-glass.js */
/* Консервативные минимумы RGB исходных фонов; не запрос сети и не чтение canvas. */
window.Day02GlassGrid={"columns":64,"rows":36,"width":1672,"height":941,"images":{"cover":[42,0,0,56,0,0,40,0,0,69,0,0,68,0,0,6,0,0,9,1,0,9,0,0,7,0,0,14,3,0,39,19,0,39,12,0,41,26,0,24,10,0,36,16,5,29,10,3,31,2,0,39,12,8,44,20,7,38,14,0,11,0,0,14,2,0,26,12,0,31,0,0,37,0,0,19,9,0,1,0,0,14,3,0,10,0,0,13,0,0,13,5,0,0,0,0,0,0,0,11,2,0,28,9,0,28,9,0,82,37,4,78,35,1,25,0,0,19,0,0,31,0,0,38,5,0,45,25,0,45,25,5,85,46,9,64,26,0,53,20,0,53,20,0,131,79,37,123,73,33,51,26,0,63,26,0,48,20,0,58,18,0,78,29,0,69,29,0,71,35,2,94,48,15,80,3,0,64,0,0,80,50,20,75,46,15,60,35,9,51,23,1,22,3,0,46,9,0,18,0,0,59,0,0,60,5,0,4,0,0,9,3,0,8,4,0,0,0,0,3,0,0,29,7,0,39,12,0,88,51,14,35,5,0,70,45,42,35,20,0,14,0,0,62,28,15,58,27,6,52,9,0,11,0,0,17,0,0,15,0,0,33,14,0,28,15,0,19,6,0,3,0,0,12,0,0,4,0,0,9,0,0,22,2,0,2,0,0,1,0,0,5,0,0,23,12,0,84,50,19,64,18,0,62,22,0,18,0,0,12,0,0,35,0,0,35,0,0,46,12,0,46,25,3,86,50,17,53,32,0,52,32,0,56,32,9,54,28,8,53,28,8,53,29,8,68,42,10,80,42,15,80,50,14,38,21,0,40,25,0,44,26,0,32,20,0,32,11,0,49,0,0,75,45,0,50,13,0,58,13,0,82,47,18,20,7,0,31,11,0,18,3,0,33,10,0,31,13,0,2,0,0,19,0,0,26,0,0,22,11,0,11,0,0,0,0,0,50,14,0,112,51,15,216,173,184,108,92,129,64,56,88,65,59,90,65,30,16,60,26,5,70,8,0,54,5,0,39,0,0,43,0,0,23,8,0,28,8,0,6,0,0,0,0,0,24,2,0,14,0,0,24,0,0,39,14,0,8,0,0,0,0,0,0,0,0,31,11,0,84,39,2,74,24,0,76,27,0,23,0,0,10,0,0,30,0,0,34,2,0,37,12,0,37,15,0,100,60,27,51,28,6,42,19,0,39,14,0,46,14,0,52,22,0,53,29,8,68,42,19,89,55,27,47,30,0,23,15,0,23,13,0,27,15,0,35,11,0,20,0,0,32,0,0,34,0,0,33,1,0,55,13,0,97,60,29,28,1,0,31,12,0,24,4,0,33,10,0,0,0,0,0,0,0,10,0,0,13,2,0,36,27,0,15,5,0,22,1,0,36,6,0,117,50,12,145,115,131,89,72,105,50,52,73,43,48,73,71,34,16,67,31,7,72,15,0,29,2,0,54,1,0,36,1,0,39,0,0,16,0,0,0,0,0,4,0,0,2,0,0,2,0,0,0,0,0,33,14,0,20,6,0,18,0,0,49,18,0,51,19,0,46,16,0,50,17,0,52,17,0,51,15,0,50,20,0,20,3,0,20,6,0,23,7,0,55,23,0,103,63,29,102,61,29,108,69,42,95,60,33,93,59,29,93,59,32,78,40,7,75,38,7,84,46,7,58,26,0,36,20,0,15,13,0,15,6,0,28,20,0,43,4,0,43,11,0,43,6,0,28,0,0,65,32,0,104,68,39,46,0,0,67,3,0,49,0,0,68,9,0,15,4,0,10,0,0,1,0,0,9,1,0,42,47,33,42,45,46,51,14,0,47,22,0,103,47,8,145,100,122,73,72,98,35,49,71,39,49,73,60,25,11,59,26,7,39,23,0,29,18,0,38,21,0,28,14,0,21,4,0,16,4,0,0,0,0,0,0,0,19,0,0,16,0,0,37,0,0,45,28,0,43,28,0,39,20,0,66,35,0,67,37,12,45,14,0,53,19,0,63,29,0,61,29,4,55,25,1,24,7,0,18,6,0,43,15,0,79,52,26,109,68,34,107,68,34,108,69,43,95,60,33,95,60,30,95,60,32,73,36,4,76,29,0,61,37,3,95,48,0,70,26,0,88,59,26,108,64,27,93,61,18,92,33,0,93,22,0,77,15,0,18,1,0,33,4,0,44,5,0,56,0,0,54,0,0,40,0,0,90,0,0,8,3,0,5,0,0,10,5,0,9,0,0,25,10,0,25,1,0,68,64,41,52,29,2,88,34,0,118,103,110,78,75,84,46,55,85,53,60,62,59,25,11,58,26,4,64,37,4,66,5,0,35,8,0,24,0,0,18,0,0,18,7,0,3,0,0,3,0,0,23,7,0,36,15,0,45,29,0,52,38,0,57,32,0,39,24,0,53,27,6,65,39,7,60,29,0,53,20,0,57,21,0,64,29,0,64,26,0,33,0,0,28,0,0,33,0,0,100,70,43,111,66,33,19,6,0,26,8,0,31,12,0,23,7,0,5,0,0,80,38,3,74,35,0,61,29,0,143,78,9,70,28,0,78,44,10,126,80,37,79,46,16,75,41,8,75,41,9,55,16,0,25,7,0,47,21,0,51,21,0,73,0,0,63,1,0,45,0,0,71,0,0,32,10,0,4,0,0,18,8,0,34,19,0,14,0,0,15,0,0,37,26,0,45,16,0,38,9,0,64,37,15,66,35,12,73,46,12,86,41,9,62,31,9,43,18,4,84,8,0,78,8,0,107,14,0,67,0,0,67,0,0,19,7,0,9,0,0,14,0,0,23,6,0,51,19,0,52,35,0,63,23,0,62,21,0,128,77,33,41,19,0,52,21,0,60,29,0,56,18,0,48,16,0,55,24,0,58,7,0,45,0,0,39,0,0,63,0,0,82,54,21,101,58,27,19,2,0,26,5,0,27,4,0,18,5,0,2,0,0,99,57,19,65,24,0,62,32,0,125,79,17,51,9,0,122,77,38,129,80,43,105,74,39,54,24,0,60,28,3,36,7,0,24,2,0,48,20,0,117,82,55,38,0,0,35,16,0,35,0,0,47,1,0,23,8,0,9,0,0,17,9,0,42,27,0,3,0,0,27,1,0,26,6,0,42,22,2,47,24,15,64,37,22,56,31,12,53,31,9,51,33,9,50,28,2,60,19,0,68,8,0,69,8,0,109,17,0,67,0,0,79,0,0,18,10,0,5,0,0,14,0,0,18,5,0,40,20,0,53,27,0,60,28,0,67,37,0,50,5,0,49,22,0,35,8,0,45,16,0,29,9,0,59,5,0,94,33,0,49,16,0,20,3,0,20,11,0,28,11,0,76,42,9,92,54,19,64,38,15,58,33,7,58,32,11,57,26,4,58,31,4,69,42,15,70,42,15,91,59,29,102,67,33,110,72,36,110,70,36,108,70,34,60,23,0,58,31,2,62,34,6,29,15,0,35,22,0,42,23,0,31,14,0,29,13,0,18,0,0,29,6,0,48,23,0,19,10,0,18,6,0,15,5,0,16,0,0,4,0,0,2,0,0,27,10,0,43,20,3,73,41,3,86,93,121,54,64,96,52,60,88,48,43,55,52,28,20,62,31,2,75,23,0,32,15,0,21,11,0,43,9,0,51,10,0,20,8,0,0,0,0,3,0,0,6,0,0,35,20,0,53,0,0,50,0,0,116,40,4,47,0,0,24,0,0,19,0,0,36,7,0,15,0,0,36,4,0,48,14,0,14,0,0,13,0,0,17,2,0,25,7,0,65,26,0,113,71,35,96,62,32,76,46,20,114,78,47,108,70,40,105,70,40,126,87,52,78,46,10,74,43,10,115,76,39,123,86,51,32,0,0,70,25,0,60,23,0,75,44,6,90,62,24,27,15,0,32,16,0,35,22,0,31,20,0,68,0,0,60,0,0,71,2,0,129,12,0,15,11,0,14,10,0,11,2,0,20,0,0,22,0,0,35,11,0,87,40,8,78,41,6,54,32,6,51,35,22,49,41,57,58,38,30,50,33,52,53,37,22,71,28,0,61,22,0,48,17,0,54,4,0,34,1,0,43,3,0,36,10,0,23,1,0,20,3,0,43,17,0,36,2,0,49,0,0,27,0,0,35,0,0,40,0,0,62,0,0,46,0,0,71,12,0,65,0,0,73,32,0,71,28,0,19,1,0,30,10,0,13,0,0,18,2,0,38,26,0,126,83,48,124,82,48,118,81,48,142,106,75,122,81,51,107,70,40,132,90,59,75,41,9,118,68,27,95,61,24,110,60,21,128,78,36,124,73,33,66,31,3,74,38,6,137,100,63,50,37,0,31,24,0,26,19,0,20,14,0,40,14,0,41,18,0,73,52,10,82,47,10,15,11,0,14,10,0,40,16,0,43,18,0,59,18,0,75,34,2,108,55,14,81,35,7,63,29,7,65,32,3,60,37,32,63,40,24,51,22,37,60,31,22,81,26,0,61,22,0,47,26,0,45,24,0,47,2,0,49,2,0,52,12,0,31,12,0,37,12,0,52,21,0,54,13,0,23,0,0,36,0,0,30,0,0,34,0,0,37,3,0,40,0,0,45,0,0,60,2,0,69,31,0,63,37,0,31,18,0,43,16,0,41,13,0,42,15,0,68,45,1,135,92,55,133,92,55,140,101,69,153,117,85,136,98,64,128,92,58,151,108,69,76,41,12,99,58,17,89,58,8,95,59,22,105,54,17,118,78,25,63,33,0,76,41,6,127,88,51,96,65,35,63,44,0,99,66,13,70,36,0,78,11,0,28,0,0,27,4,0,51,19,0,37,21,0,20,8,0,39,20,0,54,24,1,71,31,0,76,35,0,106,50,0,99,48,0,87,32,0,69,33,0,53,16,0,91,56,59,74,44,30,44,29,25,65,25,0,74,30,0,106,27,4,109,27,4,58,3,0,49,9,0,23,11,0,23,15,0,25,5,0,35,2,0,39,0,0,30,0,0,37,0,0,31,0,0,31,0,0,41,0,0,22,0,0,43,0,0,65,0,0,42,28,0,57,45,0,54,39,0,57,24,0,44,12,0,101,64,36,139,101,66,136,93,53,50,21,0,52,20,0,59,29,0,58,30,0,39,20,0,58,28,0,63,35,8,19,5,0,51,16,0,138,81,33,153,92,43,156,94,43,65,28,0,78,53,16,83,48,12,75,41,11,48,15,0,48,15,0,101,64,27,66,6,0,19,0,0,19,0,0,44,0,0,43,22,0,23,9,0,32,13,0,57,22,0,71,27,0,90,39,0,193,141,61,143,75,12,95,77,12,71,64,16,70,59,13,68,55,78,45,30,50,51,30,33,64,37,4,73,28,3,45,12,0,45,12,0,46,13,0,39,16,0,20,14,0,13,6,0,18,10,0,34,15,0,53,1,0,19,0,0,19,0,0,10,0,0,21,0,0,19,0,0,46,0,0,67,0,0,30,0,0,25,15,0,32,9,0,17,4,0,24,10,0,46,14,0,47,31,0,47,31,0,109,70,28,83,44,6,82,51,20,82,53,24,82,54,26,81,53,23,99,63,30,60,29,0,25,5,0,61,24,0,122,80,40,125,84,44,122,81,42,51,7,0,65,34,0,89,53,17,75,52,17,43,15,0,48,15,0,94,64,27,34,9,0,7,0,0,7,0,0,88,12,0,60,0,0,33,0,0,47,0,0,74,21,0,82,0,0,68,59,3,81,67,19,92,34,0,66,60,12,53,56,90,42,51,86,42,48,82,36,40,59,48,38,42,72,40,12,70,25,2,45,12,0,45,12,0,46,13,0,48,20,0,27,11,0,22,0,0,14,0,0,36,1,0,31,2,0,54,16,0,36,8,0,4,0,0,6,0,0,62,30,0,129,99,65,33,19,0,20,10,0,16,9,0,16,4,0,14,3,0,21,10,0,28,13,0,41,22,0,47,31,0,109,70,28,67,37,11,66,36,10,77,50,18,79,51,21,78,50,18,86,55,22,63,28,0,54,39,0,49,30,0,68,43,0,106,60,17,95,48,8,114,66,22,116,75,42,72,45,10,72,45,7,79,49,7,76,44,14,102,69,32,48,13,0,17,0,0,19,0,0,55,13,0,39,0,0,18,0,0,49,0,0,43,0,0,40,0,0,61,0,0,57,32,0,55,15,0,26,11,0,21,11,0,65,78,115,42,52,84,42,21,0,51,0,0,75,45,17,70,27,6,117,39,14,54,17,0,42,12,0,23,2,0,18,2,0,78,24,0,97,14,0,55,21,0,35,3,0,51,19,0,71,41,11,91,59,31,100,64,28,96,63,28,62,35,3,39,21,0,46,23,0,23,2,0,25,5,0,5,0,0,8,0,0,33,14,0,36,15,0,50,32,0,148,104,65,76,45,12,133,80,18,123,68,13,144,98,47,118,75,32,59,39,0,34,24,0,21,5,0,49,30,0,68,43,0,25,0,0,25,0,0,131,90,46,126,84,47,74,42,5,74,42,5,94,55,18,103,67,34,101,70,35,67,6,0,19,1,0,19,1,0,20,0,0,14,0,0,11,0,0,25,0,0,36,0,0,40,0,0,25,0,0,24,6,0,20,6,0,42,11,0,31,25,6,65,31,10,37,11,0,59,2,0,63,5,0,67,17,9,81,33,15,117,26,3,79,11,0,62,0,0,23,0,0,15,2,0,101,26,0,101,25,0,54,22,0,27,11,0,36,12,0,55,33,11,124,79,40,106,62,27,67,41,8,79,49,21,136,90,49,101,57,22,72,39,4,100,46,5,135,88,45,86,51,10,56,39,0,38,18,0,61,40,1,134,100,56,62,33,2,156,104,57,151,98,46,171,119,71,108,69,26,58,30,0,65,39,0,14,4,0,59,31,0,98,72,21,141,90,37,138,89,36,132,89,33,109,74,26,74,42,7,74,42,7,93,55,18,108,73,37,110,77,39,47,9,0,40,14,0,44,0,0,45,0,0,21,0,0,13,0,0,29,0,0,32,0,0,22,0,0,8,0,0,8,0,0,24,4,0,90,41,0,118,114,46,103,9,0,37,11,0,73,11,0,55,12,0,56,29,23,80,35,14,100,48,18,110,57,18,105,55,18,29,12,0,24,11,0,89,20,1,70,19,0,45,17,0,16,0,0,25,0,0,33,5,0,35,7,0,54,10,0,54,12,0,52,10,0,81,40,4,80,39,7,72,39,1,88,37,1,66,29,2,87,49,13,84,55,14,63,43,0,118,80,46,168,120,69,78,42,6,137,83,27,137,80,24,161,111,55,104,49,3,77,39,0,88,36,0,148,70,9,112,64,9,113,73,32,124,75,23,111,68,21,119,76,21,106,60,13,72,35,0,67,35,0,73,40,3,73,38,0,85,48,8,23,15,0,33,14,0,50,0,0,24,0,0,8,0,0,19,0,0,8,0,0,17,0,0,16,1,0,23,1,0,14,0,0,45,23,0,122,60,0,152,66,12,82,3,0,52,9,0,68,7,0,61,16,0,37,13,9,70,34,14,3,0,0,28,0,0,69,19,0,39,18,2,34,16,0,63,7,0,19,0,0,16,0,0,16,0,0,26,3,0,50,13,0,63,15,0,41,1,0,24,0,0,51,10,0,81,40,0,80,40,7,96,49,11,57,20,0,32,8,0,60,19,0,71,41,6,78,48,16,124,80,42,127,82,45,60,23,0,134,92,51,137,92,51,152,107,66,80,44,7,79,42,7,92,45,0,150,104,62,96,52,8,144,92,42,142,87,37,105,60,16,114,69,30,96,59,21,63,27,0,57,24,0,78,46,9,129,85,46,123,86,53,64,3,0,42,3,0,45,17,0,49,13,0,43,0,0,9,0,0,3,0,0,8,0,0,16,0,0,23,0,0,36,17,0,53,11,0,68,16,0,55,14,0,80,18,0,70,32,0,67,8,0,59,3,0,77,30,9,78,37,22,3,0,0,28,0,0,65,19,0,31,4,0,31,8,0,32,1,0,32,0,0,43,3,0,35,4,0,31,0,0,44,12,0,63,17,0,46,7,0,45,6,0,51,6,0,70,17,0,98,38,0,131,79,33,75,27,0,22,0,0,34,3,0,79,39,8,63,29,2,107,61,21,121,79,41,129,86,49,127,87,51,132,90,51,137,94,55,140,96,58,127,83,48,125,81,41,140,95,58,143,97,61,146,102,62,140,99,64,138,97,62,137,95,59,139,97,64,99,57,19,116,77,40,71,53,11,97,62,24,137,75,44,71,8,0,31,6,0,41,13,0,66,31,18,66,30,15,66,37,6,56,16,0,131,67,20,92,61,8,16,7,0,48,15,0,50,11,0,61,14,0,59,19,0,59,13,0,60,13,0,62,12,0,59,3,0,65,24,0,58,25,0,43,3,0,38,0,0,38,7,0,53,15,0,39,2,0,31,7,0,31,6,0,64,22,0,46,8,0,55,12,0,27,8,0,48,12,0,22,4,0,27,6,0,69,6,0,68,6,0,68,15,0,127,60,12,52,19,0,28,2,0,78,22,0,73,37,8,100,55,16,110,63,13,110,63,13,121,78,38,135,92,52,138,92,53,139,95,54,150,102,60,88,47,6,108,62,17,96,48,12,160,114,71,159,113,73,158,111,70,146,107,67,103,22,0,95,15,0,113,72,25,90,70,19,70,46,6,84,49,19,115,73,36,35,12,0,25,0,0,36,13,0,63,27,0,37,3,0,63,20,0,21,0,0,88,45,0,65,13,0,61,19,0,57,12,0,46,10,0,46,3,0,40,13,0,54,16,0,66,22,0,68,22,0,74,29,0,86,38,11,58,25,0,17,0,0,14,0,0,26,0,0,14,0,0,40,6,0,33,1,0,22,1,0,39,11,0,24,3,0,55,12,0,27,7,0,56,26,0,29,4,0,29,6,0,73,6,0,80,6,0,68,24,0,80,15,0,26,6,0,26,6,0,52,13,0,65,34,5,97,52,22,102,54,14,102,54,14,174,135,98,200,158,121,202,160,122,204,164,128,180,138,96,88,46,6,100,57,9,90,44,5,188,148,108,208,169,134,205,166,130,177,70,45,85,31,9,67,1,0,107,64,24,70,49,11,59,40,3,81,49,20,104,64,28,9,2,0,13,0,0,28,6,0,41,32,0,21,3,0,33,9,0,64,19,0,143,60,0,40,13,0,60,15,0,57,12,0,50,18,0,48,3,0,50,11,0,59,23,3,62,25,2,15,0,0,15,0,0,39,25,5,9,6,0,20,0,0,26,0,0,26,0,0,26,0,0,49,6,0,41,9,0,31,5,0,66,36,4,64,27,0,73,36,8,46,13,0,55,17,0,67,34,0,89,6,0,60,12,0,73,19,0,55,43,9,89,34,11,28,10,0,21,0,0,28,6,0,87,49,14,115,66,30,181,141,104,181,143,104,182,143,104,202,162,123,205,165,128,205,166,129,188,148,107,179,139,102,167,126,88,176,134,92,192,154,115,211,172,134,210,170,130,153,71,48,90,21,0,84,11,0,97,59,19,92,62,20,58,35,0,132,74,33,82,52,24,8,2,0,4,0,0,27,0,0,1,0,0,5,0,0,24,6,0,26,19,0,13,8,0,31,8,0,103,30,0,86,17,0,69,18,0,65,25,0,50,8,0,58,26,0,44,13,0,38,12,0,28,11,0,22,12,0,11,8,0,0,0,0,5,0,0,13,12,0,54,21,0,60,23,4,41,9,0,28,7,0,63,29,0,69,15,0,73,36,1,53,18,0,63,18,0,77,12,0,75,0,0,89,10,0,73,24,2,55,40,4,47,9,0,30,6,0,29,6,0,35,10,0,88,48,12,124,76,36,181,137,95,186,145,106,183,139,99,202,160,123,204,164,126,207,167,131,180,139,97,181,143,107,170,128,90,179,137,97,195,157,119,210,168,131,130,25,12,78,22,0,93,25,0,93,21,0,86,47,14,79,43,6,75,44,6,84,49,16,82,49,16,0,0,0,0,0,0,13,3,0,9,1,0,5,0,0,31,23,0,27,19,0,27,0,0,24,3,0,44,0,0,155,31,0,145,42,0,58,11,0,58,8,0,71,32,0,60,24,0,39,22,0,21,8,0,8,0,0,1,0,0,4,0,0,3,5,0,3,5,0,62,25,0,50,21,0,61,21,0,64,21,0,56,25,0,69,15,0,80,32,0,75,23,0,88,48,9,77,13,0,91,11,0,72,11,0,63,38,1,57,39,0,54,13,0,26,6,0,34,6,0,34,0,0,86,15,0,128,82,43,181,140,97,186,144,106,178,134,97,201,162,122,202,161,124,196,159,120,176,132,94,170,133,97,158,118,81,181,142,99,205,166,132,207,168,129,99,30,12,78,22,0,103,27,5,134,65,29,78,42,11,61,26,0,87,40,0,82,40,8,95,65,28,0,0,0,6,0,0,28,5,0,137,39,0,52,32,0,41,6,0,50,2,0,71,14,0,71,22,0,97,30,0,62,0,0,103,8,0,201,68,0,198,68,0,101,35,0,79,29,0,39,22,0,16,8,0,25,17,0,18,9,0,11,5,0,16,4,0,28,20,0,53,7,0,17,0,0,25,0,0,27,0,0,30,0,0,78,0,0,78,35,3,79,27,0,74,38,4,61,23,0,49,22,0,69,28,1,67,8,0,62,20,0,59,26,0,16,7,0,34,1,0,34,0,0,76,13,0,78,38,6,174,130,88,179,139,99,178,135,96,198,159,120,195,155,119,169,112,69,160,108,58,154,104,67,153,105,69,155,109,66,121,69,22,59,21,0,78,21,0,89,17,0,104,49,10,93,49,14,63,38,2,76,46,6,88,49,7,76,42,5,106,56,16,10,0,0,7,0,0,2,0,0,67,19,0,57,11,0,42,0,0,23,0,0,128,29,0,166,46,0,156,61,0,18,0,0,18,0,0,112,58,0,113,63,0,47,24,0,50,19,0,65,16,0,19,8,0,22,8,0,14,7,0,15,5,0,28,5,0,60,3,0,51,0,0,48,0,0,13,0,0,33,0,0,19,0,0,23,0,0,77,3,0,76,0,0,141,28,14,62,31,0,63,35,0,83,48,15,127,28,12,116,20,5,73,26,0,16,8,0,46,11,0,46,4,0,68,19,2,68,32,3,173,130,88,177,134,95,177,133,95,191,151,114,184,142,104,171,125,81,164,115,65,150,97,55,142,91,46,153,107,62,102,47,8,59,21,0,78,20,0,93,20,0,113,49,18,94,72,25,59,36,0,77,46,6,73,41,7,79,44,6,63,30,0,8,0,0,3,0,0,18,0,0,28,11,0,60,31,0,44,26,0,37,17,0,38,17,0,51,30,0,44,22,0,41,28,0,61,29,0,45,26,0,34,15,0,36,13,0,61,30,0,58,5,0,45,7,0,50,9,0,58,16,0,45,9,0,43,8,0,89,12,0,107,8,0,82,2,0,64,0,0,89,0,0,110,15,0,115,12,0,69,0,0,74,0,0,111,15,0,122,14,0,87,5,0,50,8,0,52,0,0,37,9,0,59,17,0,39,12,0,58,11,0,64,9,0,94,12,0,95,18,0,164,122,84,164,122,84,178,134,93,185,143,105,177,134,97,172,130,90,144,91,49,128,82,40,124,80,35,145,93,51,88,38,0,62,28,0,61,13,0,73,8,0,109,62,13,94,54,9,61,38,0,125,60,25,41,20,0,39,17,0,52,26,0,12,5,0,27,10,0,33,4,0,29,4,0,31,10,0,24,3,0,31,14,0,40,21,0,22,3,0,41,21,0,54,26,0,44,24,0,31,17,0,40,20,0,23,0,0,17,0,0,7,0,0,15,0,0,41,33,7,42,32,11,64,49,20,87,72,32,87,67,28,86,34,0,20,7,0,8,0,0,22,9,0,26,6,0,115,13,0,24,0,0,27,0,0,25,0,0,101,51,30,101,46,19,92,36,5,48,14,0,30,2,0,50,15,0,56,20,0,17,2,0,73,15,0,94,15,0,75,18,0,117,70,22,117,70,22,177,133,94,180,138,100,165,123,85,161,114,65,137,91,49,128,82,40,146,93,50,146,101,60,88,44,2,47,19,0,37,5,0,55,24,0,50,18,0,46,22,0,51,20,0,39,18,0,40,19,0,42,20,0,46,19,0,37,17,0,29,10,0,35,11,0,40,16,0,43,14,0,25,7,0,15,7,0,13,7,0,28,3,0,28,7,0,96,33,0,68,21,0,68,25,0,57,19,0,28,0,0,66,2,0,24,14,0,9,5,0,19,7,0,19,5,0,20,8,0,24,5,0,3,0,0,3,0,0,18,5,0,8,3,0,23,17,0,22,0,0,46,7,0,23,2,0,42,5,0,90,33,2,85,45,8,58,22,0,50,13,0,90,36,7,44,10,0,44,10,0,47,17,0,37,6,0,48,16,0,69,20,0,69,26,0,104,59,13,104,59,13,140,96,56,138,96,58,124,82,46,128,85,51,143,89,43,116,66,21,123,74,31,133,83,39,144,95,57,40,15,0,55,25,0,59,27,0,62,27,2,36,8,0,52,25,0,48,21,0,51,24,0,53,25,1,61,27,1,41,17,0,43,18,0,30,13,0,43,19,0,13,1,0,8,3,0,15,7,0,17,7,0,47,20,0,36,8,0,96,39,0,164,45,0,163,47,0,172,62,0,69,0,0,35,0,0,61,8,0,64,4,0,85,19,0,40,0,0,24,0,0,20,4,0,3,0,0,3,0,0,15,0,0,27,7,0,25,12,0,25,11,0,86,31,0,34,0,0,44,10,0,91,45,16,26,13,1,9,0,0,51,20,0,33,12,0,31,10,0,32,10,0,45,11,0,32,6,0,62,19,0,96,43,13,65,28,0,98,52,14,117,77,40,150,108,70,156,112,77,157,117,82,136,80,38,133,77,31,127,75,27,127,75,27,131,81,36,124,72,39,52,15,0,60,31,0,71,30,0,49,22,0,45,22,0,51,24,0,60,30,2,35,19,0,29,12,0,59,31,4,88,43,0,88,46,0,91,48,0,91,48,0,13,4,0,2,0,0,6,0,0,3,0,0,20,0,0,11,0,0,24,3,0,169,49,0,172,63,0,176,58,0,104,33,0,23,3,0,14,0,0,19,0,0,6,0,0,28,0,0,77,14,0,46,1,0,29,0,0,39,4,0,15,0,0,33,0,0,37,3,0,38,1,0,45,8,0,39,5,0,55,22,6,29,12,0,22,10,0,21,3,0,24,9,0,13,2,0,13,4,0,27,11,0,41,11,0,34,10,0,34,8,0,54,24,0,65,28,0,109,68,29,142,100,62,148,102,63,133,92,56,132,92,59,160,112,64,140,87,39,116,64,18,126,75,27,121,69,28,122,75,39,72,30,0,65,26,0,55,26,0,61,31,2,59,27,0,51,21,0,46,21,0,59,28,3,47,25,0,44,22,0,100,46,0,110,59,0,120,58,0,110,46,0,12,2,0,1,0,0,1,0,0,7,0,0,15,0,0,20,2,0,34,8,0,67,26,0,130,22,0,88,12,0,88,19,0,77,31,1,96,17,0,82,33,0,23,0,0,21,0,0,10,0,0,11,0,0,2,0,0,19,0,0,20,0,0,40,0,0,87,28,0,48,6,0,45,8,0,34,7,0,18,3,0,28,1,0,35,1,0,19,1,0,60,18,0,83,64,31,88,66,28,35,6,0,27,6,0,23,7,0,51,21,0,55,22,0,55,22,0,110,62,24,173,130,98,167,125,93,149,109,79,137,89,51,131,83,43,112,68,28,106,53,12,123,73,28,128,80,38,118,73,36,68,30,0,65,28,0,68,21,0,65,28,0,45,18,0,65,27,0,41,21,0,49,22,0,49,21,0,42,19,4,86,37,0,97,41,0,88,46,0,77,30,0,11,2,0,1,0,0,2,0,0,9,0,0,11,0,0,11,0,0,14,3,0,33,7,0,17,0,0,51,0,0,81,6,0,88,9,0,92,13,0,118,42,0,49,0,0,49,0,0,52,0,0,39,0,0,43,0,0,50,0,0,32,0,0,36,0,0,88,45,13,70,32,11,15,6,0,8,0,0,22,0,0,35,1,0,35,1,0,26,8,0,49,25,0,61,49,24,55,39,15,49,38,11,27,7,0,40,11,0,66,29,1,66,26,0,37,12,0,74,29,1,69,33,6,59,30,6,48,17,0,35,10,0,31,10,0,38,18,0,56,31,11,56,31,11,96,48,17,89,47,14,45,20,0,66,30,0,64,29,0,54,23,0,52,21,0,58,30,2,49,16,0,49,16,0,52,22,0,57,22,0,47,21,0,43,17,0,46,18,0,44,18,0,27,11,0,8,0,0,5,0,0,4,0,0,17,0,0,44,0,0,23,0,0,29,8,0,8,0,0,58,28,0,81,6,0,83,9,0,92,13,0,33,4,0,33,4,0,43,0,0,43,0,0,55,0,0,59,0,0,60,0,0,41,0,0,51,0,0,39,14,0,25,6,0,19,6,0,30,5,0,37,7,0,36,12,0,46,12,0,31,4,0,25,19,0,22,17,1,29,17,0,23,12,0,22,11,0,42,13,0,33,12,0,33,8,0,41,10,0,70,26,0,90,46,26,94,48,25,48,17,0,33,10,0,30,10,0,32,12,0,36,14,0,39,18,1,36,18,0,40,17,0,42,16,0,41,17,0,54,19,0,49,20,0,42,10,0,49,19,0,39,15,0,39,15,0,49,25,0,53,25,3,28,11,1,58,26,0,43,16,0,11,2,0,11,2,0,16,3,0,26,13,0,44,22,0,72,24,0,72,24,0,117,28,5,100,0,0,103,25,10,117,24,19,133,30,18,105,13,1,34,10,0,28,4,0,28,4,0,50,15,0,126,52,11,107,44,8,38,0,0,32,0,0,27,0,0,25,0,0,21,3,0,22,7,0,66,23,0,30,8,0,39,8,0,38,0,0,25,0,0,16,0,0,7,2,0,12,6,0,15,7,0,25,12,0,15,0,0,19,0,0,33,12,0,30,9,0,32,10,0,42,14,0,89,44,18,94,48,22,110,58,31,123,66,35,116,56,22,94,44,15,122,61,27,117,61,28,114,57,25,100,48,14,33,12,0,24,6,0,26,8,0,28,8,0,31,8,0,22,10,0,27,10,0,21,9,0,25,9,0,34,17,2,19,7,0,15,1,0,15,1,0,18,2,0,25,9,0,55,24,0,40,22,0,42,18,0,124,72,36,135,65,46,107,7,0,98,7,0,103,34,12,119,29,19,112,18,5,47,14,0,33,10,0,80,32,4,129,48,9,115,45,11,111,55,21,111,49,8,80,37,6,29,8,0,29,2,0,24,0,0,26,10,0,35,11,0,46,18,0,33,10,0,38,10,0,18,0,0,22,0,0,19,2,0,10,3,0,10,2,0,40,19,0,48,23,0,22,4,0,47,15,0,33,11,0,31,11,0,39,6,0,42,6,0,77,42,19,90,49,25,101,58,32,128,71,38,113,66,41,98,45,15,118,59,26,120,60,26,89,47,22,114,56,24,108,54,22,103,44,14,113,50,14,83,43,14,44,11,0,35,10,0,33,13,0,38,13,0,53,24,6,65,27,8],"cover-compact":[76,0,0,74,0,0,74,0,0,21,6,0,12,3,0,16,1,0,14,2,0,18,5,0,13,3,0,29,5,0,17,1,0,23,5,0,47,19,0,43,12,0,46,14,0,13,4,0,10,0,0,11,0,0,12,0,0,0,0,0,7,0,0,11,0,0,40,13,0,72,31,0,152,104,64,112,67,26,104,58,18,94,43,8,102,44,4,122,69,26,113,69,26,147,93,46,153,102,55,202,156,115,193,145,100,187,136,86,173,117,63,111,69,26,121,71,29,145,94,53,152,100,58,161,103,56,135,83,38,135,83,38,133,82,37,137,81,33,137,84,36,138,88,45,151,100,58,127,77,34,154,98,56,175,107,48,175,105,47,157,103,56,100,50,2,156,104,63,126,81,39,82,0,0,61,38,0,57,31,0,47,29,0,52,34,0,42,20,0,52,33,0,74,0,0,53,0,0,61,0,0,11,0,0,2,0,0,22,9,0,9,0,0,9,0,0,16,0,0,23,7,0,20,3,0,31,3,0,39,8,0,63,18,0,38,18,0,6,0,0,1,0,0,13,0,0,13,0,0,49,5,0,1,0,0,0,0,0,45,20,0,65,26,0,155,107,66,112,67,26,93,49,8,93,44,5,104,50,11,122,69,30,113,69,30,143,87,32,192,145,99,147,83,24,124,64,8,127,66,11,233,191,149,106,65,25,114,65,25,145,94,53,146,96,54,161,102,52,136,86,43,142,86,43,116,66,26,137,81,33,129,75,30,127,76,30,147,99,58,117,65,23,179,113,57,173,109,55,172,109,50,173,109,53,111,64,22,116,74,32,100,56,17,82,0,0,63,41,0,44,25,0,44,20,0,11,2,0,33,18,0,52,30,0,35,3,0,26,0,0,66,0,0,13,0,0,7,0,0,10,0,0,31,14,0,28,7,0,19,0,0,33,3,0,53,15,0,59,23,0,57,20,0,55,11,0,34,11,0,6,0,0,0,0,0,10,0,0,32,7,0,48,14,0,19,0,0,20,2,0,21,5,0,60,21,0,163,114,72,118,72,31,82,41,1,91,47,5,102,44,7,128,78,34,122,74,33,132,86,43,187,136,91,178,127,74,154,89,28,147,82,24,206,163,119,100,61,18,104,61,18,143,94,54,142,94,54,115,60,14,115,62,14,127,79,36,92,42,0,99,51,8,91,42,4,109,57,13,124,76,40,115,68,24,84,45,0,75,41,0,75,44,0,62,41,0,60,35,0,116,73,30,97,52,9,89,0,0,64,35,0,46,25,0,37,18,0,32,21,0,33,19,0,44,30,0,32,9,0,16,1,0,24,12,0,10,2,0,15,3,0,7,0,0,32,16,0,38,8,0,34,4,0,34,4,0,98,70,60,81,78,107,40,48,86,55,11,0,31,10,0,6,0,0,6,0,0,4,0,0,5,0,0,38,13,0,36,3,0,29,12,0,39,13,0,66,30,0,152,104,63,108,60,19,69,31,0,73,25,0,87,34,0,118,66,19,115,65,19,117,69,31,151,99,53,156,106,62,162,112,69,159,111,67,162,114,70,93,58,18,104,61,16,134,87,47,133,86,47,108,51,8,115,62,14,124,71,31,86,37,0,99,47,6,91,42,3,109,57,13,105,73,18,84,57,5,69,34,0,64,34,0,65,37,0,65,36,0,63,33,0,63,33,0,86,12,0,86,0,0,56,40,0,52,30,0,40,25,0,41,26,0,35,14,0,48,31,0,59,1,0,53,0,0,48,0,0,10,0,0,22,0,0,25,2,0,23,2,0,67,11,0,51,22,6,95,38,6,80,49,79,59,53,54,48,34,56,67,23,0,49,21,0,0,0,0,0,0,0,13,0,0,5,0,0,28,11,0,34,15,0,25,11,0,36,15,0,65,30,4,163,111,70,130,88,50,134,88,46,139,88,46,133,87,46,144,97,59,146,89,49,144,97,57,135,85,45,150,103,64,159,111,68,159,111,68,168,116,72,170,115,70,171,120,75,177,122,77,178,124,77,166,114,63,168,113,63,175,122,75,179,122,75,179,123,71,173,121,73,172,119,72,86,60,2,72,47,0,67,40,0,43,23,0,55,27,0,48,19,0,55,35,0,70,45,0,88,24,0,109,43,0,71,9,0,57,8,0,42,29,0,50,23,0,45,20,0,55,33,0,81,1,0,61,0,0,83,0,0,13,0,0,16,4,0,37,12,0,17,0,0,77,31,4,48,15,5,77,35,6,53,49,52,61,53,54,38,44,56,60,26,0,62,20,0,6,0,0,6,0,0,13,0,0,35,7,0,38,13,0,42,20,0,27,9,0,65,19,0,78,35,0,198,145,99,143,97,56,147,95,51,147,95,51,149,99,53,230,187,148,149,94,49,159,117,77,140,93,56,180,128,82,159,111,68,163,109,60,91,41,1,168,112,63,186,126,80,196,145,98,199,148,100,140,79,27,140,79,27,181,129,85,186,134,85,186,134,88,157,92,41,125,63,23,151,100,41,81,47,0,60,36,0,43,20,0,40,18,0,38,19,0,55,29,0,45,22,0,75,28,0,149,66,3,69,29,0,72,43,0,54,35,0,52,23,0,44,18,0,49,29,0,85,3,0,65,0,0,83,0,0,25,7,0,16,5,0,22,4,0,10,0,0,60,21,0,39,11,0,36,11,0,54,33,5,59,36,2,62,31,5,60,19,0,64,20,0,21,0,0,11,0,0,60,29,0,55,29,0,103,53,9,29,8,0,30,7,0,68,18,0,63,21,0,205,156,107,150,101,61,157,104,59,157,104,59,154,106,62,235,198,162,156,103,56,169,125,85,153,108,66,169,115,69,160,113,69,172,109,54,90,41,1,175,123,77,185,136,88,201,149,100,206,157,109,136,78,27,136,77,27,139,81,32,158,94,42,165,96,47,157,91,25,143,73,13,162,104,53,94,68,14,75,45,0,76,47,0,67,39,0,39,19,0,65,37,0,100,49,5,133,64,1,131,46,0,105,18,0,148,34,1,125,34,1,64,46,0,56,28,0,58,35,0,83,11,0,59,0,0,59,0,0,36,14,0,30,12,0,22,4,0,10,0,0,22,0,0,62,27,0,86,37,9,44,52,71,32,49,53,33,33,48,54,23,0,44,18,0,25,4,0,13,0,0,60,39,0,73,33,0,115,65,9,23,3,0,16,1,0,56,14,0,55,14,0,211,160,109,161,110,66,171,119,74,171,119,74,164,114,71,235,200,165,163,111,65,174,130,92,161,111,69,169,114,71,161,107,58,178,129,83,174,123,76,186,127,67,188,138,73,178,121,64,191,136,89,122,57,8,122,57,8,136,80,32,156,92,37,157,88,34,157,92,27,162,92,28,165,85,27,153,83,27,185,132,85,182,129,79,225,177,131,197,141,91,160,114,65,152,69,12,152,45,0,167,58,11,150,35,2,176,114,62,136,84,36,124,74,31,62,46,0,63,43,0,27,0,0,23,0,0,42,6,0,26,14,0,33,0,0,15,0,0,13,0,0,37,11,0,55,21,0,55,33,12,29,43,66,27,41,64,27,31,42,40,31,2,44,15,0,18,4,0,13,0,0,34,11,0,42,0,0,39,0,0,23,3,0,16,1,0,40,14,0,55,14,0,213,161,112,122,82,43,122,82,43,129,83,42,140,95,51,113,72,29,120,77,35,114,68,24,113,71,33,116,75,34,82,31,0,98,40,5,165,107,53,168,110,62,167,109,45,167,109,56,177,118,72,126,63,19,126,63,19,141,80,32,151,85,37,165,107,51,191,110,27,158,81,24,192,116,24,161,99,28,156,94,40,167,116,66,190,128,70,194,135,78,151,100,51,168,120,75,159,101,48,179,107,53,174,123,73,154,102,58,133,83,40,124,70,23,125,82,36,215,171,124,63,0,0,66,0,0,121,6,0,29,14,0,41,9,0,11,0,0,24,9,0,88,42,7,83,42,10,74,32,0,29,29,0,25,30,39,17,29,31,39,35,3,55,20,0,14,0,0,25,2,0,34,3,0,42,0,0,39,0,0,40,0,0,40,0,0,40,0,0,86,6,0,213,161,112,89,47,7,86,47,7,86,44,4,96,53,19,96,48,8,101,56,3,101,56,3,102,55,13,102,51,11,33,7,0,54,14,0,152,101,58,159,102,51,164,116,62,164,113,51,154,101,48,109,59,10,109,59,10,132,83,33,97,47,1,145,72,17,145,72,17,174,104,24,178,108,24,138,89,34,147,93,47,193,139,91,198,144,92,198,138,86,191,129,73,198,139,81,147,93,46,138,87,39,191,130,75,127,78,33,123,75,31,115,68,22,112,73,38,221,179,136,68,17,0,77,28,4,67,28,0,33,20,0,43,24,0,59,18,0,73,31,0,97,44,0,104,47,0,94,33,0,43,32,0,43,25,0,56,20,28,52,25,2,69,29,2,35,11,0,32,11,0,57,9,0,58,0,0,54,0,0,68,0,0,53,0,0,63,0,0,104,0,0,168,123,79,136,94,58,136,94,58,148,98,58,142,88,40,149,105,66,140,86,38,155,109,68,140,92,50,139,88,51,49,14,0,68,24,0,166,116,73,173,121,76,180,126,78,162,112,61,121,69,25,90,46,8,90,46,8,114,60,8,97,47,1,143,77,17,149,77,17,164,96,41,177,113,53,134,75,31,164,118,78,178,124,76,177,123,75,172,119,72,172,119,73,171,120,76,155,107,62,144,99,50,151,109,68,122,73,33,107,61,20,93,48,4,93,54,16,179,138,97,34,3,0,22,3,0,25,0,0,34,7,0,48,24,0,58,22,0,78,27,0,106,46,0,137,56,0,97,70,30,55,35,17,75,35,6,66,33,36,60,24,15,81,42,3,13,5,0,7,0,0,53,0,0,64,0,0,39,0,0,27,0,0,54,0,0,60,0,0,104,0,0,168,123,79,135,91,54,135,91,54,140,95,54,140,92,49,149,104,64,149,100,54,146,99,60,141,96,59,146,99,61,138,92,52,154,104,63,166,116,73,173,121,76,180,126,78,184,129,78,181,129,79,181,128,78,89,53,2,105,71,11,102,68,16,95,69,16,91,64,10,177,123,75,177,121,73,177,121,74,179,125,78,161,110,63,177,123,75,172,119,72,172,119,73,171,120,76,163,113,71,149,105,60,114,71,36,126,80,35,129,80,35,127,78,36,143,101,54,202,158,118,13,0,0,13,0,0,78,10,0,40,12,0,40,4,0,72,25,0,82,71,3,83,72,5,97,56,1,65,49,10,54,35,42,35,35,12,38,34,34,60,24,19,80,33,3,12,4,0,7,0,0,59,14,0,70,17,0,27,0,0,16,0,0,19,0,0,99,7,0,162,113,75,215,165,116,147,101,60,183,137,96,153,107,62,157,107,61,179,132,92,149,100,56,223,182,143,149,99,56,184,140,101,143,91,52,197,142,92,174,122,76,196,145,98,208,157,108,205,153,104,89,55,6,84,55,4,72,51,0,29,19,0,57,41,0,63,39,0,80,46,0,148,106,54,201,149,101,199,149,99,193,145,96,68,22,0,154,90,37,196,145,98,172,103,47,156,91,42,180,128,78,177,118,61,128,78,36,124,75,31,126,76,34,129,81,38,143,99,54,230,187,143,29,0,0,11,0,0,108,32,0,24,0,0,47,0,0,54,0,0,68,0,0,82,54,0,89,40,0,68,46,0,74,73,102,35,25,2,38,2,0,86,7,0,87,28,7,22,9,0,20,6,0,64,13,0,34,6,0,56,31,0,154,83,34,97,51,21,126,85,52,171,124,88,222,167,118,152,101,57,186,138,97,158,110,65,159,111,67,182,138,98,155,105,60,239,199,165,165,114,69,188,144,104,149,97,58,147,93,43,142,88,40,197,148,101,206,158,110,125,83,32,88,63,6,57,38,0,36,21,0,29,19,0,34,23,0,55,30,0,76,46,0,85,61,13,191,140,89,186,119,57,167,105,54,166,102,48,175,123,79,185,134,89,148,82,32,148,88,38,150,92,43,142,78,29,132,89,45,137,85,38,137,85,40,133,83,41,143,98,53,228,187,144,74,14,0,36,11,0,58,1,0,33,0,0,31,0,0,29,0,0,42,0,0,43,15,0,76,25,0,79,43,0,60,5,0,60,7,0,63,0,0,61,9,0,94,47,9,18,9,0,32,12,0,39,10,0,26,5,0,56,29,0,180,126,75,105,64,31,118,78,46,158,114,79,223,171,120,153,101,57,194,149,103,163,113,70,175,123,75,200,155,111,163,113,67,239,199,161,164,114,70,188,144,104,149,97,57,147,93,43,133,25,5,114,20,2,88,9,0,126,26,7,75,44,0,90,53,0,48,28,0,38,25,0,47,26,0,48,27,0,76,52,0,82,55,0,170,107,52,177,122,61,168,110,57,157,99,50,163,105,51,161,105,51,147,87,36,131,80,34,150,92,25,132,60,9,133,86,43,135,86,41,142,89,42,145,94,47,143,100,56,217,173,130,97,14,0,50,15,0,53,0,0,23,0,0,17,0,0,25,0,0,26,4,0,51,20,0,97,50,0,140,69,16,79,5,0,71,3,0,70,0,0,74,41,25,55,10,0,18,3,0,28,3,0,28,2,0,35,3,0,54,24,0,118,60,14,92,38,1,104,46,9,125,67,28,192,138,92,100,59,15,88,47,6,93,43,4,83,44,1,94,53,12,117,73,24,98,55,10,97,57,13,97,56,9,111,66,18,111,66,18,103,13,0,74,3,0,77,0,0,82,0,0,89,33,0,165,120,76,190,128,72,184,120,69,180,120,64,159,99,48,159,99,48,166,116,72,162,114,67,158,95,44,181,120,61,179,114,56,161,109,58,151,98,46,85,51,1,111,66,20,151,90,25,187,112,14,163,90,35,117,70,27,117,70,27,142,90,46,148,100,45,223,182,139,96,46,8,57,17,0,81,0,0,6,0,0,6,0,0,16,0,0,25,4,0,51,13,0,65,13,0,75,19,0,80,4,0,71,12,0,48,1,0,34,0,0,50,13,0,44,8,0,38,0,0,54,12,0,38,3,0,76,22,0,93,43,5,84,38,0,92,47,7,52,12,0,91,30,0,101,60,15,101,60,15,98,53,9,110,70,24,107,60,14,121,79,30,102,59,16,97,56,13,97,55,13,122,78,24,131,83,37,145,50,21,133,41,17,137,41,17,137,39,11,117,34,0,165,119,76,169,117,44,152,79,12,153,83,12,199,146,93,152,103,62,151,101,56,137,84,30,61,19,0,60,17,0,106,74,16,68,43,0,55,38,0,58,28,0,63,28,0,191,113,13,189,109,11,153,103,27,114,67,28,116,68,30,123,71,28,143,97,45,222,175,132,111,10,0,56,14,0,76,15,0,37,6,0,73,30,3,93,37,0,53,9,0,58,16,0,57,10,0,79,19,0,69,9,0,54,16,0,41,0,0,38,4,0,50,15,0,56,14,0,38,0,0,38,2,0,57,8,0,74,2,0,86,31,0,86,31,0,45,15,0,23,3,0,58,13,0,135,86,39,187,139,97,130,76,31,129,80,33,169,123,78,135,81,41,201,152,100,139,88,47,151,104,58,116,70,27,140,88,47,145,56,25,153,43,15,153,41,13,139,59,28,117,36,0,157,109,66,169,117,44,152,79,12,153,83,12,201,156,110,145,95,49,147,99,54,172,113,60,20,1,0,20,1,0,78,36,0,65,33,0,47,29,0,34,16,0,61,28,0,184,114,32,159,94,23,146,94,40,136,89,45,193,142,96,161,108,65,142,92,50,182,106,62,113,13,0,38,9,0,64,19,0,45,15,0,45,17,0,63,19,0,66,19,0,58,16,0,57,10,0,41,8,0,41,13,0,33,10,0,19,2,0,57,13,0,61,28,0,36,8,0,32,5,0,31,6,0,33,1,0,63,0,0,95,5,0,119,33,0,45,12,0,48,12,0,113,40,0,175,125,78,178,124,80,190,136,86,186,135,86,193,139,92,193,139,92,197,142,92,197,142,92,194,138,88,195,141,94,198,144,94,167,115,61,150,44,15,150,44,15,139,78,33,126,50,12,192,139,88,193,139,88,194,141,91,199,145,95,197,145,93,153,96,45,178,127,79,180,128,82,76,23,0,78,23,0,88,55,0,71,43,0,60,32,0,65,38,0,67,37,0,178,128,66,154,84,23,155,97,44,141,103,53,97,61,15,141,89,45,181,106,63,172,105,59,38,20,0,39,10,0,51,14,0,29,1,0,37,11,0,43,6,0,78,25,0,57,19,0,44,15,0,39,14,0,28,10,0,29,10,0,27,0,0,24,0,0,55,28,0,50,18,0,25,1,0,37,12,0,65,4,0,80,3,0,68,5,0,36,10,0,44,11,0,35,5,0,66,12,0,141,89,44,157,105,58,156,104,59,154,102,54,160,104,59,160,105,60,166,112,66,162,108,62,162,108,59,153,99,51,165,110,66,160,108,65,159,107,63,162,108,62,162,108,61,166,112,67,159,106,63,153,101,56,154,102,56,158,105,62,160,107,64,162,107,64,157,105,61,158,106,62,167,115,69,164,111,68,146,96,51,74,38,0,60,32,0,96,60,11,89,47,4,130,27,0,141,92,52,132,79,32,94,64,17,90,55,13,136,82,42,158,100,55,158,102,55,27,6,0,17,1,0,49,7,0,38,9,0,34,9,0,71,16,0,70,32,0,57,31,0,44,9,0,38,4,0,28,10,0,29,10,0,35,7,0,38,14,0,58,28,9,36,13,0,38,0,0,54,0,0,80,2,0,62,2,0,55,7,0,59,36,0,37,11,0,35,6,0,98,40,5,157,93,37,168,117,70,180,128,81,192,139,89,191,138,91,184,135,88,201,148,98,163,103,43,155,94,35,168,102,41,168,102,41,199,149,99,202,149,99,199,146,98,200,147,98,200,147,97,186,138,89,199,156,116,155,89,36,181,130,81,181,130,81,205,154,104,201,149,101,198,143,96,198,143,95,191,139,94,154,90,30,89,52,2,89,52,2,176,126,75,135,41,5,101,8,0,170,95,51,132,79,32,95,64,17,82,46,1,147,92,49,144,91,49,144,91,49,15,0,0,22,1,0,2,0,0,2,0,0,29,6,0,31,18,0,26,6,0,26,6,0,50,9,0,62,19,0,40,2,0,46,16,0,28,13,0,25,5,0,36,30,8,15,13,0,15,0,0,60,0,0,52,0,0,33,0,0,56,31,0,56,34,0,34,9,0,35,4,0,117,58,19,152,89,28,189,141,98,198,148,106,228,184,144,232,189,146,231,189,148,227,188,148,151,87,22,145,77,18,139,75,22,139,75,22,234,192,149,233,193,150,236,194,151,231,186,142,223,180,136,222,177,136,204,156,112,152,91,31,200,152,105,200,152,107,230,180,133,225,177,132,220,173,125,220,172,125,215,166,118,143,77,22,143,77,22,147,85,20,165,91,52,135,20,0,96,21,0,137,86,37,118,67,28,93,56,12,94,60,14,170,96,50,142,91,49,148,99,57,1,0,0,8,1,0,3,0,0,9,0,0,49,21,0,39,27,0,26,0,0,26,0,0,74,3,0,98,32,0,44,8,0,51,17,0,51,18,0,48,19,0,35,19,0,13,7,0,4,0,0,15,0,0,52,4,0,33,0,0,56,20,0,60,8,0,33,8,0,81,29,0,116,58,19,178,126,81,192,143,96,213,162,117,232,188,145,234,191,150,236,194,154,231,191,151,222,175,127,203,155,112,191,143,96,218,170,124,236,194,152,238,194,153,236,197,157,236,197,157,225,181,135,227,184,141,220,175,132,196,147,99,205,157,107,205,157,107,235,194,152,225,181,141,231,190,150,234,191,148,222,173,126,214,166,115,175,48,12,141,31,4,141,43,8,110,37,10,109,20,0,91,51,12,98,61,20,97,43,0,97,59,11,132,79,37,138,83,42,157,109,65,0,0,0,4,0,0,156,38,0,69,41,0,49,22,0,39,6,0,84,15,0,84,31,0,148,33,0,128,21,0,211,68,0,66,28,0,48,18,0,8,0,0,14,4,0,14,0,0,15,4,0,9,6,0,94,33,0,80,23,0,80,4,0,73,11,0,35,10,0,66,16,0,122,69,28,185,133,87,198,149,102,213,162,116,231,187,143,231,190,150,238,200,161,232,191,152,222,176,133,204,158,113,193,148,101,217,169,123,234,195,154,237,197,157,237,196,155,237,197,157,224,178,132,226,179,136,217,172,131,193,145,101,205,157,107,205,157,107,228,187,143,231,187,143,231,185,142,228,185,140,218,173,125,223,175,131,162,49,16,114,17,0,131,17,0,112,33,0,94,26,0,89,44,8,104,69,22,81,40,0,150,79,21,114,61,18,137,83,47,161,113,72,0,0,0,27,0,0,75,20,0,73,13,0,51,0,0,45,0,0,127,27,0,148,55,0,105,30,0,72,0,0,95,32,0,82,27,0,47,15,0,29,5,0,24,8,0,10,1,0,4,3,0,19,4,0,85,12,0,40,0,0,20,0,0,27,0,0,41,0,0,86,3,0,122,67,25,178,127,82,202,152,105,205,156,109,231,187,143,231,190,148,238,198,158,232,191,150,220,176,133,205,158,113,197,147,99,218,169,122,233,191,151,236,195,150,235,193,151,235,195,153,218,170,123,218,170,125,199,149,103,182,127,71,189,135,76,185,127,78,187,136,84,208,153,105,201,148,99,205,151,102,205,156,109,116,47,4,124,38,7,115,26,2,117,17,0,130,64,23,142,77,28,89,44,9,91,55,4,100,55,4,121,67,31,112,62,18,137,76,16,145,76,21,4,0,0,5,0,0,19,0,0,64,25,0,29,0,0,29,0,0,65,24,0,61,32,0,53,26,0,64,29,0,48,29,0,49,22,0,48,8,0,16,2,0,14,5,0,10,6,0,7,4,0,94,1,0,79,0,0,67,0,0,20,0,0,10,0,0,14,0,0,80,0,0,98,6,0,176,120,73,201,148,101,205,154,107,232,188,145,233,190,145,235,195,154,230,186,145,221,176,129,202,154,108,194,144,96,215,166,118,233,191,151,234,191,150,231,189,144,235,193,149,220,173,124,220,173,127,195,145,96,179,123,75,168,106,54,184,124,71,187,131,77,201,153,101,187,137,88,190,129,73,187,133,79,116,47,4,124,37,4,114,18,0,111,30,0,154,60,21,108,68,30,99,56,15,81,49,4,100,56,4,110,60,20,116,62,18,116,54,8,120,60,9,8,0,0,8,0,0,30,0,0,36,15,0,19,3,0,27,18,0,40,12,0,29,14,0,67,18,0,45,18,0,49,18,0,49,26,0,38,2,0,38,0,0,42,0,0,40,5,0,39,8,0,86,0,0,84,4,0,82,0,0,85,0,0,126,14,0,117,0,0,89,0,0,84,0,0,84,40,3,199,147,99,200,149,100,231,187,143,230,186,144,233,191,149,222,175,131,224,176,131,211,165,118,194,144,97,214,166,118,233,189,148,231,188,145,231,188,144,137,21,2,213,140,102,213,140,102,185,137,87,187,136,85,183,124,71,183,130,80,189,132,72,191,132,76,188,124,72,189,134,82,178,131,84,91,33,0,102,37,0,106,27,0,95,17,0,141,81,31,100,56,12,89,59,13,77,46,6,163,88,45,90,35,0,84,35,0,77,34,0,79,34,0,16,7,0,42,12,0,36,9,0,49,19,0,18,1,0,17,1,0,26,4,0,55,15,0,86,24,0,41,15,0,60,14,0,19,0,0,16,0,0,16,0,0,19,4,0,45,26,4,50,38,10,50,38,10,27,14,0,23,0,0,25,0,0,36,0,0,70,8,0,40,0,0,54,4,0,66,23,0,113,55,17,205,153,102,230,183,140,231,187,143,233,189,148,216,165,121,222,173,130,210,163,118,192,140,94,209,157,109,97,64,0,93,48,0,79,42,0,100,16,0,80,16,0,82,20,0,78,44,0,108,70,13,187,129,73,179,119,64,196,141,86,183,127,76,188,125,74,196,140,86,180,122,71,79,34,0,79,37,0,79,35,0,93,25,0,80,33,0,77,29,0,77,29,0,89,37,0,60,20,0,78,31,0,61,20,0,64,31,0,79,34,0,28,9,0,24,9,0,39,11,0,48,18,0,21,1,0,28,9,0,70,29,0,51,18,0,152,49,0,165,40,0,100,35,0,73,7,0,66,8,0,22,0,0,15,4,0,23,6,0,20,2,0,11,0,0,15,4,0,15,0,0,25,22,0,36,8,0,63,11,0,51,9,0,70,20,0,110,54,18,123,57,18,205,152,104,226,178,132,231,185,142,233,188,144,219,168,123,221,172,126,209,161,116,195,143,95,203,151,103,93,63,0,81,48,0,65,45,0,92,24,0,70,14,0,63,9,0,66,34,0,85,51,4,187,134,75,178,122,62,199,143,89,164,96,52,185,125,75,185,127,76,166,114,69,121,57,9,89,39,0,96,39,0,78,34,0,73,33,0,74,37,0,78,35,0,81,41,0,71,35,2,79,37,0,75,38,0,88,40,2,136,89,52,51,23,0,76,29,0,82,41,0,90,41,0,24,1,0,17,1,0,35,11,0,46,14,0,175,40,0,180,45,0,179,47,0,65,4,0,20,0,0,28,0,0,60,6,0,27,0,0,90,14,0,46,4,0,23,4,0,15,0,0,35,2,0,46,24,0,67,24,0,48,12,0,33,11,0,78,30,0,198,148,100,190,138,92,194,143,93,194,142,92,195,142,94,199,144,94,220,172,124,203,153,109,173,125,77,192,143,94,179,97,54,186,104,62,152,77,20,189,119,70,182,89,47,143,79,23,134,72,22,147,99,58,171,111,58,180,120,64,207,150,98,186,126,71,177,120,63,175,119,69,171,118,70,109,45,0,98,40,0,99,48,2,102,49,2,92,38,0,81,38,0,79,38,1,81,43,6,76,34,0,83,42,7,80,40,6,92,45,13,134,89,49,101,41,0,100,41,0,149,70,0,115,39,0,9,3,0,9,3,0,28,4,0,50,14,0,107,37,0,161,36,0,126,17,0,109,32,0,36,0,0,32,0,0,18,0,0,27,0,0,8,0,0,24,0,0,30,0,0,12,0,0,43,1,0,52,10,0,52,17,0,54,18,0,33,8,0,97,44,12,198,148,102,215,163,119,221,173,127,222,173,127,223,175,128,225,179,134,215,172,126,203,153,109,168,118,71,195,145,100,144,90,42,140,85,41,138,69,20,138,80,31,170,90,51,118,68,24,123,72,25,141,96,49,169,108,60,184,126,70,191,135,79,199,143,87,176,121,71,87,27,0,44,4,0,122,61,16,90,31,0,100,45,3,97,46,1,100,48,1,103,41,0,80,41,0,90,40,0,77,36,0,87,41,7,85,41,6,102,55,12,135,90,52,91,36,0,100,36,0,136,70,0,97,45,0,3,0,0,6,0,0,17,0,0,28,0,0,16,2,0,14,0,0,44,0,0,117,31,0,109,0,0,109,4,0,58,0,0,39,0,0,25,0,0,22,0,0,35,0,0,34,0,0,45,0,0,85,32,0,56,18,0,57,21,0,43,9,0,102,44,8,181,131,86,187,137,91,195,148,103,207,153,102,210,157,109,214,159,115,204,155,108,130,77,38,83,30,0,149,94,54,173,123,78,149,97,51,138,69,20,138,80,31,154,99,46,118,68,24,123,72,27,139,87,45,175,112,67,162,103,57,189,132,86,165,107,58,61,21,0,28,2,0,25,2,0,56,12,0,81,35,0,96,46,4,82,37,0,83,31,0,83,31,0,94,41,0,88,40,6,80,36,0,86,44,9,80,38,5,76,38,3,135,90,52,43,14,0,57,19,0,71,32,0,59,25,0,10,6,0,0,0,0,0,0,0,14,0,0,9,0,0,23,0,0,35,4,0,109,19,0,90,6,0,94,10,0,117,26,0,62,0,0,39,0,0,47,0,0,71,0,0,63,0,0,49,0,0,50,16,0,45,15,0,67,28,0,44,10,0,91,34,0,190,140,95,208,158,115,214,164,120,221,173,129,223,175,133,222,176,133,153,98,56,55,19,0,41,11,0,87,34,5,179,125,73,182,127,77,160,96,42,179,119,65,177,119,66,181,126,75,136,84,45,130,81,44,160,100,52,143,90,47,164,109,61,166,108,62,53,9,0,18,0,0,16,0,0,37,8,0,77,35,0,109,53,1,108,53,0,88,39,0,86,39,0,84,35,0,86,39,0,82,45,5,80,41,0,96,49,10,99,52,13,143,96,58,40,14,0,46,15,0,54,24,0,56,18,0,15,2,0,19,2,0,20,9,0,30,0,0,60,0,0,43,16,0,44,10,0,147,32,13,140,28,3,45,7,0,41,7,0,46,10,0,102,38,1,68,0,0,45,0,0,36,0,0,51,0,0,38,15,0,50,13,0,67,30,0,42,11,0,117,49,14,153,97,57,158,98,56,157,98,55,156,98,54,162,101,54,156,96,52,148,82,40,44,18,0,46,18,0,97,49,17,115,59,22,141,82,38,172,105,48,202,150,97,208,158,102,187,130,86,118,67,32,130,81,45,138,83,45,129,81,40,117,71,32,121,72,36,125,80,45,157,113,68,157,113,64,98,50,9,76,34,0,99,42,0,99,42,0,89,42,3,89,44,2,73,31,0,76,36,1,75,35,3,81,42,3,74,33,0,79,33,5,115,69,35,27,9,0,23,5,0,24,6,0,21,2,0,23,9,0,54,19,0,39,19,0,57,22,0,147,85,42,126,32,5,131,13,7,127,21,4,51,8,0,36,7,0,45,7,0,122,55,9,141,70,19,114,46,2,79,35,0,31,0,0,39,1,0,44,16,0,37,13,0,57,19,0,49,11,0,65,24,0,167,101,60,161,92,53,180,109,65,182,112,66,177,109,63,180,112,62,180,113,68,115,61,27,115,61,27,106,55,20,114,59,22,116,63,25,100,48,9,100,50,12,106,56,20,97,49,17,85,45,14,80,41,8,80,41,11,76,42,14,82,47,19,74,38,12,78,40,14,124,62,19,100,51,12,82,44,10,76,31,0,69,25,0,82,29,0,66,22,0,82,34,0,52,17,0,65,28,0,79,28,0,66,30,0,66,32,0,82,41,9,122,72,39,95,38,1,123,52,6,124,61,16,136,58,10,136,37,16,110,31,4,80,19,0,95,41,11,121,30,13,121,26,5,129,36,16,67,32,1,57,21,0,68,21,0,160,77,25,135,64,21,130,66,19,97,43,7,49,23,0,42,7,0,66,4,1,84,36,4,55,22,0,47,15,0,63,24,0,57,25,0,163,101,60,161,92,53,172,108,65,182,112,66,177,109,63,189,118,69,192,121,73,207,135,81,198,125,72,201,129,75,200,130,77,194,122,69,194,123,70,194,123,70,196,124,72,200,128,76,196,125,71,189,117,64,192,120,69,196,125,74,198,126,74,182,107,61,180,110,63,124,63,19,105,51,12,111,59,19,87,40,0,68,30,0,68,27,0,59,18,0,59,18,0,65,27,0,63,26,0,60,28,0,58,27,0,66,32,5,103,56,24,139,86,44]}};

;
/* js/activities/day-02-art-layers.js */
/* Независимые графические слои. Здесь нет таймера, зачёта или игровой клавиатуры. */
(() => {
  const ns='http://www.w3.org/2000/svg';
  const el=(name,attrs={})=>{const node=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);return node;};
  let serial=0;
  window.Day02ArtLayers={
    create(ids,{prefix='',numbers=false,portrait=false}={}){
      const plan=portrait ? OfficePortrait : Day02PlacePlan;
      const art=portrait ? {...Day02Art,...OfficePortrait,occlusions:OfficePortrait.masks} : Day02Art;
      const selected=new Set(ids),uid='fruit-scene-'+(++serial);
      const svg=el('svg',{viewBox:`0 0 ${art.sourceWidth} ${art.sourceHeight}`,class:'fruit-art-layer','aria-hidden':'true'});
      const defs=el('defs');svg.append(defs);
      const blur=el('filter',{id:uid+'-shadow',x:'-30%',y:'-100%',width:'160%',height:'300%'});
      blur.append(el('feGaussianBlur',{stdDeviation:.65}));defs.append(blur);
      for(const p of plan.places){
        if(!selected.has(p.id))continue;
        const v=art.variants[p.variant],scale=p.width/v.w;
        const x=p.px-p.width/2,y=p.py-(v.contact-v.y)*scale;
        const group=el('g',{'data-place':p.id,'data-support':p.support,'data-contact':`${p.px},${p.py}`});
        if(p.mask){
          const maskId=uid+'-'+p.id;
          const mask=el('mask',{id:maskId,maskUnits:'userSpaceOnUse',x:0,y:0,width:art.sourceWidth,height:art.sourceHeight});
          mask.append(el('rect',{width:art.sourceWidth,height:art.sourceHeight,fill:'white'}));
          mask.append(el('path',{d:art.occlusions[p.mask],fill:'black'}));defs.append(mask);
          group.setAttribute('mask',`url(#${maskId})`);
        }
        // Тень привязана к точке контакта и исчезает вместе с предметом.
        group.append(el('ellipse',{cx:p.px,cy:p.py+.35,rx:p.width*.34,ry:p.width*.065,fill:'#352519',opacity:.32,filter:`url(#${uid}-shadow)`}));
        const sprite=el('svg',{x,y,width:p.width,height:v.h*scale,viewBox:`${v.x} ${v.y} ${v.w} ${v.h}`,overflow:'hidden'});
        const image=el('image',{href:prefix+art.atlas,width:art.atlasWidth,height:art.atlasHeight});
        // Оранжевый сохраняется даже в тени: прежнее затемнение 0.65–0.98 делало кожуру бурой.
        const illumination=.99+(p.light-.65)*.16;
        const warmVariant=p.variant>=3?1.13:1;
        image.style.filter=`brightness(${(illumination*warmVariant).toFixed(3)}) saturate(1.12)`;
        sprite.append(image);group.append(sprite);svg.append(group);
        if(numbers){
          const label=el('g',{'data-pin':p.id});
          label.append(el('circle',{cx:p.px,cy:p.py-30,r:13,fill:'#FFF4E3',stroke:'#294A34','stroke-width':1.5}));
          const text=el('text',{x:p.px,y:p.py-25,'text-anchor':'middle',fill:'#294A34','font-family':'Segoe UI,Arial,sans-serif','font-size':13,'font-weight':600});text.textContent=p.id;label.append(text);svg.append(label);
        }
      }
      return svg;
    }
  };
})();

;
/* js/activities/day-02.js */
/* День 2 v52: согласованная игра в общем реестре и маршрутах рабочей комнаты. */
(() => {
  // Учитываем внутренний размер курса, в том числе при просмотре мышью.
  const handheld = () => innerHeight > innerWidth || innerHeight <= 550 || matchMedia("(pointer:coarse)").matches && innerWidth <= 1200;
  let W=1881,H=836,tall=false;
  const ns='http://www.w3.org/2000/svg';
  const icons={pause:'<path d="M9 5v14M15 5v14"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>'};
  const icon=k=>`<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">${icons[k]}</svg>`;
  const button=(text,action,id='',secondary=false)=>`<button ${id?`id="d2-${id}"`:''} class="ui-button${secondary?' secondary':''}" data-action="${action}">${text}</button>`;
  const svg=(name,attrs={})=>{const n=document.createElementNS(ns,name);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
  const places=()=>tall?OfficePortrait.places:Day02PlacePlan.places;
  let opened=false;const dayWindow=document.getElementById('day-window');
  let root,frame,context={},mode='cover',timed=true,selected=[],found=new Set(),revealed=false;
  let remaining=60000,clock=0,lastTick=0,zoom=1,panX=0,panY=0,drag=null,hoverId=null,pressedId=null;
  let cursor={x:.5,y:.5,shown:false},ready=false,observer=null,controller=null,gameFocus=null,transition=0,closedScreen=null;
  const suspended=()=>document.hidden||!!frame?.closest('[inert]');
  const isField=()=>mode==='office'||mode==='revealed';
  const setStatus=text=>{document.getElementById('announcer').textContent=text;};
  const timeText=()=>{const s=Math.ceil(remaining/1000);return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;};
  function photo(){return `<picture class="photo-background"><source media="(max-width:1200px),(max-height:680px)" srcset="assets/images/day-02/optimized/cover-compact-960.webp 960w,assets/images/day-02/optimized/cover-compact-1600.webp 1600w,assets/images/day-02/optimized/cover-compact-2560.webp 2560w,assets/images/day-02/optimized/cover-compact-3840.webp 3840w" sizes="calc(100vw - 32px)"><img src="assets/images/day-02/optimized/cover-1600.webp" srcset="assets/images/day-02/optimized/cover-960.webp 960w,assets/images/day-02/optimized/cover-1600.webp 1600w,assets/images/day-02/optimized/cover-2560.webp 2560w,assets/images/day-02/optimized/cover-3840.webp 3840w" sizes="calc(100vw - 48px)" decoding="async" alt=""></picture>`;}
  function settleClock(){if(mode==='office'&&timed&&lastTick){const now=performance.now();remaining=Math.max(0,remaining-(now-lastTick));lastTick=now;}}
  function stopClock(){settleClock();if(clock)cancelAnimationFrame(clock);clock=0;lastTick=0;}
  function tick(now){
    if(mode!=='office'||!timed){stopClock();return;}
    if(lastTick)remaining=Math.max(0,remaining-(now-lastTick));lastTick=now;
    const label=document.getElementById('d2-time-label');if(label)label.textContent=timeText();
    if(!remaining){render('timeout');setStatus(`Время вышло. Нашлось ${found.size} из 45`);return;}
    clock=requestAnimationFrame(tick);
  }
  function resumeClock(){stopClock();if(mode==='office'&&timed&&remaining>0)clock=requestAnimationFrame(tick);}
  // Поворот меняет фон и координаты, но не список предметов текущей попытки.
  const decoded=new Map();
  let officeFile='',retryAction=null;
  function officeSource(){
    if(innerHeight>innerWidth)return RoomMedia.sceneFile(OfficePortrait.src);
    const target=(innerWidth-96)*(devicePixelRatio||1);
    const width=[960,1600,2560,3840].find(w=>w>=target)||3840;
    return `assets/images/day-02/optimized/office-clean-${width}.webp`;
  }
  function decode(src){
    if(!decoded.has(src)){
      const image=new Image();
      image.src=src;
      decoded.set(src,image.decode().then(()=>image).catch(error=>{decoded.delete(src);throw error}));
    }
    return decoded.get(src);
  }
  async function loadAssets(){
    // Текущая ориентация может измениться ещё во время загрузки.
    do {
      const source=officeSource();
      const urls=[source,Day02Art.atlas];
      if(!handheld()&&innerWidth>1200&&innerHeight>680)urls.push(extensionSrc());
      await Promise.all(urls.map(decode));
      officeFile=source;
    } while(officeFile!==officeSource());
    ready=true;
  }
  async function enterField(next){
    const token=++transition;
    retryAction=next;
    if(!ready||officeFile!==officeSource())render('loading');
    try{await loadAssets()}catch{if(token===transition)render('error');return}
    if(token!==transition||!opened)return;
    retryAction=null;
    next();
  }
  function paintField(){
    root.innerHTML=`<div class="search-review"><div id="d2-search-field" class="office-viewport" tabindex="0" role="group" aria-label="Поиск мандаринов" aria-describedby="d2-field-help"><div class="world"><div class="scene-core"><div class="office-extension" aria-hidden="true"></div><img class="office-image" alt="Праздничный офис" draggable="false" decoding="async"></div></div><div class="search-cursor" hidden></div></div><div class="zoom-controls"><button id="d2-zoom-out" class="zoom-button" data-action="zoomout" aria-label="Уменьшить">${icon('minus')}</button><button id="d2-zoom-in" class="zoom-button" data-action="zoomin" aria-label="Увеличить">${icon('plus')}</button>${mode==='revealed'?`<div class="answer-actions">${button('К результату','summary','to-result',true)}${button('Попробовать ещё','new-cover','retry')}</div>`:''}</div><p id="d2-field-help" class="sr-only">Нажимайте на мандарины. Картинку можно увеличить. Стрелки перемещают поисковый курсор, Enter или пробел выбирает. Плюс и минус меняют масштаб, 0 показывает всю сцену.</p></div>`;
    // Привязываем поля и метки к одной локальной системе координат.
    tall=innerHeight>innerWidth;
    occlusionPaths.clear();
    const shape=tall?OfficePortrait:Day02Art;
    W=shape.sourceWidth;
    H=shape.sourceHeight;
    root.querySelector('.office-image').src=officeFile;
    {
      const reset=document.createElement('button');
      reset.className='zoom-button';
      reset.id='d2-fit';
      reset.dataset.action='overview';
      reset.setAttribute('aria-label','Показать весь офис');
      reset.innerHTML='<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/></svg>';
      root.querySelector('#d2-zoom-out').after(reset);
    }
    const art=Day02ArtLayers.create(selected,{portrait:tall});
    // Отметки живут отдельно: добавление галочки не перерисовывает SVG с самими плодами.
    const marks=svg('svg',{viewBox:`0 0 ${W} ${H}`,class:'fruit-mark-layer','aria-hidden':'true'});
    root.querySelector('.scene-core').append(art,marks);
    for(const id of found)mark(id,false);
    if(mode==='revealed')for(const id of selected)if(!found.has(id))mark(id,true);
    const hud=document.createElement('div');hud.className='hud';
    hud.innerHTML=`<div class="readout" aria-label="Нашлось ${found.size} из 45"><img src="assets/images/day-02/optimized/mandarin-hud-96.webp" srcset="assets/images/day-02/optimized/mandarin-hud-96.webp 96w,assets/images/day-02/optimized/mandarin-hud-144.webp 144w,assets/images/day-02/optimized/mandarin-hud-192.webp 192w" sizes="48px" alt=""><span id="d2-found" class="ui-number lining">${found.size}</span></div>${mode==='office'?`<div class="readout timer-readout">${timed?'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="18" r="11"/><path d="M16 11v7l4 3M12 2h8M16 2v5"/></svg>':''}<span id="d2-time-label" class="${timed?'ui-number lining':'ui-label'}" aria-label="${timed?'Осталось времени':'Режим поиска'}">${timed?timeText():'Без спешки'}</span></div>${button(icon('pause'),'pause','pause')}`:''}`;
    const pause=hud.querySelector('#d2-pause');if(pause){pause.classList.add('pause-control');pause.setAttribute('aria-label','Пауза');}
    frame.querySelector('.window-header').insertBefore(hud,document.getElementById('d2-close'));
    layout();applyZoom();
  }
  function extensionSrc(){const target=innerWidth*1.5*(devicePixelRatio||1),width=[960,1600,2560,3840].find(w=>w>=target)||3840;return `assets/images/day-02/optimized/office-extension-08-${width}.webp`;}
  function render(next,{restore=false}={}){
    stopClock();closedScreen=null;mode=next==='fit-timeout'?'timeout':next==='gift'?'cover':next;
    root.scrollTop=0;
    frame.dataset.view=mode;frame.dataset.photo=String(!isField());
    const heading=document.getElementById('d2-window-title');
    heading.querySelector('.full-title').textContent=mode==='revealed'?'Вот где они спрятались':'Найди мандарины';
    heading.querySelector('.short-title').textContent=mode==='revealed'?'Вот где они спрятались':'Ман\u00adдарины';
    heading.setAttribute('aria-label',heading.querySelector('.full-title').textContent);
    fingers.clear();pinch=null;frame.querySelector('.hud')?.remove();hoverId=null;pressedId=null;drag=null;
    if(isField())paintField();
    else{
      let title='',copy='',actions='';
      if(['cover','loading','error'].includes(mode)){
        title='Найди мандарины';
        const intro=mode==='loading'?'Готовим картинку для поиска…':mode==='error'?'Не получилось загрузить картинку. Попробуйте ещё раз':'Мандарины снова раскатились по офису. Найдите 45 мандаринов за минуту или отключите таймер перед началом.';
        copy=`<p class="ui-body"${mode!=='cover'?' role="status"':''}>${intro}</p>`;
        copy+=`<div class="timer-setting"><span id="d2-timer-label" class="ui-label">С таймером</span><button id="d2-timer" class="ui-switch" role="switch" aria-checked="${timed}" aria-labelledby="d2-timer-label"><span class="switch-track"></span></button></div>`;
        actions=mode==='error'?button('Повторить загрузку','retry-load','retry-load'):button('Начать поиск','start','start');
        actions+=button('Скачать раскраски','download','download',true);
      }else if(mode==='pause'){
        title='Пауза';actions=button('Продолжить','resume','resume')+button('Начать заново','confirm','restart',true);
      }else if(mode==='confirm'){
        title='Начать новый поиск?';copy='<p class="ui-body">Найденные мандарины этой попытки не сохранятся. Начнётся новый поиск с новой раскладкой.</p>';
        actions=button('Начать заново','reset','confirm-restart')+button('Вернуться к паузе','pause','cancel-restart',true);
      }else if(mode==='success'){
        title='Все 45 на месте!';copy='<p class="ui-body">Даже тот, который решил притвориться ёлочным шаром. Теперь можно спокойно наливать чай.</p>';
        actions=button('Попробовать ещё','new-cover','retry')+button('Скачать раскраски','download','download',true);
      }else if(mode==='summary'){
        title='Поиск завершён';copy=`<p class="ui-body">Вы нашли ${found.size} из 45. Остальные мандарины уже показаны — можно начать новый поиск.</p>`;
        actions=button('Попробовать ещё','new-cover','retry')+button('Посмотреть картинку','reveal','view-answers',true)+button('Скачать раскраски','download','download',true);
      }else{
        mode='timeout';frame.dataset.view=mode;title='Минута пролетела';copy=`<p class="ui-body">Нашлось ${found.size} из 45 — остальные хорошо устроились. Можно продолжить без таймера или попробовать ещё раз.</p>`;
        actions=button('Продолжить без таймера','untimed','untimed')+button('Попробовать ещё','new-cover','retry',true)+button('Показать оставшиеся','reveal','view-answers',true)+button('Скачать раскраски','download','download',true);
      }
      root.innerHTML=`<section class="photo-screen">${photo()}<div class="screen-panel glass"><h2 class="${['cover','loading','error'].includes(mode)?'ui-title':'ui-heading'}">${title}</h2>${copy?`<div class="screen-copy">${copy}</div>`:''}<div class="screen-actions">${actions}</div></div></section>`;
      if(mode==='loading')document.getElementById('d2-start').disabled=true;
      fitPanel();
      root.querySelector('.photo-background img')?.addEventListener('load',adaptGlass,{once:true});
    }
    frame.focus({preventScroll:true});
    if(restore){const old=gameFocus&&frame.querySelector("#"+gameFocus);(old||document.getElementById('d2-search-field')||frame).focus({preventScroll:true});}
    if(mode==='office')resumeClock();
  }
  // Стекло не проходит через крестик на низком экране; размеры текста не уменьшаются.
  function fitPanel(){
    const panel=root.querySelector('.screen-panel'),screen=root.querySelector('.photo-screen');if(!panel||!screen)return;
    panel.style.marginRight='';
  }
  // Плотность стекла зависит от реального участка фона. RGB-сетка работает и под file://.
  function adaptGlass(){
    if(!opened||frame.hidden)return;
    const img=root?.querySelector('.photo-background img'),panel=root?.querySelector('.screen-panel'),data=window.Day02GlassGrid;
    if(!img||!panel||!data)return;
    const compact=innerWidth<=1200||innerHeight<=680,grid=data.images[compact?'cover-compact':'cover'];
    const imageBox=img.getBoundingClientRect(),scale=Math.max(imageBox.width/data.width,imageBox.height/data.height);
    const left=imageBox.left+(imageBox.width-data.width*scale)/2,top=imageBox.top+(imageBox.height-data.height*scale)/2;
    const lum=rgb=>rgb.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;}).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
    const paper=[255,244,227],green=lum([41,74,52]),ink=lum([53,45,38]),line=lum([125,130,108]);
    function calculate(node,control){
      const b=node.getBoundingClientRect(),margin=8;
      const x0=Math.max(0,Math.floor((b.left-margin-left)/scale/data.width*data.columns)),x1=Math.min(data.columns-1,Math.ceil((b.right+margin-left)/scale/data.width*data.columns));
      const y0=Math.max(0,Math.floor((b.top-margin-top)/scale/data.height*data.rows)),y1=Math.min(data.rows-1,Math.ceil((b.bottom+margin-top)/scale/data.height*data.rows));
      const cells=[];for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=(y*data.columns+x)*3;cells.push(grid.slice(i,i+3));}
      function contrast(alpha){let text=Infinity,border=Infinity;for(const rgb of cells){const light=lum(rgb.map((c,i)=>c*(1-alpha)+paper[i]*alpha));text=Math.min(text,(light+.05)/(green+.05),(light+.05)/(ink+.05));border=Math.min(border,(light+.05)/(line+.05));}return {text,border};}
      let lo=.16,hi=.98;for(let i=0;i<13;i++){const m=(lo+hi)/2,c=contrast(m);if(c.text>=4.7&&(!control||c.border>=3.05))hi=m;else lo=m;}
      const alpha=Math.min(.98,Math.ceil((hi+.015)*100)/100),c=contrast(alpha);
      node.dataset.glassAlpha=alpha;node.dataset.contrastText=c.text.toFixed(3);node.dataset.contrastBorder=c.border.toFixed(3);
      node.style.setProperty('--glass-alpha',alpha);return alpha;
    }
    const panelAlpha=calculate(panel,false);
    // Контур вторичной кнопки получает собственный светлый слой, а не утяжеляет всё стекло.
    panel.querySelectorAll('.ui-button.secondary').forEach(node=>{const total=calculate(node,true);node.style.setProperty('--control-alpha',Math.max(0,(total-panelAlpha)/(1-panelAlpha)).toFixed(3));});
    calculate(document.getElementById('d2-close'),false);
  }
  // Офис и отметки масштабируются вместе, панель управления остаётся снаружи.
  function layout(){
    if(!opened||frame.hidden)return;
    if(!isField()){fitPanel();return;}
    const header=frame.querySelector('.window-header'),hud=header.querySelector('.hud'),close=document.getElementById('d2-close');
    if(hud){const narrow=mode==='office'&&innerWidth<=620&&innerHeight>innerWidth,move=narrow?header.lastElementChild!==hud:hud.nextElementSibling!==close;if(move){const focus=document.activeElement;narrow?header.append(hud):header.insertBefore(hud,close);if(focus?.isConnected&&focus!==document.body)focus.focus({preventScroll:true});}}
    const game=root.querySelector('.search-review'),controls=root.querySelector('.zoom-controls'),field=root.querySelector('.office-viewport');if(!field)return;
    const box=game.getBoundingClientRect();
    const phoneLayout=handheld();
    if(tall!==(innerHeight>innerWidth)){
      // Попытка и время сохраняются. После поворота показываем общий план.
      zoom=1;panX=panY=0;
      if(mode==="office")pause();else enterField(()=>render('revealed'));
      return;
    }
    const compact=innerWidth<=1200||innerHeight<=680;
    const sideTools=phoneLayout && !tall && mode==='office' && innerWidth>=540;
    game.classList.toggle('side-tools',sideTools);
    const tools=controls.getBoundingClientRect();
    const height=sideTools?box.height:phoneLayout?Math.max(1,box.height-tools.height-8):Math.max(1,Math.min(box.height-tools.height-16,box.width*9/16));
    const width=compact||phoneLayout?Math.min(box.width-(sideTools?tools.width+8:0),height*W/H):Math.min(box.width,height*3);
    const fieldH=compact||phoneLayout?width*H/W:height;
    field.style.width=width+'px';field.style.height=fieldH+'px';
    const scale=Math.min(width/W,fieldH/H),core=root.querySelector('.scene-core');
    core.style.width=W*scale+'px';core.style.height=H*scale+'px';
    // Свободная высота продолжает верхнюю стену: край исходного ковра остаётся у рамки.
    const side=width-W*scale>2,top=fieldH-H*scale>2,image=core.querySelector('.office-image');
    image.style.maskImage=[side?'linear-gradient(to right,transparent,#000 6px,#000 calc(100% - 6px),transparent)':'linear-gradient(#000,#000)',top?'linear-gradient(to bottom,transparent,#000 6px)':'linear-gradient(#000,#000)'].join(',');
    image.style.maskComposite='intersect';
    // Координаты исходной сцены сохраняются; продолжение существует только за её краями.
    const extension=core.querySelector('.office-extension');extension.hidden=compact||phoneLayout;
    extension.style.backgroundImage=extension.hidden?'none':`url("${extensionSrc()}")`;
    if(officeFile!==officeSource()){
      const src=officeSource();
      decode(src).then(()=>{
        if(opened&&image.isConnected&&src===officeSource()){
          officeFile=src;image.src=src;
        }
      }).catch(()=>{}); // При смене разрешения сохраняем уже видимый кадр.
    }
    clampPan();applyZoom();
  }
  function clampPan(){const field=root?.querySelector('.office-viewport');if(!field)return;panX=Math.max(-field.clientWidth*(zoom-1)/2,Math.min(field.clientWidth*(zoom-1)/2,panX));panY=Math.max(-field.clientHeight*(zoom-1)/2,Math.min(field.clientHeight*(zoom-1)/2,panY));}
  function applyZoom(){const world=root.querySelector('.world');if(!world)return;world.style.transform=`translate(${panX}px,${panY}px) scale(${zoom})`;document.getElementById('d2-zoom-out').disabled=zoom===1;document.getElementById('d2-zoom-in').disabled=zoom===3;paintCursor();}
  function changeZoom(delta){zoom=Math.max(1,Math.min(3,zoom+delta));if(zoom===1){panX=0;panY=0;}clampPan();applyZoom();}
  function mark(id,answer){
    const group=root.querySelector(`[data-place="${id}"]`);if(!group)return;root.querySelector('[data-mark-for="'+id+'"]')?.remove();
    const p=places().find(p=>p.id===id),v=Day02Art.variants[p.variant],height=(v.contact-v.y)*p.width/v.w;
    const g=svg('g',{class:'mark','data-mark-for':id}),rx=p.width*.70,ry=height*.67;
    const cx=Math.max(rx+4,Math.min(W-rx-4,p.px)),cy=Math.max(ry+8,Math.min(H-ry-4,p.py-height*.44));
    const seed=Number(id);
    const xy=(x,y)=>`${(cx+x*rx).toFixed(2)} ${(cy+y*ry).toFixed(2)}`;
    // Четыре плавные дуги с общей касательной: непрерывная круглая линия без углов и зерна.
    const bend=((seed%7)-3)*.003;
    const curve=a=>[Math.cos(a)*(1+bend*Math.sin(2*a)),Math.sin(a)*(1+bend*Math.cos(2*a))];
    const tangent=a=>[-Math.sin(a)*(1+bend*Math.sin(2*a))+2*bend*Math.cos(a)*Math.cos(2*a),Math.cos(a)*(1+bend*Math.cos(2*a))-2*bend*Math.sin(a)*Math.sin(2*a)];
    const start=-74*Math.PI/180,step=-282*Math.PI/180/4,k=4/3*Math.tan(step/4);
    let d=`M${xy(...curve(start))}`;
    for(let i=0;i<4;i++){const a=start+i*step,b=a+step,p0=curve(a),p1=curve(b),t0=tangent(a),t1=tangent(b);d+=` C${xy(p0[0]+k*t0[0],p0[1]+k*t0[1])} ${xy(p1[0]-k*t1[0],p1[1]-k*t1[1])} ${xy(...p1)}`;}
    // Отдельная галочка: заметный просвет до обоих концов обводки, как в образце пользователя.
    const check=`M${xy(.58,-1.35)} Q${xy(.82,-1.03)} ${xy(1.02,-.69)} Q${xy(1.27,-1.25)} ${xy(1.59,-1.78)}`;
    g.append(svg('path',{d:answer?d:d+' '+check,class:answer?'answer-outline-under':'found-outline-under'}));
    g.append(svg('path',{d,class:answer?'answer-outline':'found-outline'}));
    if(answer){const text=svg('text',{x:cx+rx*.76,y:cy-ry*.65,'text-anchor':'middle',fill:'#FFF4E3',stroke:'#294A34','stroke-opacity':.65,'stroke-width':.9,'paint-order':'stroke fill','font-family':'Segoe UI,Arial,sans-serif','font-size':14,'font-weight':700});text.textContent='?';g.append(text);}
    else g.append(svg('path',{d:check,class:'found-check-path'}));
    // Обводка находится над всей сценой и не исчезает под маской переднего предмета.
    root.querySelector('.fruit-mark-layer').append(g);
  }
  const occlusionPaths=new Map();let geometryContext=null;
  function occluded(p,x,y){
    if(!p.mask)return false;
    geometryContext=geometryContext||document.createElement('canvas').getContext('2d');
    if(!occlusionPaths.has(p.mask))occlusionPaths.set(p.mask,new Path2D((tall?OfficePortrait.masks:Day02Art.occlusions)[p.mask]));
    return geometryContext.isPointInPath(occlusionPaths.get(p.mask),x,y);
  }
  function hit(x,y,expand=true){
    const core=root.querySelector('.scene-core');if(!core)return null;const box=core.getBoundingClientRect(),sx=box.width/W,sy=box.height/H;
    const candidates=selected.map(id=>places().find(p=>p.id===id)).filter(p=>!occluded(p,(x-box.left)/sx,(y-box.top)/sy)).map(p=>{const v=Day02Art.variants[p.variant],h=(v.contact-v.y)*p.width/v.w,anchor=p.visibleAnchor||[p.px,p.py-h*.47];const cx=box.left+anchor[0]*sx,cy=box.top+anchor[1]*sy;const rx=Math.max(expand?22:0,p.width*sx*(p.mask ? .34 : .55)),ry=Math.max(expand?22:0,h*sy*.5);return {id:p.id,d:((x-cx)/rx)**2+((y-cy)/ry)**2};}).filter(p=>p.d<=1).sort((a,b)=>a.d-b.d);
    return candidates[0]?.id||null;
  }
  function choose(id){if(mode!=='office'||!id||found.has(id))return;settleClock();if(timed&&remaining<=0){render('timeout');return;}found.add(id);mark(id,false);document.getElementById('d2-found').textContent=found.size;root.closest('#day-02').querySelector('.readout').setAttribute('aria-label',`Нашлось ${found.size} из 45`);setStatus(`Мандарин найден. Нашлось ${found.size} из 45`);if(found.size===45)render('success');}
  function highlight(id,pressed=false){root.querySelectorAll('.is-hover,.is-pressed').forEach(n=>n.classList.remove('is-hover','is-pressed'));if(id)root.querySelector(`[data-place="${id}"]`)?.classList.add(pressed?'is-pressed':'is-hover');}
  // Масштабирование в точке касания с сохранением центра между пальцами.
  const fingers=new Map();
  let pinch=null;
  function fingerPair(){
    const [a,b]=[...fingers.values()];
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))};
  }
  function pointerDown(e){
    const field=e.target.closest('.office-viewport');
    if(!field||!isField()||e.button>0||fingers.size>=2)return;
    cursor.shown=false;paintCursor();
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    field.setPointerCapture(e.pointerId);
    if(fingers.size>1){
      drag=null;highlight(null);
      const b=field.getBoundingClientRect();
      pinch={...fingerPair(),zoom,panX,panY,cx:b.x+b.width/2,cy:b.y+b.height/2};
      return;
    }
    drag={x:e.clientX,y:e.clientY,px:panX,py:panY,moved:false,pointer:e.pointerId};
    pressedId=mode==='office'?hit(e.clientX,e.clientY):null;
    highlight(pressedId,true);
  }
  function pointerMove(e){
    if(!isField())return;
    if(fingers.has(e.pointerId))fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch && fingers.size>1){
      const p=fingerPair();
      zoom=Math.max(1,Math.min(3,pinch.zoom*p.d/pinch.d));
      panX=p.x-pinch.cx-(pinch.x-pinch.cx-pinch.panX)*zoom/pinch.zoom;
      panY=p.y-pinch.cy-(pinch.y-pinch.cy-pinch.panY)*zoom/pinch.zoom;
      clampPan();applyZoom();return;
    }
    if(drag && drag.pointer!==e.pointerId)return;
    if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>6){drag.moved=true;highlight(null);}if(drag.moved&&zoom>1){panX=drag.px+dx;panY=drag.py+dy;clampPan();applyZoom();}return;}if(mode==='office'&&e.target.closest('.office-viewport')&&e.pointerType!=='touch'){hoverId=hit(e.clientX,e.clientY,false);highlight(hoverId);}else highlight(null);}
  function pointerUp(e){
    fingers.delete(e.pointerId);
    if(fingers.size<2)pinch=null;
    if(!drag||drag.pointer!==e.pointerId)return;const state=drag;drag=null;highlight(null);if(!state.moved&&mode==='office')choose(hit(e.clientX,e.clientY));pressedId=null;}
  function paintCursor(){const n=root.querySelector('.search-cursor');if(!n)return;n.hidden=!cursor.shown;n.style.left=cursor.x*100+'%';n.style.top=cursor.y*100+'%';}
  function keyDown(e){if(!e.target.closest('.office-viewport')||!isField())return;const field=root.querySelector('.office-viewport');if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();cursor.shown=true;cursor.x=Math.max(0,Math.min(1,cursor.x+(e.key==='ArrowRight'?16:e.key==='ArrowLeft'?-16:0)/field.clientWidth));cursor.y=Math.max(0,Math.min(1,cursor.y+(e.key==='ArrowDown'?16:e.key==='ArrowUp'?-16:0)/field.clientHeight));paintCursor();}else if(e.key==='Enter'||e.key===' '){e.preventDefault();cursor.shown=true;paintCursor();const b=field.getBoundingClientRect();choose(hit(b.left+cursor.x*b.width,b.top+cursor.y*b.height));}else if(['+','=','-','0'].includes(e.key)){e.preventDefault();if(e.key==='0'){zoom=1;panX=panY=0;applyZoom();}else changeZoom(e.key==='-'?-.5:.5);}}
  function begin(){
    selected=Day02PlacePlan.sample();found=new Set();revealed=false;remaining=60000;zoom=1;panX=panY=0;cursor={x:.5,y:.5,shown:false};render(suspended()?'pause':'office');
  }
  function pause(){if(mode==='office'){const active=document.activeElement?.id;gameFocus=active==='d2-close'?'d2-search-field':active||null;render('pause');}}
  async function action(e){
    if(e.target.closest('#d2-timer')){timed=!timed;document.getElementById('d2-timer').setAttribute('aria-checked',String(timed));return;}
    const name=e.target.closest('[data-action]')?.dataset.action;if(!name)return;
    if(name==='download'){downloadPdf();return;}
    if(name==='start'){enterField(begin);return;}
    if(name==='retry-load'){enterField(retryAction||(()=>render('cover')));return;}
    if(name==='pause'){mode==='office'?pause():render('pause');return;}
    if(name==='resume'){enterField(()=>render(suspended()?'pause':'office',{restore:true}));return;}
    if(name==='overview'){changeZoom(-3);return;}
    if(name==='zoomin'||name==='zoomout'){changeZoom(name==='zoomin'?.5:-.5);return;}
    if(name==='confirm'){render('confirm');return;}
    if(name==='reset'||name==='new-cover'){transition++;selected=[];found.clear();revealed=false;remaining=60000;render('cover');return;}
    if(name==='untimed'){enterField(()=>{timed=false;render(suspended()?'pause':'office')});return;}
    if(name==='reveal'){enterField(()=>{revealed=true;render('revealed');setStatus(`Оставшиеся мандарины отмечены. В этой попытке вы нашли ${found.size} из 45`)});return;}
    if(name==='summary'){render('summary');return;}
  }
  // Локальный PDF скачивается без промежуточной карточки и без fetch под file://.
  let pdfPromise=null;
  function loadPdf(){if(window.Day02Pdf)return Promise.resolve(window.Day02Pdf);if(!pdfPromise)pdfPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='js/data/day-02-coloring.js';script.onload=()=>resolve(window.Day02Pdf);script.onerror=()=>{pdfPromise=null;script.remove();reject(new Error('PDF load failed'));};document.head.appendChild(script);});return pdfPromise;}
  async function downloadPdf(){
    const control=document.getElementById('d2-download');if(!control||control.disabled)return;
    const restoreFocus=document.activeElement===control;control.disabled=true;
    try{
      const data=await loadPdf(),binary=atob(data.base64),bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
      const url=URL.createObjectURL(new Blob([bytes],{type:data.type})),a=document.createElement('a');
      a.href=url;a.download=data.name;a.hidden=true;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      const copy=root.querySelector('.screen-copy p[data-before-download-error]');
      if(copy){copy.textContent=copy.dataset.beforeDownloadError;delete copy.dataset.beforeDownloadError;}
      setStatus('Файл передан браузеру для скачивания');
    }catch{
      const message='Не получилось скачать раскраску. Попробуйте ещё раз',copy=root.querySelector('.screen-copy p');
      if(copy){if(!copy.dataset.beforeDownloadError)copy.dataset.beforeDownloadError=copy.textContent;copy.textContent=message;fitPanel();}
      setStatus(message);
    }finally{control.disabled=false;if(restoreFocus&&control.isConnected&&!frame.inert&&[document.body,frame].includes(document.activeElement))control.focus({preventScroll:true});}
  }
  let scormTarget=null;
  async function preview(screen){
    scormTarget=screen;
    const token=++transition;
    let target=screen==='fit-timeout'?'timeout':screen==='gift'?'cover':screen;
    if(['office','pause','success','timeout','revealed','summary','confirm'].includes(target)){
      if(['office','revealed'].includes(target)){
        if(!ready||officeFile!==officeSource())render('loading');
        try{await loadAssets();}catch{if(token===transition){retryAction=()=>preview(target);render('error')}return;}
      }
      if(token!==transition)return;
      if(!selected.length)selected=Day02PlacePlan.sample();
      const shown=new URLSearchParams(location.search).has('test')?new URLSearchParams(location.search).get('found'):null;
      if(shown!==null)found=new Set(selected.slice(0,Math.max(0,Math.min(45,Number(shown)||0))));
      if(target==='success')found=new Set(selected);
      if(target==='timeout'||target==='revealed'||target==='summary')remaining=0;
      if(target==='revealed'||target==='summary')revealed=true;
    }
    if(target==='office'&&suspended())target='pause';
    render(target||'cover');scormTarget=null;
  }
  // Общий реестр владеет маршрутом и возвратом фокуса; день — только своим содержимым.
  function open(options){
    context=options;
    if(!frame){frame=document.getElementById('day-02-template').content.firstElementChild.cloneNode(true);dayWindow.append(frame);root=frame.querySelector('#d2-activity-root');}
    frame.hidden=false;dayWindow.dataset.activity='day-02';dayWindow.setAttribute('aria-labelledby','d2-window-title');
    if(opened){layout();return;}
    opened=true;controller?.abort();controller=new AbortController();const signal=controller.signal;
    frame.addEventListener('click',action,{signal});
    frame.querySelector('#d2-close').addEventListener('click',()=>context.close(),{signal});
    root.addEventListener('pointerdown',pointerDown,{signal});root.addEventListener('pointermove',pointerMove,{signal});root.addEventListener('pointerup',pointerUp,{signal});
    root.addEventListener('pointerleave',()=>{if(!drag)highlight(null);},{signal});root.addEventListener('pointercancel',()=>{drag=null;pinch=null;fingers.clear();highlight(null);},{signal});root.addEventListener('keydown',keyDown,{signal});
    window.addEventListener('resize',()=>requestAnimationFrame(layout),{signal});window.addEventListener('blur',()=>{if(opened)pause();},{signal});
    // Одна пространственная точка Tab в поле; остальные окна используют прежний общий порядок.
    dayWindow.addEventListener('keydown',event=>{if(event.key!=='Tab'||suspended())return;const controls=[...frame.querySelectorAll('button,a[href],input,.office-viewport')].filter(n=>!n.disabled&&n.getClientRects().length);if(!controls.length)return;event.preventDefault();event.stopPropagation();const at=controls.indexOf(document.activeElement),next=at<0?(event.shiftKey?controls.length-1:0):(at+(event.shiftKey?-1:1)+controls.length)%controls.length;controls[next].focus({preventScroll:true});},{signal});
    observer?.disconnect();observer=new ResizeObserver(layout);observer.observe(root);
    const next=closedScreen||(selected.length?(['office','confirm'].includes(mode)?'pause':mode):'cover');preview(next);
    if(next==="cover"&&!RoomMedia.modest())loadAssets().catch(()=>{});
  }
  function close(){
    if(!opened)return;
    closedScreen=['office','confirm'].includes(mode)?'pause':['loading','error'].includes(mode)?(selected.length?(revealed?'revealed':'pause'):'cover'):mode;
    retryAction=null;
    gameFocus=document.activeElement?.id||gameFocus;transition++;stopClock();
    if(mode==='office'||mode==='confirm')mode='pause';
    opened=false;controller?.abort();observer?.disconnect();drag=null;frame.hidden=true;
    delete dayWindow.dataset.activity;dayWindow.setAttribute('aria-labelledby','day-title');
  }
  const api={
    scormSnapshot(){settleClock();return{mode:scormTarget||(opened?mode:closedScreen||mode),timed,selected:[...selected],found:[...found],revealed,remaining,zoom,panX,panY};},
    scormRestore(value){
      const ids=new Set(places().map(place=>place.id));
      if(!Array.isArray(value.selected)||![0,45].includes(value.selected.length)||value.selected.some(id=>!ids.has(id))||new Set(value.selected).size!==value.selected.length)return;
      if(!Array.isArray(value.found)||value.found.some(id=>!value.selected.includes(id)))return;
      selected=value.selected.slice();found=new Set(value.found);timed=value.timed!==false;revealed=value.revealed===true;
      remaining=Math.max(0,Math.min(60000,Number(value.remaining)||0));
      zoom=Math.max(1,Math.min(3,Number(value.zoom)||1));panX=Number(value.panX)||0;panY=Number(value.panY)||0;
      const allowed=['cover','pause','success','timeout','revealed','summary'];
      mode=['office','confirm'].includes(value.mode)?'pause':allowed.includes(value.mode)?value.mode:'cover';
      closedScreen=mode;
    },
    open,pause(){if(opened)pause();},close,restart(){transition++;stopClock();selected=[];found.clear();remaining=60000;if(opened)render('cover');else{mode='cover';closedScreen='cover';}},
    snapshot:()=>({opened,mode,timed,zoom,panX,panY,remaining,found:found.size,ids:[...selected],foundIds:[...found],objects:opened&&isField()?selected.length:0,revealed,ready,activeTarget:45,totalPlaces:60})};
  if(new URLSearchParams(location.search).has('test'))api.show=preview;
  AdventActivities.register('day-02',api);window.MandarinGame=api;
})();


;
/* js/data/day-03-gallery.js */
"use strict";
// Проверенные самостоятельные файлы галереи и набор из тех же семи JPG.
window.Day03GalleryData={
  "items": [
    {
      "id": "B01",
      "title": "Тихий декабрьский вечер",
      "filename": "01-dekabrskiy-vecher.jpg",
      "file": "assets/downloads/day-03/01-dekabrskiy-vecher.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 518506,
      "sha256": "9cff44a41811702d9637a0e6085f13d43318226609beac234f526379e65e1895",
      "status": "ready"
    },
    {
      "id": "B02",
      "title": "Лес из зимней сказки",
      "filename": "02-zimnyaya-skazka.jpg",
      "file": "assets/downloads/day-03/02-zimnyaya-skazka.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 770967,
      "sha256": "98b4e4278086f09009b7aad2c3e805ba9314d81dc0ee64206fabddbba70f39d7",
      "status": "ready"
    },
    {
      "id": "B03",
      "title": "Праздник без лишнего",
      "filename": "03-bez-lishnego.jpg",
      "file": "assets/downloads/day-03/03-bez-lishnego.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 352812,
      "sha256": "383436de1ab2ea740cce73cfd8fb74cad17d492f99219bcf2ae88f0d6f34d0a1",
      "status": "ready"
    },
    {
      "id": "B04",
      "title": "Мандариновый резерв",
      "filename": "04-mandarinovyy-rezerv.jpg",
      "file": "assets/downloads/day-03/04-mandarinovyy-rezerv.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 633166,
      "sha256": "94243c4c7b3d65ee80d100488fbe3b5f33c4f256c30419049ad8617a3dfa4ddc",
      "status": "ready"
    },
    {
      "id": "B05",
      "title": "Бумажная зима",
      "filename": "05-bumazhnaya-zima.jpg",
      "file": "assets/downloads/day-03/05-bumazhnaya-zima.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 503011,
      "sha256": "afba6803441f65962864c4aedf5cb9df5d950bc514a27d523a313f88704c95d2",
      "status": "ready"
    },
    {
      "id": "B06",
      "title": "Зима на открытке",
      "filename": "06-zima-na-otkrytke.jpg",
      "file": "assets/downloads/day-03/06-zima-na-otkrytke.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 730187,
      "sha256": "f87fc04ecafa3978cac8d94f3e13ec89415244ccc674b9cbfd3b91661e2e89e3",
      "status": "ready"
    },
    {
      "id": "B07",
      "title": "Пластилиновый праздник",
      "filename": "07-plastilinovyy-prazdnik.jpg",
      "file": "assets/downloads/day-03/07-plastilinovyy-prazdnik.jpg",
      "width": 1920,
      "height": 1080,
      "bytes": 503399,
      "sha256": "7ba03c60b8a6150c78fcc0a4a0f8c68930af3b141f3d8f7820bfdbb7443a2490",
      "status": "ready"
    }
  ],
  "archive": {
    "filename": "novogodnie-fony-7.zip",
    "file": "assets/downloads/day-03/novogodnie-fony-7.zip",
    "bytes": 4012932,
    "sha256": "8661cccc87459358d684a26c2a662a9bb1dfd9709ebf5af0b3c0ae4c48d0ce98",
    "status": "ready"
  }
};

;
/* js/activities/day-03.js */
"use strict";
// Подарок дня 3: просмотр и скачивание без камеры, редактора и игровых условий.
(() => {
  let context = null,
    root = null,
    panel = null,
    observer = null;
  let activeIndex = 0,
    wantedIndex = 0,
    revision = 0,
    paused = false;
  let visibleLayer = 0,
    pointer = null;
  const cache = new Map();
  let downloadBundle = null,
    lifetime = 0,
    downloadBusy = false;
  const warm =
    "Сделаем декабрьские будни чуть приятнее. Вот семь новогодних фонов, чтобы добавить праздничной атмосферы вашим созвонам";
  const items = () => Day03GalleryData.items;

  function element(tag, cls, text) {
    const node = document.createElement(tag);
    node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function nav(direction, label) {
    const node = element("button", "ui-button secondary day03-gallery-nav");
    node.type = "button";
    node.dataset.direction = String(direction);
    node.setAttribute("aria-label", label);
    node.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
      (direction < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8") +
      '"/></svg>';
    return node;
  }
  function load(index) {
    if (!cache.has(index))
      cache.set(
        index,
        new Promise((resolve, reject) => {
          const image = new Image();
          image.decoding = "async";
          image.onload = () => resolve(image);
          image.onerror = () => {
            cache.delete(index);
            reject(Error("image"));
          };
          const original=items()[index].file,src=RoomMedia.sceneFile(original);
          const failed=image.onerror;
          if(src!==original)image.onerror=()=>{image.onerror=failed;image.src=original};
          image.src=src;
        }),
      );
    return cache.get(index);
  }
  // Поле и UI имеют отдельные размеры; картинка всегда вписана целиком.
  function fit() {
    if (!root) return;
    const app = document.getElementById("app").getBoundingClientRect();
    const compact = app.width <= 1200 || app.height <= 680;
    root.dataset.compact = String(compact);
    const stage = root.querySelector(".day03-gallery-stage");
    const frame = root.querySelector(".day03-gallery-frame");
    const bounds = stage.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const gap = parseFloat(getComputedStyle(stage).gap) || 0;
    const availableWidth = Math.max(0, bounds.width - 96 - 2 * gap);
    const width = Math.max(
      0,
      Math.min(availableWidth, (bounds.height * 16) / 9),
    );
    frame.style.width = width + "px";
    frame.style.height = (width * 9) / 16 + "px";
    const side = Math.max(0, (bounds.width - width) / 2);
    root.style.setProperty("--gallery-side", compact ? "0px" : side + "px");
  }
  function metadata(index, ready) {
    if (!root) return;
    const item = items()[index];
    root.querySelector(".day03-gallery-name").textContent = item.title;
    root.querySelector(".day03-gallery-count").textContent =
      index + 1 + " из " + items().length;
    const download = root.querySelector('[data-download="one"]');
    download.setAttribute("aria-disabled", String(!ready));
    download.tabIndex = ready ? 0 : -1;
    if (ready) {
      download.href = item.file;
      download.download = item.filename;
    } else {
      download.removeAttribute("href");
      download.removeAttribute("download");
    }
    root.querySelector(".day03-gallery-announcer").textContent =
      index + 1 + " из " + items().length + ". " + item.title;
    fit();
  }
  async function show(index, initial = false) {
    wantedIndex = (index + items().length) % items().length;
    const target = wantedIndex,
      token = ++revision;
    if (!root || paused) return;
    const frame = root.querySelector(".day03-gallery-frame");
    frame.setAttribute("aria-busy", "true");
    try {
      const loaded = await load(target);
      if (!root || paused || token !== revision) return;
      const layers = [...root.querySelectorAll(".day03-gallery-image")];
      const next = initial ? visibleLayer : 1 - visibleLayer;
      layers[next].src = loaded.src;
      layers[next].alt = items()[target].title;
      await layers[next].decode();
      if (!root || paused || token !== revision) return;
      layers[next].classList.add("is-shown");
      layers[next].setAttribute("aria-hidden", "false");
      if (next !== visibleLayer)
        layers[visibleLayer].classList.remove("is-shown");
      if (next !== visibleLayer)
        layers[visibleLayer].setAttribute("aria-hidden", "true");
      visibleLayer = next;
      activeIndex = target;
      if(!RoomMedia.modest()&&!document.hidden&&target+1<items().length)load(target+1).catch(()=>{});
      frame.dataset.state = "ready";
      frame.setAttribute("aria-busy", "false");
      root.querySelector(".day03-gallery-message").hidden = true;
      metadata(target, true);
    } catch (error) {
      if (!root || paused || token !== revision) return;
      activeIndex = target;
      frame.dataset.state = "error";
      frame.setAttribute("aria-busy", "false");
      const message = root.querySelector(".day03-gallery-message");
      message.textContent = "Не удалось открыть фон. Перелистните галерею.";
      message.hidden = false;
      metadata(target, false);
    }
  }
  function step(direction) {
    show(wantedIndex + direction);
  }
  // Локальные file:// ссылки могут открываться вместо сохранения. Выдаём точные байты через Blob.
  function bytesForDownload() {
    if (!downloadBundle)
      downloadBundle = new Promise((resolve, reject) => {
        const finish = () => {
          try {
            const data = window.Day03DownloadData;
            const raw = atob(data.archiveBase64),
              bytes = new Uint8Array(raw.length);
            for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
            resolve({
              blob: new Blob([bytes], { type: "application/zip" }),
              entries: data.entries,
            });
          } catch (error) {
            downloadBundle = null;
            reject(error);
          }
        };
        if (window.Day03DownloadData) {
          finish();
          return;
        }
        const script = document.createElement("script");
        script.src = "js/data/day-03-downloads.js";
        script.onload = finish;
        script.onerror = () => {
          script.remove();
          downloadBundle = null;
          reject(Error("download"));
        };
        document.head.append(script);
      });
    return downloadBundle;
  }
  async function downloadFile(kind) {
    if (!root || downloadBusy) return;
    const token = lifetime,
      item = items()[activeIndex];
    downloadBusy = true;
    root
      .querySelectorAll("[data-download]")
      .forEach((node) => node.setAttribute("aria-busy", "true"));
    const frame = root.querySelector(".day03-gallery-frame");
    if (frame.dataset.state === "download-error") {
      frame.dataset.state = "ready";
      root.querySelector(".day03-gallery-message").hidden = true;
    }
    try {
      const bundle = await bytesForDownload();
      if (!root || token !== lifetime) return;
      let blob = bundle.blob,
        filename = Day03GalleryData.archive.filename;
      if (kind === "one") {
        const entry = bundle.entries[item.filename];
        if (!entry) throw Error("download");
        blob = bundle.blob.slice(
          entry.offset,
          entry.offset + entry.length,
          "image/jpeg",
        );
        filename = item.filename;
      }
      const url = URL.createObjectURL(blob),
        link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      root.querySelector(".day03-gallery-announcer").textContent =
        "Файл передан браузеру для скачивания";
    } catch (error) {
      if (!root || token !== lifetime) return;
      frame.dataset.state = "download-error";
      const message = root.querySelector(".day03-gallery-message");
      message.textContent = "Не удалось скачать файл. Повторите попытку.";
      message.hidden = false;
    } finally {
      if (token === lifetime) {
        downloadBusy = false;
        root
          ?.querySelectorAll("[data-download]")
          .forEach((node) => node.setAttribute("aria-busy", "false"));
      }
    }
  }
  function keyboard(event) {
    if (
      !root ||
      paused ||
      document.getElementById("app").inert ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    )
      return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") show(0);
    else if (event.key === "End") show(items().length - 1);
    else step(event.key === "ArrowLeft" ? -1 : 1);
  }
  // Касание листает только изображение; вертикальный жест и отмена ничего не меняют.
  function startSwipe(event) {
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function finishSwipe(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x,
      dy = event.clientY - pointer.y;
    pointer = null;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.5)
      step(dx < 0 ? 1 : -1);
  }
  function build(value) {
    lifetime++;
    context = value;
    panel = document.getElementById("day-window");
    document.getElementById("day-title").textContent = value.day.title;
    root = element("section", "day03-gallery");
    root.setAttribute("aria-label", "Галерея новогодних фонов");
    const intro = element("p", "day03-gallery-intro", warm);
    const stage = element("div", "day03-gallery-stage");
    const frame = element("div", "day03-gallery-frame");
    frame.dataset.state = "loading";
    const first = element("img", "day03-gallery-image"),
      second = element("img", "day03-gallery-image");
    for (const image of [first, second]) {
      image.draggable = false;
      image.decoding = "async";
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
    }
    const message = element("p", "day03-gallery-message", "Открываем фон…");
    frame.append(first, second, message);
    frame.addEventListener("pointerdown", startSwipe);
    frame.addEventListener("pointerup", finishSwipe);
    frame.addEventListener("pointercancel", () => {
      pointer = null;
    });
    stage.append(nav(-1, "Предыдущий фон"), frame, nav(1, "Следующий фон"));
    const info = element("div", "day03-gallery-info");
    info.append(
      element("p", "day03-gallery-name"),
      element("p", "day03-gallery-count"),
    );
    const actions = element("div", "day03-gallery-actions");
    const one = element("a", "ui-button", "Скачать фон");
    one.dataset.download = "one";
    one.setAttribute("aria-disabled", "true");
    one.tabIndex = -1;
    const all = element("a", "ui-button text", "Скачать все семь");
    all.href = Day03GalleryData.archive.file;
    all.download = Day03GalleryData.archive.filename;
    all.dataset.download = "all";
    actions.append(one, all);
    const announcer = element("p", "sr-only day03-gallery-announcer");
    announcer.setAttribute("role", "status");
    announcer.setAttribute("aria-live", "polite");
    root.append(intro, stage, info, actions, announcer);
    value.root.replaceChildren(root);
    root.addEventListener("click", (event) => {
      const direction =
        event.target.closest("[data-direction]")?.dataset.direction;
      if (direction) {
        step(Number(direction));
        return;
      }
      const download = event.target.closest("[data-download]");
      if (download) {
        event.preventDefault();
        if (download.getAttribute("aria-disabled") !== "true")
          downloadFile(download.dataset.download);
      }
    });
    panel.addEventListener("keydown", keyboard);
    observer = new ResizeObserver(fit);
    observer.observe(root);
    observer.observe(stage);
    observer.observe(document.getElementById("app"));
    fit();
    visibleLayer = 0;
    metadata(activeIndex, false);
    show(activeIndex, true);
  }
  const module = {
    scormSnapshot: () => ({ index: activeIndex }),
    scormRestore(value) { if (Number.isInteger(value.index) && value.index >= 0 && value.index < items().length) activeIndex = wantedIndex = value.index; },
    open(value) {
      if (value.resume && root) {
        paused = false;
        fit();
        if (
          root
            .querySelector(".day03-gallery-frame")
            .getAttribute("aria-busy") === "true"
        )
          show(wantedIndex);
        return;
      }
      paused = false;
      wantedIndex = activeIndex;
      build(value);
    },
    pause() {
      paused = true;
      pointer = null;
      revision++;
    },
    close() {
      lifetime++;
      downloadBusy = false;
      revision++;
      paused = true;
      pointer = null;
      observer?.disconnect();
      panel?.removeEventListener("keydown", keyboard);
      root?.remove();
      root = null;
      context = null;
      panel = null;
    },
    restart() {
      activeIndex = 0;
      wantedIndex = 0;
      paused = false;
      if (root) show(0);
    },
  };
  AdventActivities.register("day-03", module);
  window.Day03GalleryReview = {
    snapshot: () => ({
      index: activeIndex,
      wantedIndex,
      paused,
      open: !!root,
      state: root?.querySelector(".day03-gallery-frame").dataset.state,
      compact: root?.dataset.compact,
      count: items().length,
    }),
    show: (index) => show(index),
  };
})();

;
/* js/data/day-05-gallery.js */
"use strict";
// Пять согласованных снежинок и готовые PDF; ресурсы загружаются по входу/действию.
window.Day05GalleryData = {
  "items": [
    {
      "id": "SF05",
      "title": "Классическая",
      "image": "assets/images/day-05/SF05-blue.svg",      "filename": "01-klassicheskaya.pdf",
      "sha256": "4bb971459565cd17fba0bcfec9a66db471eaf8fa90935f71d1a2dc169bab5fdf",
      "bytes": 108297,
      "status": "ready"
    },
    {
      "id": "SF04",
      "title": "Звёздная",
      "image": "assets/images/day-05/SF04-blue.svg",      "filename": "02-zvezdnaya.pdf",
      "sha256": "46010b7abd188a8778fd04aabfda3064c0632f9f2e50c03aafd891e6d507d743",
      "bytes": 83646,
      "status": "ready"
    },
    {
      "id": "SF03",
      "title": "Острые лучи",
      "image": "assets/images/day-05/SF03-blue.svg",      "filename": "03-ostrye-luchi.pdf",
      "sha256": "cbc41358b2e9efd96cd53ed6d4d7ad04326ecf6a9437a231b2fc7dc096e3f2f6",
      "bytes": 92507,
      "status": "ready"
    },
    {
      "id": "SF02",
      "title": "Лотос",
      "image": "assets/images/day-05/SF02-blue.svg",      "filename": "04-lotos.pdf",
      "sha256": "347e72de3cbb80f9f48fd7965e5676fde8de6104edeaaf03104dc160f34ef62c",
      "bytes": 97083,
      "status": "ready"
    },
    {
      "id": "SF01",
      "title": "Сердечки",
      "image": "assets/images/day-05/SF01-blue.svg",      "filename": "05-serdechki.pdf",
      "sha256": "f9832b440ca2d57119279f99534d2e04630e29590c792af0689ec3f5f51181fc",
      "bytes": 93543,
      "status": "ready"
    }
  ],
  "bundle": {
    "filename": "vse-trafarety-snezhinok-A4.pdf",    "sha256": "ac5188ed4a145414da164c95306366e4af7682d48282d415d7d235e50ddcfd11",
    "bytes": 471902,
    "status": "ready"
  }
};

;
/* js/activities/day-05.js */
"use strict";
// День5: согласованная галерея и готовые трафареты в общей оболочке адвента.
(() => {
  const copy = {
    title: "Снежинки своими руками",
    intro: "Немного бумаги, ножницы — и дома станет чуть праздничнее.",
    imageError: "Не удалось открыть снежинку",
    downloadError: "Не удалось скачать файл",
  };
  const items = () => Day05GalleryData.items;
  const cache = new Map();
  let context = null;
  let root = null;
  let panel = null;
  let observer = null;
  let current = 0;
  let displayed = -1;
  let wanted = 0;
  let revision = 0;
  let lifetime = 0;
  let paused = true;
  let downloadData = null;
  let downloadBusy = false;
  let messageFrame = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function navigation(direction, label) {
    const plate = element("div", "ui-glass day05-nav-plate " + (direction < 0 ? "day05-prev" : "day05-next"));
    const button = element("button", "ui-icon-action day05-nav");
    button.type = "button";
    button.dataset.direction = String(direction);
    button.setAttribute("aria-label", label);
    const path = direction < 0 ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8";
    button.innerHTML = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
    plate.append(button);
    return plate;
  }

  // Общий профиль выбирается по доступному viewport, не по масштабу комнаты.
  function fit() {
    if (!root) return;
    const bounds = document.getElementById("app").getBoundingClientRect();
    const compact = bounds.width <= 1200 || bounds.height <= 680;
    const profile = compact ? "mobile" : "desktop";
    if (panel.dataset.uiProfile !== profile) panel.dataset.uiProfile = profile;
    if (root.dataset.compact !== String(compact)) root.dataset.compact = String(compact);
    cancelAnimationFrame(messageFrame);
    messageFrame = requestAnimationFrame(() => {
      centerMessage();
      centerButtonLabels();
    });
  }

  // Центрируется вся видимая надпись, включая подчёркивание; контур кнопки не сдвигается.
  function centerButtonLabels() {
    if (!root) return;
    const canvas = document.createElement("canvas").getContext("2d");
    root.querySelectorAll(".ui-button-label").forEach(label => {
      label.style.transform = "none";
      const style = getComputedStyle(label);
      canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const range = document.createRange();
      range.selectNodeContents(label);
      const glyph = range.getBoundingClientRect();
      const metrics = canvas.measureText(label.textContent);
      const baseline = glyph.y + metrics.fontBoundingBoxAscent;
      const buttonStyle = getComputedStyle(label.parentElement);
      let descent = metrics.actualBoundingBoxDescent;
      if (buttonStyle.textDecorationLine.includes("underline")) {
        const offset = parseFloat(buttonStyle.textUnderlineOffset) || 0;
        const declaredThickness = parseFloat(buttonStyle.textDecorationThickness);
        const thickness = Number.isFinite(declaredThickness) ? declaredThickness : parseFloat(style.fontSize) / 14;
        descent = Math.max(descent, offset + thickness);
      }
      const middle = baseline + (descent - metrics.actualBoundingBoxAscent) / 2;
      const button = label.parentElement.getBoundingClientRect();
      label.style.transform = `translateY(${button.y + button.height / 2 - middle}px)`;
    });
  }

  // Равенство видимых полей нового сообщения после реального переноса строк.
  function centerMessage() {
    if (!root) return;
    const message = root.querySelector(".day05-message");
    const textNode = root.querySelector(".day05-message-text");
    if (message.hidden || !textNode.firstChild || !message.getClientRects().length) return;
    textNode.style.transform = "none";
    const style = getComputedStyle(textNode);
    const canvas = document.createElement("canvas").getContext("2d");
    canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const lines = new Map();
    for (const word of textNode.textContent.matchAll(/\S+/g)) {
      const range = document.createRange();
      range.setStart(textNode.firstChild, word.index);
      range.setEnd(textNode.firstChild, word.index + word[0].length);
      const bounds = range.getBoundingClientRect();
      const key = Math.round(bounds.y * 10);
      if (!lines.has(key)) lines.set(key, { y: bounds.y, words: [] });
      lines.get(key).words.push(word[0]);
    }
    const edges = [...lines.values()].map(line => {
      const metrics = canvas.measureText(line.words.join(" "));
      const baseline = line.y + metrics.fontBoundingBoxAscent;
      return { top: baseline - metrics.actualBoundingBoxAscent, bottom: baseline + metrics.actualBoundingBoxDescent };
    });
    const top = Math.min(...edges.map(edge => edge.top));
    const bottom = Math.max(...edges.map(edge => edge.bottom));
    const bounds = message.getBoundingClientRect();
    const offset = bounds.y + (bounds.height - 1) / 2 - (top + bottom) / 2;
    textNode.style.transform = `translateY(${offset}px)`;
  }

  function announce(text) {
    if (root) root.querySelector(".day05-announcer").textContent = text;
  }

  function metadata(index) {
    const item = items()[index];
    root.querySelector(".day05-name").textContent = item.title;
    root.querySelector(".day05-count").textContent = index + 1 + " из " + items().length;
  }

  function error(kind) {
    if (!root) return;
    root.dataset.state = kind;
    const message = root.querySelector(".day05-message");
    const text = kind === "image-error" ? copy.imageError : copy.downloadError;
    root.querySelector(".day05-message-text").textContent = text;
    message.hidden = false;
    root.querySelector(".day05-flake").hidden = true;
    announce(text);
    centerMessage();
  }

  function clearError() {
    root.dataset.state = "ready";
    root.querySelector(".day05-message").hidden = true;
    root.querySelector(".day05-flake").hidden = false;
  }

  function load(index) {
    if (!cache.has(index)) {
      cache.set(index, new Promise((resolve, reject) => {
        const image = new Image();
        image.decoding = "async";
        image.onload = () => resolve(image);
        image.onerror = () => {
          cache.delete(index);
          reject(new Error("snowflake-image"));
        };
        image.src = items()[index].image;
      }));
    }
    return cache.get(index);
  }

  async function show(index) {
    wanted = (index + items().length) % items().length;
    const target = wanted;
    const token = ++revision;
    if (!root || paused) return;
    const field = root.querySelector(".day05-flake-area");
    field.setAttribute("aria-busy", "true");
    try {
      const prepared = await load(target);
      if (!root || paused || token !== revision) return;
      current = target;
      if(!RoomMedia.modest()&&!document.hidden&&target+1<items().length)load(target+1).catch(()=>{});
      const image = root.querySelector(".day05-flake");
      image.src = prepared.src;
      displayed = target;
      image.alt = items()[target].title + ", голубая бумажная снежинка";
      metadata(target);
      clearError();
      announce(items()[target].title + ". " + (target + 1) + " из " + items().length);
    } catch (failure) {
      if (!root || paused || token !== revision) return;
      current = target;
      metadata(target);
      error("image-error");
    } finally {
      if (root && token === revision) field.setAttribute("aria-busy", "false");
    }
  }

  // PDF-байты запрашиваются только по действию; схемаfile:// не требует fetch/сервера.
  function bytes() {
    if (!downloadData) {
      downloadData = new Promise((resolve, reject) => {
        if (window.Day05DownloadBytes) {
          resolve(window.Day05DownloadBytes);
          return;
        }
        const script = document.createElement("script");
        script.src = "js/data/day-05-downloads.js";
        script.onload = () => resolve(window.Day05DownloadBytes);
        script.onerror = () => {
          script.remove();
          downloadData = null;
          reject(new Error("snowflake-pdf-data"));
        };
        document.head.append(script);
      });
    }
    return downloadData;
  }

  async function download(kind) {
    if (!root || paused || downloadBusy) return;
    downloadBusy = true;
    const token = lifetime;
    const item = items()[current];
    const key = kind === "all" ? "all" : item.id;
    root.querySelectorAll("[data-download]").forEach(node => node.setAttribute("aria-busy", "true"));
    try {
      const files = await bytes();
      if (!root || token !== lifetime) return;
      const raw = atob(files[key]);
      if (!raw.startsWith("%PDF-")) throw new Error("snowflake-pdf-invalid");
      const array = Uint8Array.from(raw, char => char.charCodeAt(0));
      const blob = new Blob([array], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = kind === "all" ? Day05GalleryData.bundle.filename : item.filename;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      // Скачивание не подменяет отсутствующее превью предыдущей снежинкой.
      if (displayed === current) clearError();
      else error("image-error");
      announce("Файл передан браузеру для скачивания");
    } catch (failure) {
      if (root && token === lifetime) error("download-error");
    } finally {
      if (token === lifetime) {
        downloadBusy = false;
        root?.querySelectorAll("[data-download]").forEach(node => node.removeAttribute("aria-busy"));
      }
    }
  }

  function keyboard(event) {
    if (!root || paused || document.getElementById("app").inert || event.ctrlKey || event.metaKey || event.altKey) return;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") show(0);
    else if (event.key === "End") show(items().length - 1);
    else show(wanted + (event.key === "ArrowLeft" ? -1 : 1));
  }

  function build(value) {
    lifetime++;
    context = value;
    panel = document.getElementById("day-window");
    panel.classList.add("ui-kit-profile");
    document.getElementById("day-title").textContent = copy.title;
    root = element("section", "day05-gallery");
    displayed = -1;
    root.setAttribute("aria-label", "Галерея трафаретов снежинок");
    const intro = element("p", "ui-body day05-intro", copy.intro);
    const illustration = element("div", "day05-illustration");
    const field = element("div", "day05-flake-area");
    const image = element("img", "day05-flake");
    image.draggable = false;
    image.decoding = "async";
    image.alt = "";
    const message = element("p", "ui-glass ui-body day05-message");
    message.hidden = true;
    message.append(element("span", "day05-message-text"));
    field.append(image, message);
    AdventSwipe(field, direction => show(wanted + direction));
    const dock = element("aside", "ui-glass day05-dock");
    const info = element("div", "day05-info");
    info.append(element("p", "ui-body day05-name"), element("p", "ui-caption day05-count"));
    const actions = element("div", "day05-actions");
    for (const [kind, text, type] of [["one", "Скачать трафарет", ""], ["all", "Скачать все трафареты", " text"]]) {
      const button = element("button", "ui-button" + type, text);
      button.replaceChildren(element("span", "ui-button-label", text));
      button.type = "button";
      button.dataset.download = kind;
      actions.append(button);
    }
    dock.append(info, actions);
    illustration.append(field, navigation(-1, "Предыдущая снежинка"), navigation(1, "Следующая снежинка"), dock);
    const status = element("p", "sr-only day05-announcer");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    root.append(intro, illustration, status);
    value.root.replaceChildren(root);
    root.addEventListener("click", event => {
      if (paused || document.getElementById("app").inert) return;
      const direction = event.target.closest("[data-direction]")?.dataset.direction;
      if (direction) show(wanted + Number(direction));
      const kind = event.target.closest("[data-download]")?.dataset.download;
      if (kind) download(kind);
    });
    panel.addEventListener("keydown", keyboard);
    observer = new ResizeObserver(fit);
    observer.observe(root);
    observer.observe(document.getElementById("app"));
    fit();
    metadata(current);
    show(current);
  }

  // Общий реестр владеет входом, паузой/поворотом и выходом. Выбор живёт в памяти вкладки.
  AdventActivities.register("day-05", {
    scormSnapshot: () => ({ index: current }),
    scormRestore(value) { if (Number.isInteger(value.index) && value.index >= 0 && value.index < items().length) current = wanted = value.index; },
    open(value) {
      paused = false;
      if (value.resume && root) {
        fit();
        if (root.querySelector(".day05-flake-area").getAttribute("aria-busy") === "true") show(wanted);
        return;
      }
      wanted = current;
      build(value);
    },
    pause() {
      paused = true;
      revision++;
    },
    close() {
      lifetime++;
      revision++;
      paused = true;
      downloadBusy = false;
      observer?.disconnect();
      observer = null;
      cancelAnimationFrame(messageFrame);
      panel?.removeEventListener("keydown", keyboard);
      panel?.classList.remove("ui-kit-profile");
      if (panel) delete panel.dataset.uiProfile;
      root?.remove();
      root = null;
      panel = null;
      context = null;
    },
    restart() {
      current = 0;
      wanted = 0;
      if (root) show(0);
    },
  });

  window.Day05Review = {
    snapshot: () => ({ open: !!root, index: current, wanted, id: items()[current].id, paused, state: root?.dataset.state, compact: root?.dataset.compact, lifetime }),
    show: id => {
      const index = items().findIndex(item => item.id === id);
      if (index >= 0) return show(index);
    },
    error,
  };
})();

;
/* js/data/day-04-questions.js */
// Банк дня4 с ручными правками пользователя; ID и правильные ответы сохранены.
window.Day04Questions = [
  {
    "truth": true,
    "explanation": "В Финляндии по старинному поверью с наступлением темноты в рождественской сауне мылись духи предков, поэтому люди старались закончить парение засветло.",
    "statement": "В Финляндии рождественскую сауну посещали до темноты, чтобы ночью уступить её духам предков.",
    "id": "T03",
    "title": "Финская сауна"
  },
  {
    "truth": true,
    "explanation": "Считается, что такая прогулка привлечёт путешествия в наступающем году.",
    "statement": "В Колумбии в новогоднюю ночь выходят гулять с чемоданом.",
    "id": "T05",
    "title": "Чемодан в Колумбии"
  },
  {
    "truth": true,
    "explanation": "Двенадцать виноградин едят под бой часов, желая удачи в каждом месяце наступающего года.",
    "statement": "В Испании Новый год встречают с двенадцатью виноградинами — по одной на каждый удар часов в полночь.",
    "id": "quiz-06-01",
    "title": "Двенадцать виноградин"
  },
  {
    "truth": true,
    "explanation": "Пирог делят между участниками праздника. По поверью, кусочек с монеткой приносит удачу на весь год.",
    "statement": "В Греции в новогоднем пироге василопита прячут монетку на удачу.",
    "id": "d4-vasilopita",
    "title": "Василопита"
  },
  {
    "truth": false,
    "explanation": "Новогодние подарки дарили ещё в Древнем Риме. Ими желали удачи и достатка: считалось, что щедро начатый год таким и продолжится.",
    "statement": "Обмениваться подарками на Новый год предложили владельцы первых универмагов.",
    "id": "F02",
    "title": "Универмаги и подарки"
  },
  {
    "truth": false,
    "explanation": "По легенде, огромный Йольский кот съедает тех, кто не получил новую одежду к Рождеству. Спасти могла даже пара новых носков.",
    "statement": "В Исландии Йольский кот приносит детям новую одежду к Рождеству.",
    "id": "F04",
    "title": "Йольский кот"
  },
  {
    "truth": false,
    "explanation": "Праздник по юлианскому календарю сохранился и в других странах. Например, в Северной Македонии он называется Василица, а в одном из регионов Уэльса празднуют Хен Галан — Новый год по старому стилю.",
    "statement": "Старый Новый год отмечают исключительно в России и странах бывшего СССР.",
    "id": "d4-old-new-year",
    "title": "Старый Новый год"
  },
  {
    "truth": true,
    "explanation": "Полено укрывают одеялом и угощают. На праздник дети стучат по нему палочками и поют, а под одеялом находят сладости и подарки.",
    "statement": "В Каталонии дети кормят полено Тио-де-Надаль, чтобы на Рождество получить от него подарки.",
    "id": "d4-tio-log",
    "title": "Тио-де-Надаль"
  },
  {
    "truth": false,
    "explanation": "Крампус сам пугает непослушных детей и грозит унести их в мешке. Он сопровождает святого Николая, который раздаёт подарки.",
    "statement": "В альпийских рождественских поверьях Крампус защищает детей от злых духов.",
    "id": "d4-krampus-guardian",
    "title": "Крампус"
  },
  {
    "truth": true,
    "explanation": "Традиция «ощипывания» ёлки была кульминацией вечера. Дерево ставили на один день, поэтому дети смело срывали пряники и орехи, даже ломая ветки.",
    "statement": "В России XIX века детям могли разрешить «разграбить» рождественскую ёлку в конце праздника.",
    "id": "d4-plunder-tree",
    "title": "Разграбить ёлку"
  }
];

;
/* js/data/day-04-art.js */
// Проверенные иллюстрации дня4. Тексты — day-04-questions.js, общий финал — day-04-copy.js.
window.Day04Artwork = {
  "T03": {
    "path": "assets/images/day-04/full-13/01-sauna.webp",
    "alt": "Деревянная сауна с ковшом, каменкой и лёгким паром."
  },
  "T05": {
    "path": "assets/images/day-04/full-13/02-colombia.webp",
    "alt": "Человек с дорожным чемоданом на праздничной улице."
  },
  "quiz-06-01": {
    "path": "assets/images/day-04/full-13/03-spain.webp",
    "alt": "Девушка за столом с виноградом; рядом часы и небольшой испанский флаг."
  },
  "d4-vasilopita": {
    "path": "assets/images/day-04/full-13/04-vasilopita.webp",
    "alt": "Праздничный пирог и надрезанный кусочек на тарелке; в разрезе виден край монеты."
  },
  "F02": {
    "path": "assets/images/day-04/full-13/05-department-store.webp",
    "alt": "Зимняя витрина с упакованными подарками и прохожие."
  },
  "F04": {
    "path": "assets/images/day-04/reference-scene-07.webp",
    "alt": "Пушистый кот и корзина с вязаной одеждой у целого деревянного дома с заснеженной крышей."
  },
  "d4-old-new-year": {
    "path": "assets/images/day-04/full-13/07-old-new-year-v2.webp",
    "alt": "Праздничный стол у окна и календарь без читаемой даты."
  },
  "d4-tio-log": {
    "path": "assets/images/day-04/full-13/08-tio.webp",
    "alt": "Ребёнок рядом с поленом с нарисованным лицом, пледом и угощением."
  },
  "d4-krampus-guardian": {
    "path": "assets/images/day-04/full-13/09-krampus.webp",
    "alt": "Персонаж альпийского зимнего фольклора спокойно стоит на заснеженной улице."
  },
  "d4-plunder-tree": {
    "path": "assets/images/day-04/full-13/10-christmas-tree-v3.webp",
    "alt": "Ёлка с яблоками, орехами и конфетами в старинной гостиной; рядом дети."
  }
};

// Отдельный абстрактный фон результатов; исходный кот остаётся только в своём вопросе.
window.Day04ResultArt = {path:'assets/images/day-04/result-traditions-14.webp',width:1894,height:830,alt:'Светлый бумажный узор из звёзд, розеток, лент и праздничных подвесок.'};

;
/* js/data/day-04-copy.js */
// Согласованные тексты дня4; точка в финальной фразе по последней правке.
window.Day04Copy = {
  "version": "traditions-10-v1",
  "title": "Правда или выдумка?",
  "resultTitle": "Вот такие традиции",
  "resultCopy": "Спасибо за игру! Пусть в ваших праздниках будет место любимым традициям и новым открытиям.",
  "storageError": "Не удалось сохранить прогресс. В этой вкладке можно продолжить",
  "corruptError": "Не удалось восстановить эту попытку. Начнём заново",
  "imageError": "Не удалось загрузить иллюстрацию"
};

;
/* js/day-04-services.js */
"use strict";
// Постоянная попытка дня4: отдельная версия банка, без изменения находок и других дней.
window.AdventDay04Store = (() => {
  const key = "winter-advent.day04";
  const schemaVersion = 1;
  const ids = Day04Questions.map(question => question.id);
  const known = new Set(ids);
  let attempt = null;
  let available = true;
  let noticeKind = "";

  function fresh(order = ids) {
    return {
      schemaVersion,
      contentVersion: Day04Copy.version,
      order: order.slice(),
      index: 0,
      answers: {},
      completed: false,
    };
  }

  // Принимаются только последовательные ответы текущего банка, без пропусков и дублей.
  function validate(raw) {
    if (!raw || raw.schemaVersion !== schemaVersion || raw.contentVersion !== Day04Copy.version) return null;
    if (!Array.isArray(raw.order) || raw.order.length !== ids.length || new Set(raw.order).size !== ids.length) return null;
    if (raw.order.some(id => !known.has(id))) return null;
    if (!Number.isInteger(raw.index) || raw.index < 0 || raw.index >= ids.length || typeof raw.completed !== "boolean") return null;
    if (!raw.answers || typeof raw.answers !== "object" || Array.isArray(raw.answers)) return null;
    const keys = Object.keys(raw.answers);
    if (keys.some(id => !known.has(id) || typeof raw.answers[id] !== "boolean")) return null;
    const currentAnswered = Object.hasOwn(raw.answers, raw.order[raw.index]);
    const count = raw.index + Number(currentAnswered);
    if (keys.length !== count || raw.order.slice(0, count).some(id => !Object.hasOwn(raw.answers, id))) return null;
    if (raw.completed && (raw.index !== ids.length - 1 || count !== ids.length)) return null;
    return {
      schemaVersion,
      contentVersion: Day04Copy.version,
      order: raw.order.slice(),
      index: raw.index,
      answers: Object.fromEntries(keys.map(id => [id, raw.answers[id]])),
      completed: raw.completed,
    };
  }

  function persist() {
    if (!available) return;
    try {
      AdventStorage.setItem(key, JSON.stringify(attempt));
    } catch {
      available = false;
      noticeKind = "storage";
    }
  }

  function load() {
    if (attempt) return;
    let text = null;
    try {
      text = AdventStorage.getItem(key);
    } catch {
      available = false;
      noticeKind = "storage";
    }
    if (text !== null) {
      try {
        attempt = validate(JSON.parse(text));
      } catch {
        attempt = null;
      }
      if (!attempt) {
        noticeKind = "corrupt";
        // Исходная несовместимая запись остаётся отдельно; ключи комнаты не затрагиваются.
        try {
          AdventStorage.setItem(key + ".invalid-backup", text);
        } catch {
          available = false;
          noticeKind = "storage";
        }
      }
    }
    if (!attempt) {
      attempt = fresh();
      persist();
    }
  }

  function get() {
    load();
    return structuredClone(attempt);
  }

  return {
    key,
    get,
    status() {
      load();
      return {
        available,
        kind: noticeKind,
        notice: noticeKind === "storage" ? Day04Copy.storageError : noticeKind === "corrupt" ? Day04Copy.corruptError : "",
      };
    },
    answer(value) {
      load();
      const id = attempt.order[attempt.index];
      if (typeof value !== "boolean" || attempt.completed || Object.hasOwn(attempt.answers, id)) return false;
      attempt.answers[id] = value;
      persist();
      return true;
    },
    next() {
      load();
      if (attempt.completed || !Object.hasOwn(attempt.answers, attempt.order[attempt.index])) return false;
      if (attempt.index === ids.length - 1) attempt.completed = true;
      else attempt.index++;
      persist();
      return true;
    },
    restart() {
      load();
      const order = ids.slice();
      for (let index = order.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [order[index], order[other]] = [order[other], order[index]];
      }
      if (order.join("|") === attempt.order.join("|")) [order[0], order[1]] = [order[1], order[0]];
      attempt = fresh(order);
      if (noticeKind === "corrupt") noticeKind = "";
      persist();
      return get();
    },
  };
})();

;
/* js/activities/day-04-layout.js */
"use strict";
// Геометрия согласованных13/14: единые оси, неподвижное фото и видимые поля текста.
window.Day04Layout = function createDay04Layout(nodes) {
  const { viewport, frame, content, scene, panel, statement, feedback, warning, title, hud, next } = nodes;
  const measureCache = new Map();
  const inkCache = new Map();
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const inkCanvas = document.createElement("canvas");
  const inkContext = inkCanvas.getContext("2d", { willReadFrequently: true });
  let scale = 1;

  // Native DOM остаётся в общем окне; все замеры переводятся в координаты макета.
  function rect(element) {
    const bounds = element.getBoundingClientRect();
    const origin = viewport.getBoundingClientRect();
    // Возвращаем сетку CSS после float-преобразования: 325 не должен стать324.99998.
    const clean = value => Math.round(value * 1024) / 1024;
    const left = clean((bounds.left - origin.left) / scale);
    const top = clean((bounds.top - origin.top) / scale);
    const width = clean(bounds.width / scale);
    const height = clean(bounds.height / scale);
    return { x: left, y: top, left, top, width, height, right: left + width, bottom: top + height };
  }

  function lineInk(text, font, baseline, left, size) {
    const phase = baseline - Math.floor(baseline);
    const xPhase = left - Math.floor(left);
    const key = font + "|" + text + "|" + phase.toFixed(3) + "|" + xPhase.toFixed(3);
    if (!inkCache.has(key)) {
      inkContext.font = font;
      const width = Math.ceil(inkContext.measureText(text).width) + 8;
      const base = Math.ceil(size * 1.6);
      inkCanvas.width = width;
      inkCanvas.height = Math.ceil(size * 3);
      inkContext.font = font;
      inkContext.fillText(text, 4 + xPhase, base + phase);
      const pixels = inkContext.getImageData(0, 0, width, inkCanvas.height).data;
      let top = Infinity;
      let bottom = -Infinity;
      for (let y = 0; y < inkCanvas.height; y++) {
        for (let x = 0; x < width; x++) {
          if (pixels[(y * width + x) * 4 + 3] >= 40) {
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
          }
        }
      }
      inkCache.set(key, { top: top - base, bottom: bottom - base });
    }
    const box = inkCache.get(key);
    return { top: Math.floor(baseline) + box.top, bottom: Math.floor(baseline) + box.bottom };
  }

  // Реальные переносы Range и базовая линия, без произвольного межбуквенного интервала.
  function inkBounds(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    let top = Infinity;
    let bottom = -Infinity;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const style = getComputedStyle(node.parentElement);
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const lines = new Map();
      for (let index = 0; index < node.textContent.length; index++) {
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        const box = rect(range);
        if (!box.height) continue;
        const key = Math.round(box.top * 64) / 64;
        if (!lines.has(key)) lines.set(key, { top: box.top, left: Infinity, text: "" });
        const line = lines.get(key);
        line.text += node.textContent[index];
        if (node.textContent[index].trim()) line.left = Math.min(line.left, box.left);
      }
      if (!lines.size) continue;
      const marker = document.createElement("span");
      marker.setAttribute("aria-hidden", "true");
      marker.style.cssText = "display:inline-block;width:0;height:0;margin:0;padding:0;border:0;font-size:0;line-height:0;vertical-align:baseline";
      node.parentNode.insertBefore(marker, node.nextSibling);
      const lastBaseline = rect(marker).top;
      const lastLine = [...lines.values()].at(-1);
      marker.remove();
      for (const line of lines.values()) {
        const text = line.text.trim();
        if (!text) continue;
        const baseline = lastBaseline - (lastLine.top - line.top);
        const ink = lineInk(text, ctx.font, baseline, line.left, parseFloat(style.fontSize));
        top = Math.min(top, ink.top);
        bottom = Math.max(bottom, ink.bottom);
      }
    }
    return Number.isFinite(top) ? { top, bottom } : null;
  }

  function balance(element, target) {
    element.style.transform = "none";
    const box = target || rect(element);
    const ink = inkBounds(element);
    if (!ink) return;
    const shift = Math.round((box.top + box.bottom - ink.top - ink.bottom) / 2 * 2) / 2;
    element.style.transform = `translateY(${shift}px)`;
    const actual = inkBounds(element);
    const correction = Math.round((box.top + box.bottom - actual.top - actual.bottom) / 2);
    element.style.transform = `translateY(${shift + correction}px)`;
  }

  function actionWidth(label) {
    const clone = next.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelector("span").textContent = label;
    Object.assign(clone.style, { position: "fixed", left: "-10000px", top: "0", width: "max-content", visibility: "hidden" });
    frame.append(clone);
    const width = rect(clone).width;
    clone.remove();
    return width;
  }

  function measureCopy(question, width, lastQuestion) {
    const label = lastQuestion ? "Посмотреть результат" : "Дальше";
    const explanation = feedback.querySelector(".explanation");
    const key = width.toFixed(3) + "|" + question.id + "|" + label + "|" + getComputedStyle(explanation).marginTop;
    if (measureCache.has(key)) return measureCache.get(key);
    const clone = feedback.cloneNode(true);
    clone.hidden = false;
    clone.removeAttribute("id");
    clone.removeAttribute("aria-live");
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("[id]").forEach(element => element.removeAttribute("id"));
    const copy = clone.querySelector(".feedback-copy");
    copy.style.transform = "none";
    clone.querySelector(".verdict").textContent = question.truth ? "Это правда" : "Это мы выдумали";
    clone.querySelector(".explanation").textContent = question.explanation;
    clone.querySelector("button span").textContent = label;
    const buttonWidth = actionWidth(label);
    clone.style.setProperty("--action-width", buttonWidth + "px");
    Object.assign(clone.style, { position: "fixed", left: "-10000px", top: "0", width: width + "px", height: "auto", visibility: "hidden", pointerEvents: "none" });
    frame.append(clone);
    const ink = inkBounds(copy);
    const result = { ink: ink.bottom - ink.top, buttonWidth };
    clone.remove();
    measureCache.set(key, result);
    return result;
  }

  function resultLayout() {
    content.style.transform = "none";
    const style = getComputedStyle(frame);
    const gap = parseFloat(getComputedStyle(content).rowGap);
    const maxWidth = frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const maxHeight = frame.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const ratio = Day04ResultArt.width / Day04ResultArt.height;
    frame.style.setProperty("--result-ratio", String(ratio));
    content.style.width = maxWidth + "px";
    const headerHeight = rect(content.querySelector(".window-header")).height;
    for (let iteration = 0; iteration < 3; iteration++) {
      const extra = warning.hidden ? 0 : rect(warning).height + gap;
      content.style.width = Math.min(maxWidth, (maxHeight - headerHeight - gap - extra) * ratio) + "px";
    }
    frame.style.setProperty("--action-width", actionWidth("Пройти ещё раз") + "px");
    panel.style.top = "50%";
    const copy = feedback.querySelector(".feedback-copy");
    copy.style.transform = "none";
    next.style.top = "0px";
    nodes.imageError.firstElementChild.style.width = "100%";
    const box = rect(frame);
    const first = inkBounds(title).top;
    const last = warning.hidden ? rect(scene).bottom - 1 : inkBounds(warning).bottom;
    content.style.transform = "translateY(" + (box.top + box.bottom - first - last) / 2 + "px)";
    balance(copy, rect(panel));
    balance(next.querySelector("span"));
  }

  function questionLayout(question, index) {
    content.style.transform = "none";
    const style = getComputedStyle(frame);
    const availableWidth = frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availableHeight = frame.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const gap = parseFloat(getComputedStyle(content).rowGap);
    const ratio = 8 / 3;
    let width = availableWidth;
    let headerHeight = 0;
    let firstOffset = 0;
    let extra = 0;
    for (let iteration = 0; iteration < 30; iteration++) {
      content.style.width = width + "px";
      const header = rect(content.querySelector(".window-header"));
      headerHeight = header.height;
      firstOffset = Math.min(inkBounds(title).top, inkBounds(nodes.number).top) - header.top;
      extra = warning.hidden ? 0 : rect(warning).height + gap;
      const all = Day04Questions.map(item => measureCopy(item, width, true));
      const maxFooter = Math.max(...all.map(value => Math.max(80, (frame.clientHeight - extra - 56 - width / ratio - 4 * gap + 7 + 2 * value.ink) / 3)));
      const required = 56 + gap * 2 + width / ratio + maxFooter + extra;
      if (required <= availableHeight + .01) break;
      width = Math.max(650, width - Math.max(1, (required - availableHeight) * ratio * 1.5));
    }
    const info = measureCopy(question, width, index === 9);
    frame.style.setProperty("--action-width", info.buttonWidth + "px");
    const footer = Math.max(80, (rect(frame).height - extra - headerHeight - width / ratio - 4 * gap + 1 + firstOffset + 2 * info.ink) / 3);
    content.style.setProperty("--footer-height", footer + "px");
    for (let share = 36; share <= 68; share++) {
      panel.style.width = share + "%";
      if (rect(panel).height <= rect(scene).height - 48) break;
    }
    const contentBox = rect(content);
    const frameBox = rect(frame);
    const first = contentBox.top + firstOffset;
    const last = warning.hidden ? contentBox.bottom - 1 : inkBounds(warning).bottom;
    content.style.transform = "translateY(" + (frameBox.top + frameBox.bottom - first - last) / 2 + "px)";
    panel.style.top = "50%";
    const top = rect(panel).top;
    panel.style.top = rect(scene).height / 2 + Math.round(top) - top + "px";
    balance(statement);
    const inset = parseFloat(getComputedStyle(nodes.imageError).paddingLeft);
    nodes.imageError.firstElementChild.style.width = Math.max(0, rect(panel).left - rect(scene).left - 2 * inset) + "px";
    if (!feedback.hidden) {
      const copy = feedback.querySelector(".feedback-copy");
      copy.style.transform = "none";
      if (warning.hidden) {
        const ink = inkBounds(copy);
        copy.style.transform = "translateY(" + (Math.round(rect(content).bottom - 1) - ink.bottom) + "px)";
      } else balance(copy, rect(feedback));
      const ink = inkBounds(copy);
      next.style.top = (ink.top + ink.bottom) / 2 - rect(nodes.action).top - rect(next).height / 2 + "px";
    }
    viewport.querySelectorAll(".game-answer span,.next-question span").forEach(label => {
      if (label.getClientRects().length) balance(label);
    });
  }

  return {
    fit(value, mode, question, index) {
      scale = value;
      if (mode === "result") resultLayout();
      else questionLayout(question, index);
    },
    rect,
    inkBounds,
  };
};

;
/* js/activities/day-04.js */
"use strict";
// День4: общий маршрут/фокус принадлежат оболочке, попытка — версионированной службе.
(() => {
  const parent = document.getElementById("day-window");
  const app = document.getElementById("app");
  let context = null;
  let store = null;
  let nodes = null;

  let controller = null;
  let observer = null;
  let unsubscribe = null;
  let previousStyle = null;
  let previousLabel = null;
  let paused = true;
  let closing = false;
  let fitFrame = 0;
  let imageRevision = 0;
  let imageReady = false;
  let imageFailed = false;
  let pendingImage = null;
  let unlockAt = 0;
  let presentation = { width: 1600, height: 900, scale: 1 };

  function attempt() { return store.get(); }
  function current() {
    const value = attempt();
    return Day04Questions.find(question => question.id === value.order[value.index]);
  }
  function resultScore(value = attempt()) {
    return Day04Questions.filter(question => Object.hasOwn(value.answers, question.id) && value.answers[question.id] === question.truth).length;
  }
  function canAct() {
    return nodes && !paused && !closing && !app.inert && !document.hidden && performance.now() >= unlockAt;
  }

  function syncWarning() {
    if (!nodes) return;
    const local = store.status().notice;
    const common = context.services.state.status().notice;
    const text = local || common;
    if (nodes.warning.textContent !== text) nodes.warning.textContent = text;
    nodes.warning.hidden = !text;
    const settings = context.services.state.get().settings;
    nodes.viewport.dataset.reduced = String(settings.motion || matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // Рамка общего окна совпадает с видимой рамкой: общий снег остаётся на её краю.
  function fit() {
    if (!nodes || parent.hidden) return;
    syncWarning();
    const bounds = app.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    // Компоновка вопроса следует реальному окну. Место для разбора резервируется до ответа.
    const {width,height}=bounds;
    presentation={width,height,scale:1};
    nodes.viewport.dataset.scaled='false';
    nodes.viewport.dataset.compact=String(width<=1180||height<=740);
    nodes.panel.style.width="";
    const statement=nodes.statement;
    if(!statement.hidden&&width>=560&&width>=height){
      // Расширение текстовой панели по сетке, без уменьшения отдельной фразы.
      nodes.panel.style.width='';
      while(nodes.panel.offsetHeight>nodes.scene.clientHeight-16&&nodes.panel.offsetWidth<nodes.scene.clientWidth-40){
        const prior=nodes.panel.offsetWidth;
        nodes.panel.style.width=Math.min(prior+24,nodes.scene.clientWidth-32)+'px';
        if(nodes.panel.offsetWidth<=prior)break;
      }
    }
  }

  function scheduleFit() {
    if (!nodes || paused) return;
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fit);
  }

  function imageError() {
    if (!nodes) return;
    imageFailed = true;
    imageReady = false;
    nodes.image.hidden = true;
    nodes.imageError.hidden = false;
    nodes.scene.setAttribute("aria-busy", "false");
    scheduleFit();
  }

  // Предыдущая иллюстрация никогда не остаётся под утверждением следующей темы.
  function loadImage() {
    if (pendingImage) {
      pendingImage.onload = pendingImage.onerror = null;
      pendingImage.removeAttribute("src");
      pendingImage = null;
    }
    const value = attempt();
    const art = value.completed ? Day04ResultArt : Day04Artwork[current().id];
    const revision = ++imageRevision;
    const viewport = nodes.viewport;
    imageReady = false;
    imageFailed = false;
    nodes.image.hidden = true;
    nodes.image.removeAttribute("src");
    nodes.image.alt = art.alt;
    nodes.imageError.hidden = true;
    nodes.scene.setAttribute("aria-busy", "true");
    const original = new URL(art.path, document.baseURI).href;
    let source = new URL(RoomMedia.sceneFile(art.path), document.baseURI).href;
    const loader = new Image();
    pendingImage = loader;
    loader.decoding = "async";
    loader.onload = () => {
      if (!nodes || nodes.viewport !== viewport || revision !== imageRevision) return;
      pendingImage = null;
      nodes.image.src = source;
      nodes.image.hidden = false;
      nodes.imageError.hidden = true;
      nodes.scene.setAttribute("aria-busy", "false");
      imageReady = true;
      scheduleFit();
      // Одно следующее изображение, без загрузки всего банка.
      if(!value.completed&&!RoomMedia.modest()&&!document.hidden){
        const next=Day04Artwork[value.order[value.index+1]]||Day04ResultArt;
        const img=new Image();img.fetchPriority="low";img.src=RoomMedia.sceneFile(next.path);
      }
    };
    loader.onerror = () => {
      if (nodes && nodes.viewport === viewport && revision === imageRevision) {
        if (source !== original) { source = original; loader.src = source; return; }
        pendingImage = null;
        imageError();
      }
    };
    loader.src = source;
  }

  function hud(index) {
    nodes.number.textContent = index + 1 + " / 10";
    nodes.hud.setAttribute("aria-label", "Вопрос " + (index + 1) + " из 10");
    nodes.track.replaceChildren();
    for (let number = 0; number < 10; number++) {
      const dot = document.createElement("i");
      dot.className = number < index ? "past" : number === index ? "current" : "";
      nodes.track.append(dot);
    }
  }

  function render(replaceImage = true) {
    const value = attempt();
    const completed = value.completed;
    const question = current();
    const answered = Object.hasOwn(value.answers, question.id);
    nodes.viewport.dataset.mode = completed ? "result" : "question";
    nodes.title.textContent = completed ? Day04Copy.resultTitle : Day04Copy.title;
    nodes.hud.hidden = completed;
    nodes.statement.hidden = completed;
    nodes.bottomZone.hidden = completed;
    nodes.panel.setAttribute("aria-label", completed ? "Результаты игры" : "Утверждение");
    if (completed) {
      nodes.panel.append(nodes.feedback);
      nodes.options.hidden = true;
      nodes.feedback.hidden = false;
      nodes.feedback.dataset.correct = "true";
      nodes.verdict.textContent = "Верных ответов: " + resultScore(value) + " из 10";
      nodes.explanation.textContent = Day04Copy.resultCopy;
      nodes.next.querySelector("span").textContent = "Пройти ещё раз";
    } else {
      nodes.bottomZone.append(nodes.feedback);
      nodes.statement.textContent = question.statement;
      nodes.options.hidden = answered;
      nodes.feedback.hidden = !answered;
      nodes.feedback.dataset.correct = String(value.answers[question.id] === question.truth);
      nodes.verdict.textContent = question.truth ? "Это правда" : "Это мы выдумали";
      nodes.explanation.textContent = question.explanation;
      nodes.next.querySelector("span").textContent = value.index === 9 ? "Посмотреть результат" : "Дальше";
      hud(value.index);
    }
    syncWarning();
    if (replaceImage) loadImage();
    fit();
  }

  function answer(value) {
    if (!canAct() || !store.answer(value)) return;
    render(false);
    nodes.next.focus({ preventScroll: true });
  }

  function advance() {
    if (!canAct()) return;
    const completed = attempt().completed;
    if (completed) store.restart();
    else if (!store.next()) return;
    parent.scrollTop=0;
    nodes.frame.scrollTop=0;
    unlockAt = performance.now() + 300;
    render();
    (attempt().completed ? parent : nodes.statement).focus({ preventScroll: true });
  }

  function build(value) {
    context = value;
    store = value.services.attempt;
    previousStyle = parent.getAttribute("style");
    previousLabel = parent.getAttribute("aria-labelledby");
    const viewport = document.getElementById("day-04-template").content.firstElementChild.cloneNode(true);
    parent.append(viewport);
    const find = id => viewport.querySelector("#d4-" + id);
    nodes = {
      viewport,
      frame: find("window"), content: find("content"), scene: find("scene"), panel: find("panel"),
      statement: find("statement"), feedback: find("feedback"), warning: find("warning"), title: find("title"),
      hud: find("hud"), number: find("number"), track: find("track"), next: find("next"), action: find("action"),
      bottomZone: find("bottom"), options: find("options"), verdict: find("verdict"), explanation: find("explanation"),
      image: find("image"), imageError: find("image-error"),
    };

    parent.dataset.activity = "day-04";
    parent.setAttribute("aria-labelledby", "d4-title");
    controller = new AbortController();
    const signal = controller.signal;
    find("true").addEventListener("click", () => answer(true), { signal });
    find("false").addEventListener("click", () => answer(false), { signal });
    nodes.next.addEventListener("click", advance, { signal });
    find("close").addEventListener("click", () => {
      if (paused || closing) return;
      closing = true;
      context.close();
    }, { signal });
    find("retry").addEventListener("click", () => {
      if (!canAct()) return;
      loadImage();
      (attempt().completed ? parent : nodes.statement).focus({ preventScroll: true });
    }, { signal });
    nodes.image.addEventListener("error", () => {
      if (nodes?.image.hasAttribute("src")) imageError();
    }, { signal });
    observer = new ResizeObserver(scheduleFit);
    observer.observe(app);
    unsubscribe = value.services.state.subscribe(scheduleFit);
    render();
  }

  function close() {
    if (!nodes) return;
    paused = true;
    imageRevision++;
    if (pendingImage) {
      pendingImage.onload = pendingImage.onerror = null;
      pendingImage.removeAttribute("src");
      pendingImage = null;
    }
    controller.abort();
    observer.disconnect();
    unsubscribe?.();
    cancelAnimationFrame(fitFrame);
    nodes.viewport.remove();
    delete parent.dataset.activity;
    if (previousStyle === null) parent.removeAttribute("style");
    else parent.setAttribute("style", previousStyle);
    parent.setAttribute("aria-labelledby", previousLabel || "day-title");
    nodes = null;

    context = null;
  }

  const api = {
    open(value) {
      paused = false;
      closing = false;
      if (value.resume && nodes) {
        context = value;
        fit();
        return;
      }
      build(value);
    },
    pause() {
      paused = true;
      cancelAnimationFrame(fitFrame);
    },
    close,
    restart() {
      if (!store) store = AdventDay04Store;
      store.restart();
      if (nodes) render();
    },
    snapshot() {
      const value = AdventDay04Store.get();
      return {
        ...value,
        open: !!nodes,
        paused,
        score: resultScore(value),
        imageReady,
        imageFailed,
        presentation: { ...presentation },
        storage: AdventDay04Store.status(),
      };
    },
  };
  AdventActivities.register("day-04", api);
  window.Day04Game = api;
})();

;
/* js/data/day-09-songs.js */
"use strict";
/* 24 утверждённые подписи, шесть групп и оптимизированные локальные пары MP3. */
window.Day09Data = {
  songs: [
    {
      id: "song-01-01",
      group: "group-01",
      label: "Снег (Александр Городницкий)",
      hard: "assets/audio/day-09/song-01-01-hard.mp3",
      easy: "assets/audio/day-09/song-01-01-easy.mp3",
    },
    {
      id: "song-01-02",
      group: "group-01",
      label: "Потолок ледяной (Эдуард Хиль)",
      hard: "assets/audio/day-09/song-01-02-hard.mp3",
      easy: "assets/audio/day-09/song-01-02-easy.mp3",
    },
    {
      id: "song-01-03",
      group: "group-01",
      label: "Снег кружится (Лев Лещенко)",
      hard: "assets/audio/day-09/song-01-03-hard.mp3",
      easy: "assets/audio/day-09/song-01-03-easy.mp3",
    },
    {
      id: "song-01-04",
      group: "group-01",
      label: "Зимний сад (Алексей Глызин)",
      hard: "assets/audio/day-09/song-01-04-hard.mp3",
      easy: "assets/audio/day-09/song-01-04-easy.mp3",
    },
    {
      id: "song-02-01",
      group: "group-02",
      label: "All Alone on Christmas (Darlene Love)",
      hard: "assets/audio/day-09/song-02-01-hard.mp3",
      easy: "assets/audio/day-09/song-02-01-easy.mp3",
    },
    {
      id: "song-02-02",
      group: "group-02",
      label: "Rockin' Around the Christmas Tree (Brenda Lee)",
      hard: "assets/audio/day-09/song-02-02-hard.mp3",
      easy: "assets/audio/day-09/song-02-02-easy.mp3",
    },
    {
      id: "song-02-03",
      group: "group-02",
      label: "All I Want for Christmas Is You (Mariah Carey)",
      hard: "assets/audio/day-09/song-02-03-hard.mp3",
      easy: "assets/audio/day-09/song-02-03-easy.mp3",
    },
    {
      id: "song-02-04",
      group: "group-02",
      label: "Have Yourself a Merry Little Christmas (Judy Garland)",
      hard: "assets/audio/day-09/song-02-04-hard.mp3",
      easy: "assets/audio/day-09/song-02-04-easy.mp3",
    },
    {
      id: "song-03-01",
      group: "group-03",
      label: "Зима-холода (Андрей Губин)",
      hard: "assets/audio/day-09/song-03-01-hard.mp3",
      easy: "assets/audio/day-09/song-03-01-easy.mp3",
    },
    {
      id: "song-03-02",
      group: "group-03",
      label: "Новогодняя (Дискотека Авария)",
      hard: "assets/audio/day-09/song-03-02-hard.mp3",
      easy: "assets/audio/day-09/song-03-02-easy.mp3",
    },
    {
      id: "song-03-03",
      group: "group-03",
      label: "Новогодняя (Вечеринка Дилижанс)",
      hard: "assets/audio/day-09/song-03-03-hard.mp3",
      easy: "assets/audio/day-09/song-03-03-easy.mp3",
    },
    {
      id: "song-03-04",
      group: "group-03",
      label: "Новый год (Руки Вверх!)",
      hard: "assets/audio/day-09/song-03-04-hard.mp3",
      easy: "assets/audio/day-09/song-03-04-easy.mp3",
    },
    {
      id: "song-04-01",
      group: "group-04",
      label: "Звенит январская вьюга (Нина Бродская)",
      hard: "assets/audio/day-09/song-04-01-hard.mp3",
      easy: "assets/audio/day-09/song-04-01-easy.mp3",
    },
    {
      id: "song-04-02",
      group: "group-04",
      label: "Песенка о медведях (Аида Ведищева)",
      hard: "assets/audio/day-09/song-04-02-hard.mp3",
      easy: "assets/audio/day-09/song-04-02-easy.mp3",
    },
    {
      id: "song-04-03",
      group: "group-04",
      label: "Кабы не было зимы (Валентина Толкунова)",
      hard: "assets/audio/day-09/song-04-03-hard.mp3",
      easy: "assets/audio/day-09/song-04-03-easy.mp3",
    },
    {
      id: "song-04-04",
      group: "group-04",
      label: "Пять минут (Людмила Гурченко)",
      hard: "assets/audio/day-09/song-04-04-hard.mp3",
      easy: "assets/audio/day-09/song-04-04-easy.mp3",
    },
    {
      id: "song-05-01",
      group: "group-05",
      label: "Диалог у новогодней елки (Сергей и Татьяна Никитины)",
      hard: "assets/audio/day-09/song-05-01-hard.mp3",
      easy: "assets/audio/day-09/song-05-01-easy.mp3",
    },
    {
      id: "song-05-02",
      group: "group-05",
      label: "Песня о снежинке (ВИА Добры Молодцы, Ольга Рождественская)",
      hard: "assets/audio/day-09/song-05-02-hard.mp3",
      easy: "assets/audio/day-09/song-05-02-easy.mp3",
    },
    {
      id: "song-05-03",
      group: "group-05",
      label: "Новогодний вальс (Иван Ильичев и Лена Василек)",
      hard: "assets/audio/day-09/song-05-03-hard.mp3",
      easy: "assets/audio/day-09/song-05-03-easy.mp3",
    },
    {
      id: "song-05-04",
      group: "group-05",
      label: "Новогодняя песня (Вениамин Смехов и Евгения Симонова)",
      hard: "assets/audio/day-09/song-05-04-hard.mp3",
      easy: "assets/audio/day-09/song-05-04-easy.mp3",
    },
    {
      id: "song-06-01",
      group: "group-06",
      label: "Last Christmas (Wham!)",
      hard: "assets/audio/day-09/song-06-01-hard.mp3",
      easy: "assets/audio/day-09/song-06-01-easy.mp3",
    },
    {
      id: "song-06-02",
      group: "group-06",
      label: "Let It Snow! Let It Snow! Let It Snow! (Frank Sinatra)",
      hard: "assets/audio/day-09/song-06-02-hard.mp3",
      easy: "assets/audio/day-09/song-06-02-easy.mp3",
    },
    {
      id: "song-06-03",
      group: "group-06",
      label: "It's the Most Wonderful Time of the Year (Andy Williams)",
      hard: "assets/audio/day-09/song-06-03-hard.mp3",
      easy: "assets/audio/day-09/song-06-03-easy.mp3",
    },
    {
      id: "song-06-04",
      group: "group-06",
      label: "Jingle Bell Rock (Bobby Helms)",
      hard: "assets/audio/day-09/song-06-04-hard.mp3",
      easy: "assets/audio/day-09/song-06-04-easy.mp3",
    },
  ],
};

;
/* js/data/day-09-art-grids.js */
/* Минимальные RGB-ячеек двух локальных иллюстраций для адаптивного стекла. */
window.Day09ArtGrids = {
  cover: {
    width: 1672,
    height: 941,
    columns: 48,
    rows: 28,
    rgb: [
      109, 26, 6, 145, 35, 18, 91, 22, 10, 101, 23, 13, 41, 47, 20, 33, 81, 47,
      128, 71, 41, 177, 104, 53, 211, 153, 105, 37, 73, 98, 33, 64, 88, 39, 57,
      70, 39, 46, 49, 40, 44, 48, 41, 56, 55, 64, 64, 64, 48, 63, 64, 60, 60,
      60, 71, 74, 71, 90, 134, 160, 65, 75, 72, 49, 59, 60, 51, 99, 121, 46, 89,
      102, 166, 128, 90, 229, 190, 147, 243, 210, 168, 242, 209, 164, 245, 208,
      163, 247, 211, 166, 246, 213, 172, 247, 213, 167, 247, 213, 168, 248, 219,
      174, 247, 218, 174, 249, 218, 173, 249, 220, 177, 248, 219, 176, 249, 216,
      171, 247, 217, 170, 248, 217, 173, 247, 216, 171, 248, 220, 173, 243, 217,
      174, 244, 215, 174, 244, 213, 175, 246, 214, 174, 247, 212, 170, 91, 25,
      11, 123, 27, 11, 89, 23, 11, 113, 24, 10, 57, 39, 17, 49, 70, 33, 115, 72,
      34, 172, 101, 44, 206, 136, 76, 49, 97, 66, 49, 102, 118, 45, 65, 76, 37,
      59, 71, 40, 45, 51, 61, 69, 47, 151, 119, 90, 58, 64, 68, 62, 75, 80, 93,
      89, 103, 112, 144, 131, 59, 70, 74, 55, 56, 49, 66, 73, 79, 79, 112, 69,
      164, 130, 84, 244, 206, 165, 244, 210, 167, 246, 213, 172, 247, 215, 177,
      246, 215, 174, 248, 217, 172, 248, 218, 172, 247, 219, 176, 246, 219, 178,
      248, 219, 174, 248, 219, 176, 249, 220, 177, 250, 220, 176, 250, 219, 175,
      250, 219, 174, 247, 217, 177, 246, 218, 180, 249, 220, 181, 249, 220, 182,
      248, 221, 182, 247, 218, 177, 247, 218, 176, 248, 216, 176, 101, 28, 1,
      131, 28, 11, 84, 19, 7, 110, 27, 5, 20, 52, 15, 23, 66, 44, 131, 81, 46,
      174, 123, 81, 182, 116, 55, 40, 72, 46, 48, 73, 73, 54, 78, 50, 45, 70,
      56, 50, 57, 65, 73, 71, 44, 118, 107, 53, 64, 80, 67, 73, 82, 66, 104,
      103, 64, 147, 109, 69, 67, 61, 53, 52, 48, 34, 71, 71, 69, 102, 75, 51,
      153, 107, 50, 224, 177, 135, 243, 210, 167, 246, 216, 175, 248, 218, 180,
      246, 214, 173, 247, 217, 176, 248, 219, 179, 249, 220, 180, 248, 218, 176,
      249, 218, 176, 250, 220, 176, 250, 221, 180, 249, 219, 177, 247, 218, 174,
      248, 218, 176, 248, 219, 180, 248, 219, 180, 250, 220, 179, 250, 220, 179,
      248, 219, 181, 248, 220, 180, 249, 219, 179, 246, 216, 175, 110, 23, 10,
      144, 30, 15, 87, 26, 11, 111, 30, 8, 28, 52, 25, 30, 55, 57, 135, 81, 28,
      154, 101, 49, 191, 139, 89, 33, 69, 81, 39, 65, 85, 38, 63, 75, 37, 60,
      51, 43, 44, 36, 39, 58, 48, 68, 94, 61, 55, 72, 35, 56, 83, 54, 60, 79,
      97, 62, 81, 80, 54, 51, 41, 42, 40, 39, 50, 51, 37, 60, 71, 76, 164, 117,
      66, 242, 206, 166, 245, 212, 170, 245, 211, 173, 248, 216, 175, 246, 215,
      172, 246, 221, 182, 247, 218, 177, 250, 220, 179, 247, 220, 177, 249, 217,
      175, 250, 220, 177, 250, 220, 180, 249, 221, 180, 247, 219, 178, 248, 220,
      180, 248, 221, 182, 249, 221, 180, 248, 219, 178, 250, 221, 182, 248, 221,
      182, 245, 219, 181, 247, 219, 177, 247, 217, 176, 111, 23, 5, 137, 36, 12,
      86, 23, 13, 63, 31, 3, 34, 54, 10, 28, 51, 27, 114, 84, 33, 113, 85, 38,
      114, 86, 35, 35, 63, 29, 27, 60, 38, 49, 90, 17, 124, 99, 11, 133, 90, 6,
      133, 96, 16, 118, 71, 11, 43, 25, 4, 54, 26, 0, 46, 67, 83, 47, 64, 50,
      48, 52, 50, 44, 45, 35, 33, 35, 32, 48, 59, 60, 155, 105, 70, 238, 204,
      159, 243, 210, 167, 246, 216, 174, 245, 216, 175, 244, 214, 176, 248, 220,
      181, 249, 222, 180, 248, 217, 176, 250, 221, 177, 250, 221, 177, 247, 220,
      178, 248, 221, 182, 248, 221, 180, 248, 222, 183, 248, 221, 183, 247, 219,
      178, 249, 220, 181, 248, 220, 182, 249, 221, 180, 248, 221, 179, 248, 221,
      180, 248, 219, 177, 248, 220, 179, 158, 108, 65, 134, 86, 47, 71, 51, 16,
      56, 45, 11, 56, 44, 4, 93, 40, 0, 89, 41, 0, 89, 39, 0, 93, 43, 0, 114,
      50, 0, 106, 43, 0, 103, 46, 0, 116, 49, 0, 102, 43, 0, 88, 41, 0, 73, 34,
      0, 49, 27, 0, 48, 26, 1, 46, 58, 68, 45, 61, 22, 55, 61, 15, 64, 60, 23,
      60, 62, 53, 56, 63, 38, 136, 117, 60, 126, 104, 52, 248, 217, 173, 249,
      217, 174, 245, 218, 177, 248, 221, 178, 249, 220, 175, 250, 220, 175, 249,
      219, 174, 250, 222, 179, 249, 221, 179, 249, 223, 182, 247, 221, 177, 248,
      221, 181, 249, 223, 186, 249, 222, 183, 247, 219, 177, 248, 221, 180, 247,
      220, 182, 247, 221, 182, 249, 222, 183, 249, 223, 181, 247, 219, 180, 249,
      221, 174, 131, 34, 18, 75, 22, 14, 72, 23, 12, 61, 42, 0, 63, 41, 0, 92,
      38, 0, 112, 48, 0, 112, 50, 0, 116, 54, 0, 130, 60, 0, 149, 67, 0, 149,
      69, 6, 178, 90, 15, 167, 85, 17, 131, 59, 0, 62, 29, 0, 69, 31, 1, 44, 36,
      1, 62, 61, 14, 87, 70, 22, 45, 28, 11, 73, 45, 3, 80, 59, 2, 57, 56, 11,
      88, 61, 8, 116, 66, 12, 224, 196, 146, 249, 218, 176, 249, 220, 175, 249,
      221, 180, 250, 219, 174, 250, 220, 175, 250, 223, 179, 249, 223, 181, 250,
      222, 178, 250, 223, 178, 248, 221, 175, 248, 223, 182, 249, 222, 182, 247,
      223, 180, 247, 220, 180, 248, 221, 182, 248, 220, 178, 248, 219, 177, 249,
      222, 182, 250, 223, 182, 248, 221, 177, 249, 221, 181, 126, 26, 13, 61,
      22, 10, 53, 19, 7, 70, 49, 0, 118, 46, 0, 135, 64, 2, 150, 72, 6, 159, 78,
      11, 162, 81, 10, 171, 84, 13, 170, 86, 19, 184, 92, 19, 180, 92, 20, 145,
      65, 2, 115, 51, 0, 79, 35, 0, 63, 37, 0, 48, 67, 13, 55, 64, 6, 60, 47, 3,
      50, 23, 0, 50, 24, 3, 58, 43, 2, 57, 70, 16, 145, 87, 32, 241, 200, 147,
      244, 218, 178, 247, 218, 176, 248, 220, 177, 248, 217, 173, 248, 216, 171,
      247, 221, 175, 248, 218, 174, 249, 222, 181, 249, 222, 178, 250, 223, 179,
      249, 223, 179, 249, 222, 179, 249, 223, 180, 249, 222, 178, 249, 224, 182,
      248, 221, 183, 249, 222, 180, 249, 221, 181, 250, 222, 181, 250, 222, 180,
      247, 221, 179, 249, 220, 179, 121, 23, 11, 45, 18, 7, 52, 23, 9, 62, 43,
      0, 157, 70, 0, 164, 80, 7, 151, 75, 10, 146, 76, 14, 159, 79, 15, 182, 95,
      20, 177, 88, 19, 174, 84, 13, 186, 91, 13, 133, 58, 0, 93, 41, 0, 93, 40,
      0, 37, 44, 0, 52, 53, 22, 70, 46, 25, 65, 35, 11, 31, 25, 0, 27, 22, 0,
      45, 40, 9, 63, 71, 22, 116, 81, 25, 243, 209, 159, 246, 216, 172, 245,
      220, 178, 246, 218, 173, 244, 214, 169, 248, 220, 176, 247, 222, 176, 248,
      221, 177, 249, 220, 177, 248, 221, 177, 249, 224, 181, 250, 221, 178, 250,
      223, 179, 250, 224, 179, 249, 223, 179, 249, 224, 180, 248, 224, 181, 249,
      223, 185, 248, 221, 177, 248, 221, 182, 250, 222, 178, 248, 222, 179, 246,
      220, 176, 87, 21, 5, 69, 21, 9, 75, 58, 0, 149, 61, 0, 162, 77, 3, 158,
      79, 12, 150, 73, 15, 151, 72, 12, 147, 73, 16, 156, 79, 16, 160, 81, 15,
      162, 81, 12, 138, 60, 0, 124, 51, 0, 97, 40, 0, 110, 49, 0, 58, 66, 8, 50,
      50, 37, 62, 40, 16, 56, 38, 4, 47, 54, 30, 91, 81, 45, 70, 64, 54, 66, 54,
      38, 201, 144, 87, 242, 206, 159, 246, 216, 175, 244, 216, 172, 248, 218,
      176, 248, 219, 174, 249, 220, 175, 247, 217, 173, 248, 221, 177, 248, 221,
      177, 250, 221, 179, 250, 223, 179, 250, 222, 176, 250, 224, 178, 250, 223,
      178, 248, 223, 178, 250, 223, 178, 248, 222, 183, 249, 222, 182, 248, 220,
      180, 248, 222, 181, 248, 222, 180, 247, 221, 181, 248, 218, 174, 73, 18,
      7, 67, 23, 13, 69, 48, 0, 153, 70, 0, 161, 73, 4, 156, 75, 11, 155, 76,
      16, 150, 74, 16, 157, 80, 14, 155, 74, 14, 151, 74, 10, 154, 74, 6, 116,
      50, 0, 93, 43, 0, 93, 43, 0, 88, 37, 0, 115, 99, 76, 70, 46, 19, 80, 44,
      8, 86, 49, 20, 113, 63, 8, 196, 136, 56, 133, 123, 83, 111, 98, 54, 211,
      151, 90, 245, 216, 171, 249, 217, 173, 247, 218, 176, 248, 219, 177, 248,
      219, 175, 248, 219, 175, 246, 219, 176, 248, 219, 174, 249, 219, 174, 251,
      221, 176, 250, 223, 178, 250, 222, 177, 249, 222, 177, 247, 221, 179, 247,
      222, 178, 249, 220, 178, 248, 221, 179, 248, 222, 183, 249, 222, 182, 251,
      224, 182, 248, 221, 179, 247, 220, 179, 247, 222, 177, 66, 20, 9, 61, 44,
      18, 75, 50, 0, 149, 73, 1, 150, 74, 7, 154, 74, 11, 144, 71, 17, 142, 69,
      15, 152, 75, 15, 144, 67, 4, 152, 69, 5, 142, 64, 1, 117, 53, 0, 67, 34,
      0, 74, 39, 0, 62, 32, 0, 66, 35, 14, 100, 58, 13, 107, 57, 9, 193, 123,
      25, 144, 50, 0, 202, 127, 45, 167, 68, 24, 117, 82, 52, 193, 133, 79, 241,
      211, 170, 248, 219, 178, 247, 218, 177, 249, 219, 176, 248, 220, 176, 249,
      220, 177, 248, 220, 176, 248, 219, 173, 249, 218, 173, 249, 223, 177, 249,
      222, 178, 248, 222, 178, 248, 222, 175, 249, 221, 175, 248, 221, 177, 248,
      223, 181, 249, 222, 182, 247, 220, 180, 249, 223, 181, 248, 221, 178, 248,
      218, 174, 250, 219, 176, 248, 221, 178, 66, 18, 6, 51, 29, 0, 79, 43, 0,
      137, 55, 0, 128, 56, 6, 139, 62, 5, 148, 67, 11, 138, 67, 14, 81, 51, 20,
      54, 33, 17, 62, 41, 10, 61, 38, 8, 46, 30, 4, 72, 40, 0, 68, 46, 3, 23,
      18, 6, 14, 10, 7, 31, 21, 12, 78, 44, 9, 73, 48, 18, 72, 44, 0, 121, 38,
      0, 142, 48, 17, 112, 82, 57, 154, 110, 49, 212, 151, 89, 246, 219, 176,
      249, 220, 176, 249, 219, 177, 249, 222, 179, 249, 220, 174, 249, 220, 175,
      247, 220, 176, 248, 217, 176, 248, 220, 178, 249, 221, 177, 251, 222, 176,
      249, 221, 179, 249, 220, 175, 248, 219, 174, 247, 221, 178, 250, 222, 180,
      250, 221, 179, 249, 220, 176, 247, 220, 176, 248, 220, 175, 248, 220, 177,
      248, 220, 177, 52, 40, 11, 52, 35, 0, 74, 35, 0, 131, 77, 22, 58, 31, 6,
      45, 29, 6, 49, 24, 4, 34, 28, 11, 36, 27, 16, 50, 37, 19, 43, 32, 16, 32,
      22, 13, 27, 19, 10, 28, 18, 9, 30, 22, 8, 13, 11, 3, 17, 10, 4, 30, 22, 0,
      42, 25, 16, 74, 46, 24, 216, 145, 81, 202, 144, 73, 191, 137, 66, 181,
      127, 74, 152, 108, 71, 181, 128, 82, 239, 216, 175, 248, 220, 178, 249,
      220, 178, 250, 221, 179, 247, 218, 177, 249, 220, 176, 248, 219, 179, 248,
      220, 176, 249, 221, 175, 249, 221, 176, 250, 220, 177, 250, 220, 177, 249,
      221, 177, 246, 217, 173, 247, 218, 174, 248, 219, 176, 250, 223, 180, 250,
      221, 178, 250, 221, 177, 249, 220, 174, 248, 220, 175, 248, 220, 178, 52,
      37, 9, 48, 33, 0, 19, 17, 0, 49, 25, 0, 35, 23, 2, 36, 22, 9, 39, 25, 13,
      37, 20, 10, 53, 26, 4, 54, 31, 6, 66, 27, 0, 41, 27, 2, 31, 22, 12, 42,
      28, 14, 46, 29, 15, 25, 19, 9, 8, 0, 0, 28, 19, 0, 26, 14, 1, 61, 33, 3,
      73, 39, 1, 181, 127, 73, 172, 118, 69, 186, 130, 84, 194, 141, 89, 230,
      180, 129, 242, 212, 174, 250, 221, 179, 248, 222, 178, 249, 221, 180, 248,
      219, 175, 249, 218, 175, 249, 222, 179, 248, 219, 174, 249, 218, 173, 248,
      223, 180, 249, 220, 178, 250, 221, 179, 249, 221, 178, 250, 221, 176, 249,
      220, 176, 247, 218, 176, 249, 221, 179, 248, 221, 177, 249, 222, 178, 250,
      221, 177, 249, 221, 178, 249, 218, 176, 70, 44, 15, 61, 45, 0, 57, 24, 0,
      48, 25, 0, 38, 24, 10, 48, 29, 10, 47, 27, 12, 41, 31, 15, 34, 26, 5, 30,
      23, 7, 39, 29, 12, 70, 46, 22, 74, 51, 35, 18, 10, 4, 12, 9, 0, 25, 17, 5,
      32, 22, 16, 76, 46, 4, 60, 29, 2, 30, 21, 2, 25, 18, 5, 84, 45, 3, 81, 50,
      0, 237, 201, 146, 242, 206, 158, 246, 214, 169, 247, 219, 177, 244, 219,
      176, 249, 217, 176, 246, 218, 173, 248, 219, 177, 250, 220, 175, 250, 222,
      178, 250, 222, 179, 249, 222, 180, 249, 224, 183, 249, 222, 179, 250, 222,
      181, 251, 220, 176, 250, 220, 175, 249, 222, 180, 249, 220, 176, 249, 222,
      178, 250, 222, 177, 251, 221, 176, 249, 222, 180, 247, 222, 178, 249, 218,
      173, 91, 69, 41, 66, 51, 12, 69, 50, 12, 53, 25, 0, 24, 18, 1, 16, 12, 3,
      14, 9, 2, 29, 24, 15, 26, 19, 13, 27, 20, 15, 34, 27, 21, 59, 41, 27, 63,
      53, 44, 27, 18, 11, 10, 6, 0, 12, 7, 0, 19, 14, 0, 135, 73, 1, 24, 15, 0,
      67, 34, 1, 49, 22, 0, 94, 70, 19, 70, 34, 0, 244, 207, 148, 245, 214, 170,
      246, 216, 172, 245, 216, 175, 244, 214, 173, 246, 214, 174, 247, 218, 173,
      249, 219, 177, 250, 221, 179, 250, 220, 176, 250, 221, 177, 249, 223, 181,
      248, 221, 177, 249, 222, 177, 250, 220, 178, 251, 219, 175, 250, 217, 173,
      250, 222, 178, 249, 224, 181, 250, 222, 179, 249, 219, 176, 249, 219, 173,
      250, 222, 180, 247, 221, 176, 250, 219, 174, 95, 70, 43, 59, 45, 16, 74,
      57, 20, 71, 55, 19, 75, 54, 12, 46, 18, 0, 18, 14, 0, 12, 10, 1, 11, 9, 0,
      12, 11, 5, 13, 11, 2, 16, 12, 1, 13, 12, 4, 17, 13, 1, 20, 15, 3, 97, 44,
      0, 105, 75, 14, 108, 80, 0, 102, 55, 2, 101, 60, 4, 91, 54, 1, 65, 34, 3,
      106, 84, 27, 244, 207, 155, 238, 207, 161, 248, 216, 169, 243, 210, 165,
      244, 212, 169, 245, 212, 169, 244, 211, 170, 247, 218, 175, 247, 218, 174,
      248, 219, 174, 250, 221, 176, 250, 220, 177, 250, 219, 173, 248, 220, 175,
      249, 222, 178, 250, 218, 174, 250, 221, 175, 249, 221, 176, 249, 221, 179,
      249, 220, 179, 250, 221, 177, 250, 222, 182, 249, 219, 173, 250, 220, 175,
      249, 219, 174, 80, 32, 21, 62, 49, 13, 69, 54, 19, 74, 58, 20, 79, 59, 20,
      68, 51, 21, 61, 47, 3, 65, 46, 2, 87, 56, 17, 94, 69, 15, 92, 69, 21, 91,
      72, 11, 96, 55, 2, 97, 52, 0, 90, 51, 7, 105, 61, 0, 91, 56, 4, 99, 57, 0,
      99, 54, 10, 113, 62, 5, 102, 59, 2, 59, 30, 3, 113, 89, 35, 243, 203, 148,
      235, 200, 146, 242, 211, 165, 248, 211, 167, 245, 211, 166, 244, 210, 165,
      246, 213, 171, 246, 214, 172, 248, 217, 173, 248, 217, 172, 250, 219, 175,
      249, 218, 174, 251, 218, 172, 249, 220, 177, 249, 220, 176, 250, 219, 176,
      249, 219, 176, 246, 220, 177, 246, 217, 176, 249, 220, 177, 249, 220, 177,
      249, 221, 178, 248, 222, 176, 249, 219, 175, 248, 216, 172, 77, 33, 18,
      63, 46, 2, 64, 48, 15, 68, 53, 17, 73, 58, 22, 69, 55, 19, 63, 49, 21, 63,
      50, 9, 82, 63, 19, 69, 49, 8, 85, 41, 4, 93, 50, 7, 97, 53, 14, 121, 65,
      13, 125, 69, 13, 141, 77, 15, 127, 66, 9, 141, 74, 8, 138, 74, 10, 121,
      64, 9, 111, 55, 0, 82, 41, 4, 106, 82, 21, 229, 192, 139, 243, 206, 154,
      243, 209, 162, 245, 211, 166, 246, 210, 163, 245, 206, 160, 243, 212, 169,
      245, 212, 167, 247, 214, 169, 247, 216, 171, 250, 217, 174, 248, 218, 173,
      250, 219, 174, 249, 218, 175, 248, 217, 175, 249, 217, 174, 247, 215, 172,
      247, 216, 172, 247, 218, 177, 249, 219, 175, 248, 217, 175, 249, 219, 174,
      247, 216, 175, 249, 218, 174, 248, 216, 171, 82, 42, 19, 54, 27, 3, 33,
      18, 0, 66, 50, 18, 68, 52, 17, 67, 51, 18, 70, 54, 18, 68, 53, 19, 74, 55,
      25, 62, 42, 8, 129, 68, 8, 134, 70, 8, 128, 69, 13, 127, 67, 5, 116, 56,
      2, 118, 62, 6, 134, 72, 10, 76, 52, 14, 68, 47, 13, 70, 46, 7, 73, 48, 9,
      63, 37, 3, 74, 43, 0, 114, 64, 25, 196, 129, 67, 242, 202, 153, 243, 209,
      158, 246, 210, 162, 243, 208, 163, 245, 209, 168, 244, 209, 164, 244, 210,
      166, 247, 214, 169, 246, 213, 170, 247, 216, 172, 248, 215, 169, 248, 215,
      171, 249, 216, 173, 249, 214, 169, 247, 214, 169, 248, 216, 172, 247, 215,
      171, 248, 214, 169, 248, 216, 171, 246, 213, 168, 247, 215, 168, 246, 216,
      171, 248, 215, 172, 138, 52, 36, 61, 37, 11, 29, 19, 8, 37, 20, 10, 53,
      24, 15, 67, 52, 17, 68, 48, 13, 67, 52, 18, 72, 56, 23, 65, 42, 8, 130,
      69, 14, 98, 61, 9, 69, 50, 10, 62, 38, 3, 58, 38, 6, 26, 22, 10, 27, 18,
      10, 26, 16, 4, 23, 17, 3, 28, 21, 8, 33, 20, 4, 48, 26, 0, 89, 40, 0, 112,
      54, 12, 132, 68, 25, 138, 70, 20, 243, 205, 156, 241, 204, 159, 243, 202,
      156, 239, 200, 156, 240, 203, 161, 239, 204, 160, 242, 205, 161, 244, 207,
      163, 243, 206, 163, 246, 210, 167, 246, 211, 167, 243, 210, 163, 245, 210,
      165, 244, 210, 162, 248, 214, 168, 246, 210, 162, 247, 213, 166, 243, 211,
      170, 243, 211, 170, 247, 214, 171, 247, 213, 168, 246, 213, 168, 126, 35,
      20, 130, 48, 27, 123, 35, 25, 92, 27, 19, 52, 36, 24, 51, 25, 14, 44, 23,
      11, 61, 42, 6, 91, 73, 23, 51, 39, 9, 24, 20, 10, 22, 16, 10, 24, 19, 13,
      23, 16, 7, 20, 14, 8, 25, 17, 8, 28, 20, 11, 53, 30, 11, 97, 53, 23, 133,
      74, 27, 131, 75, 31, 90, 46, 9, 66, 42, 5, 50, 31, 5, 77, 42, 13, 125, 57,
      8, 232, 186, 137, 229, 186, 141, 234, 184, 126, 234, 186, 129, 232, 184,
      135, 228, 189, 135, 227, 189, 136, 231, 187, 137, 233, 189, 139, 233, 186,
      138, 234, 186, 137, 240, 196, 147, 236, 189, 130, 236, 188, 139, 239, 189,
      136, 239, 192, 143, 240, 193, 142, 237, 195, 145, 236, 195, 150, 238, 196,
      151, 238, 200, 158, 243, 204, 156, 106, 32, 18, 79, 38, 23, 143, 47, 30,
      131, 48, 28, 130, 45, 28, 69, 28, 17, 33, 18, 11, 44, 26, 8, 57, 29, 9,
      29, 22, 11, 30, 21, 15, 33, 22, 15, 65, 37, 18, 85, 45, 17, 136, 74, 34,
      130, 73, 27, 81, 45, 14, 86, 47, 20, 77, 43, 12, 83, 47, 12, 92, 55, 19,
      52, 29, 10, 36, 25, 2, 63, 33, 7, 113, 60, 20, 204, 122, 56, 208, 127, 61,
      231, 163, 90, 239, 190, 129, 234, 185, 129, 220, 175, 133, 235, 195, 140,
      240, 198, 145, 245, 203, 151, 244, 203, 151, 245, 208, 160, 238, 199, 140,
      239, 196, 152, 242, 202, 153, 247, 205, 157, 244, 202, 154, 240, 198, 148,
      238, 192, 143, 234, 192, 146, 238, 178, 111, 243, 199, 150, 239, 177, 112,
      243, 181, 122, 62, 31, 12, 59, 37, 14, 86, 37, 20, 103, 36, 15, 67, 37,
      18, 69, 36, 9, 44, 28, 16, 39, 23, 5, 46, 26, 11, 94, 48, 20, 89, 47, 23,
      57, 39, 14, 64, 43, 13, 72, 40, 14, 74, 45, 14, 56, 32, 15, 54, 31, 11,
      61, 41, 14, 62, 39, 15, 55, 36, 17, 52, 34, 15, 65, 43, 22, 50, 33, 12,
      67, 40, 9, 121, 58, 15, 231, 178, 128, 241, 201, 149, 239, 200, 147, 228,
      191, 147, 241, 192, 136, 236, 201, 144, 242, 189, 123, 242, 209, 159, 243,
      210, 167, 239, 203, 158, 239, 201, 159, 243, 204, 156, 241, 207, 167, 229,
      181, 120, 240, 190, 137, 244, 210, 166, 243, 209, 167, 248, 213, 170, 244,
      211, 168, 247, 215, 170, 241, 208, 165, 247, 217, 174, 248, 218, 177, 58,
      38, 14, 56, 28, 10, 54, 32, 11, 56, 34, 12, 37, 24, 14, 42, 22, 10, 47,
      27, 13, 47, 34, 17, 50, 32, 16, 70, 42, 19, 54, 35, 15, 49, 34, 14, 56,
      38, 16, 50, 37, 20, 55, 36, 17, 59, 31, 13, 123, 80, 35, 126, 93, 40, 134,
      101, 45, 130, 98, 50, 106, 73, 38, 113, 84, 42, 50, 25, 2, 66, 42, 7, 109,
      57, 16, 160, 101, 59, 201, 154, 111, 203, 160, 118, 217, 169, 128, 215,
      170, 126, 192, 140, 78, 211, 144, 81, 225, 177, 113, 222, 175, 131, 213,
      166, 120, 210, 150, 70, 209, 162, 115, 221, 173, 120, 231, 183, 141, 213,
      166, 122, 201, 144, 99, 227, 182, 132, 225, 178, 124, 214, 163, 116, 226,
      183, 140, 217, 165, 101, 190, 134, 83, 223, 184, 143, 57, 29, 6, 60, 32,
      11, 75, 41, 14, 60, 37, 15, 66, 36, 13, 45, 28, 12, 54, 32, 11, 81, 49,
      24, 36, 31, 12, 52, 34, 16, 59, 41, 21, 106, 81, 37, 112, 86, 41, 116, 92,
      41, 108, 78, 36, 42, 27, 7, 73, 41, 11, 118, 87, 39, 119, 95, 42, 129, 98,
      47, 125, 95, 42, 124, 93, 41, 48, 29, 0, 72, 44, 7, 124, 65, 25, 212, 159,
      109, 224, 172, 112, 236, 180, 117, 239, 203, 154, 243, 205, 158, 239, 206,
      159, 240, 202, 149, 240, 191, 133, 244, 204, 154, 243, 205, 156, 246, 209,
      160, 248, 212, 167, 241, 205, 161, 241, 201, 152, 241, 189, 135, 240, 191,
      133, 245, 204, 152, 239, 210, 166, 239, 203, 161, 240, 189, 122, 235, 190,
      141, 242, 208, 162, 246, 209, 163, 76, 39, 11, 67, 35, 9, 66, 35, 9, 75,
      38, 10, 76, 41, 16, 61, 33, 9, 62, 35, 14, 74, 50, 20, 61, 39, 14, 83, 63,
      36, 93, 76, 28, 103, 80, 34, 98, 82, 35, 115, 89, 39, 99, 70, 33, 44, 28,
      9, 68, 38, 12, 73, 56, 27, 67, 44, 22, 65, 44, 18, 63, 49, 23, 57, 37, 17,
      37, 32, 16, 80, 47, 15, 114, 60, 25, 226, 187, 144, 231, 189, 144, 220,
      182, 143, 234, 196, 153, 240, 202, 153, 226, 189, 147, 237, 200, 154, 238,
      198, 152, 228, 175, 114, 236, 188, 125, 243, 203, 153, 244, 204, 153, 243,
      207, 158, 246, 213, 164, 241, 206, 166, 248, 213, 170, 242, 211, 165, 248,
      215, 169, 246, 211, 169, 247, 210, 165, 240, 205, 160, 244, 203, 159, 247,
      208, 161,
    ],
  },
  phone: {
    width: 2021,
    height: 778,
    columns: 48,
    rows: 28,
    rgb: [
      140, 95, 54, 129, 83, 49, 144, 95, 55, 50, 88, 69, 103, 63, 33, 60, 96,
      95, 64, 89, 107, 56, 82, 115, 40, 48, 53, 41, 45, 46, 88, 108, 55, 69, 76,
      85, 64, 82, 95, 66, 120, 161, 38, 37, 43, 70, 92, 106, 74, 102, 89, 185,
      144, 96, 236, 203, 152, 242, 207, 162, 241, 208, 163, 244, 208, 161, 244,
      209, 166, 246, 212, 168, 246, 213, 168, 245, 214, 169, 246, 213, 168, 243,
      210, 167, 245, 212, 167, 244, 214, 168, 247, 213, 166, 246, 213, 167, 248,
      215, 170, 246, 214, 169, 248, 214, 169, 247, 212, 167, 246, 212, 162, 246,
      215, 171, 248, 215, 169, 245, 212, 164, 246, 210, 165, 246, 212, 160, 246,
      213, 168, 245, 213, 169, 246, 215, 170, 248, 214, 168, 246, 211, 163, 243,
      206, 157, 95, 15, 1, 76, 13, 0, 98, 17, 1, 49, 45, 19, 109, 68, 36, 73,
      112, 108, 54, 68, 77, 38, 49, 55, 32, 42, 53, 36, 47, 47, 58, 78, 54, 42,
      55, 54, 56, 77, 86, 69, 135, 165, 30, 37, 40, 42, 52, 59, 82, 113, 92,
      193, 149, 103, 240, 207, 162, 243, 209, 165, 244, 209, 165, 246, 212, 169,
      245, 213, 169, 247, 213, 170, 248, 216, 173, 248, 217, 173, 246, 215, 170,
      246, 216, 174, 247, 217, 174, 248, 220, 175, 246, 215, 169, 249, 216, 171,
      248, 217, 172, 248, 216, 171, 249, 216, 171, 246, 215, 171, 246, 213, 168,
      246, 215, 170, 247, 215, 172, 247, 216, 171, 248, 215, 170, 247, 217, 172,
      245, 216, 171, 246, 216, 173, 246, 213, 168, 249, 213, 168, 247, 212, 164,
      246, 210, 162, 82, 11, 0, 73, 12, 0, 80, 14, 0, 52, 40, 15, 95, 58, 29,
      81, 108, 97, 36, 42, 56, 37, 61, 82, 29, 42, 52, 40, 38, 38, 86, 115, 72,
      50, 60, 61, 54, 61, 77, 88, 107, 120, 27, 38, 44, 32, 36, 46, 114, 108,
      78, 179, 136, 93, 243, 212, 168, 243, 210, 165, 244, 209, 164, 244, 212,
      169, 246, 213, 170, 248, 217, 174, 249, 219, 175, 247, 219, 174, 246, 218,
      173, 246, 219, 177, 249, 218, 176, 248, 217, 172, 249, 217, 172, 250, 220,
      177, 246, 218, 171, 247, 218, 173, 247, 216, 169, 248, 218, 173, 248, 217,
      171, 249, 218, 170, 245, 217, 172, 246, 217, 172, 247, 216, 173, 248, 217,
      173, 248, 216, 174, 248, 214, 170, 246, 214, 169, 248, 213, 166, 245, 211,
      163, 246, 212, 164, 93, 10, 0, 64, 13, 1, 97, 13, 0, 26, 32, 2, 93, 58,
      25, 83, 72, 53, 34, 53, 66, 43, 65, 64, 41, 53, 54, 50, 52, 51, 109, 84,
      43, 67, 74, 83, 82, 92, 80, 77, 78, 70, 32, 42, 50, 31, 54, 43, 102, 75,
      49, 189, 124, 68, 239, 210, 164, 245, 213, 168, 243, 212, 168, 246, 214,
      170, 247, 216, 172, 246, 217, 175, 249, 218, 176, 248, 219, 177, 249, 216,
      171, 248, 219, 177, 248, 219, 174, 249, 221, 178, 248, 221, 176, 245, 218,
      173, 250, 220, 175, 248, 219, 174, 248, 218, 173, 248, 217, 173, 247, 220,
      177, 245, 220, 174, 249, 218, 174, 247, 219, 174, 248, 219, 175, 249, 218,
      176, 247, 219, 174, 249, 217, 172, 248, 216, 171, 248, 216, 171, 247, 216,
      171, 247, 214, 169, 88, 13, 0, 73, 8, 0, 106, 12, 0, 18, 46, 20, 113, 70,
      35, 52, 67, 72, 33, 44, 55, 39, 60, 77, 35, 41, 32, 37, 44, 45, 63, 83,
      56, 56, 66, 75, 46, 70, 98, 47, 65, 41, 21, 36, 31, 24, 32, 33, 54, 80,
      76, 206, 149, 90, 246, 214, 170, 244, 214, 168, 245, 214, 168, 246, 215,
      170, 247, 215, 171, 246, 216, 171, 248, 220, 177, 250, 219, 176, 247, 220,
      174, 248, 219, 177, 248, 223, 177, 249, 217, 176, 248, 220, 176, 248, 218,
      174, 249, 224, 177, 249, 220, 176, 248, 220, 175, 249, 220, 174, 248, 220,
      175, 248, 221, 171, 249, 220, 175, 246, 222, 178, 248, 220, 176, 250, 222,
      176, 248, 217, 172, 247, 217, 172, 248, 219, 176, 247, 217, 172, 244, 214,
      169, 245, 213, 168, 95, 14, 0, 63, 16, 0, 109, 19, 3, 18, 40, 19, 115, 71,
      36, 40, 57, 42, 31, 42, 34, 34, 50, 31, 33, 41, 30, 24, 37, 11, 66, 60,
      18, 47, 59, 25, 34, 55, 72, 35, 53, 60, 24, 31, 39, 22, 35, 44, 41, 67,
      68, 203, 145, 79, 247, 214, 169, 246, 214, 168, 241, 213, 166, 247, 218,
      171, 250, 217, 172, 247, 218, 172, 246, 217, 174, 248, 219, 175, 249, 222,
      179, 248, 222, 178, 249, 221, 178, 248, 220, 174, 246, 216, 170, 249, 221,
      177, 248, 221, 177, 247, 223, 177, 249, 219, 175, 249, 218, 173, 249, 219,
      172, 249, 220, 173, 248, 220, 176, 247, 221, 177, 248, 220, 175, 248, 218,
      173, 247, 219, 176, 249, 217, 172, 248, 219, 175, 248, 218, 173, 245, 215,
      172, 245, 212, 169, 134, 88, 51, 126, 78, 40, 54, 41, 0, 47, 52, 8, 114,
      67, 0, 121, 59, 0, 109, 41, 0, 85, 34, 0, 92, 38, 0, 89, 33, 0, 46, 20, 0,
      34, 19, 0, 29, 43, 56, 32, 46, 24, 33, 39, 22, 26, 36, 37, 42, 58, 71,
      189, 138, 76, 246, 216, 171, 246, 214, 166, 247, 213, 169, 249, 217, 171,
      250, 217, 171, 249, 220, 174, 249, 219, 175, 247, 220, 177, 249, 223, 178,
      249, 222, 176, 247, 220, 177, 247, 217, 171, 248, 218, 175, 249, 222, 178,
      247, 219, 173, 249, 223, 176, 249, 222, 178, 249, 221, 173, 246, 219, 171,
      247, 221, 172, 248, 222, 177, 248, 219, 175, 250, 220, 173, 247, 218, 172,
      248, 219, 175, 246, 219, 175, 248, 219, 174, 247, 218, 175, 247, 217, 172,
      246, 213, 168, 97, 17, 5, 78, 17, 1, 47, 18, 0, 48, 26, 0, 67, 24, 0, 71,
      30, 0, 80, 31, 0, 109, 47, 0, 126, 54, 0, 114, 49, 0, 53, 22, 0, 40, 26,
      0, 38, 50, 21, 53, 54, 0, 43, 44, 0, 35, 44, 16, 47, 64, 44, 166, 140, 89,
      247, 214, 171, 248, 217, 170, 249, 217, 171, 248, 217, 171, 249, 219, 173,
      247, 220, 174, 245, 213, 166, 248, 219, 173, 249, 221, 175, 249, 221, 175,
      250, 222, 178, 250, 221, 176, 249, 220, 175, 249, 222, 177, 249, 223, 178,
      248, 220, 176, 250, 221, 175, 248, 222, 176, 249, 221, 174, 249, 222, 176,
      246, 220, 173, 251, 222, 176, 249, 222, 176, 248, 221, 175, 247, 220, 174,
      249, 218, 174, 248, 218, 174, 248, 218, 173, 246, 216, 171, 246, 215, 170,
      107, 21, 0, 65, 14, 1, 56, 38, 0, 90, 34, 0, 103, 46, 0, 134, 63, 0, 149,
      67, 0, 152, 72, 1, 179, 87, 4, 135, 56, 0, 71, 30, 0, 37, 42, 0, 42, 50,
      2, 42, 26, 0, 35, 20, 0, 46, 44, 0, 49, 40, 0, 100, 49, 0, 247, 217, 172,
      248, 216, 170, 248, 216, 170, 245, 219, 172, 247, 215, 170, 247, 218, 172,
      248, 221, 176, 246, 218, 174, 248, 220, 174, 250, 221, 175, 249, 224, 180,
      249, 222, 179, 248, 221, 176, 251, 221, 176, 248, 221, 173, 249, 221, 176,
      249, 220, 175, 247, 222, 176, 248, 222, 176, 250, 221, 174, 251, 221, 174,
      250, 222, 177, 248, 223, 177, 248, 221, 174, 249, 219, 173, 248, 218, 171,
      248, 218, 173, 246, 214, 169, 247, 218, 173, 248, 217, 171, 76, 10, 0, 49,
      7, 0, 50, 37, 0, 123, 56, 0, 154, 74, 0, 153, 76, 0, 172, 86, 6, 177, 84,
      2, 179, 87, 1, 103, 42, 0, 47, 34, 0, 45, 42, 1, 49, 47, 1, 29, 24, 0, 19,
      18, 0, 45, 34, 0, 64, 60, 0, 188, 132, 62, 249, 219, 173, 249, 217, 168,
      247, 218, 172, 249, 217, 172, 247, 218, 172, 248, 219, 172, 250, 221, 175,
      247, 220, 172, 246, 220, 174, 248, 222, 176, 248, 222, 178, 249, 222, 178,
      246, 217, 175, 250, 222, 177, 247, 218, 171, 250, 222, 176, 247, 221, 172,
      248, 218, 169, 249, 218, 172, 249, 222, 174, 251, 220, 174, 250, 223, 176,
      246, 221, 175, 248, 220, 175, 249, 221, 174, 248, 219, 173, 247, 221, 175,
      248, 217, 171, 249, 219, 174, 247, 217, 171, 82, 14, 4, 53, 12, 3, 75, 47,
      0, 147, 66, 0, 158, 75, 0, 155, 78, 0, 166, 76, 1, 164, 78, 0, 126, 57, 0,
      90, 39, 0, 55, 50, 0, 43, 41, 40, 44, 22, 0, 38, 25, 0, 16, 11, 0, 27, 25,
      4, 59, 60, 31, 215, 158, 94, 247, 217, 171, 248, 217, 167, 245, 217, 169,
      245, 216, 169, 248, 218, 170, 249, 218, 173, 249, 221, 174, 245, 221, 174,
      249, 219, 176, 247, 220, 173, 247, 219, 174, 247, 219, 172, 249, 221, 176,
      249, 218, 173, 246, 220, 174, 249, 220, 169, 247, 220, 174, 249, 217, 172,
      248, 221, 175, 249, 221, 175, 251, 223, 176, 250, 221, 176, 247, 220, 173,
      247, 217, 169, 247, 220, 176, 246, 220, 171, 247, 220, 175, 248, 220, 175,
      248, 216, 170, 247, 216, 169, 65, 11, 0, 63, 15, 0, 82, 54, 0, 152, 70, 0,
      157, 71, 0, 164, 77, 0, 160, 78, 1, 154, 69, 0, 110, 49, 0, 77, 29, 0,
      108, 50, 0, 106, 94, 70, 65, 37, 1, 59, 35, 0, 156, 110, 46, 50, 52, 44,
      115, 105, 77, 200, 158, 99, 249, 216, 171, 248, 215, 167, 246, 215, 168,
      248, 217, 171, 250, 217, 172, 250, 219, 174, 248, 220, 174, 247, 221, 178,
      250, 222, 176, 247, 220, 174, 247, 220, 174, 249, 220, 172, 249, 222, 178,
      248, 221, 175, 249, 220, 174, 248, 218, 172, 249, 220, 171, 250, 221, 175,
      249, 221, 174, 249, 221, 174, 245, 221, 177, 248, 219, 174, 249, 217, 172,
      247, 214, 168, 246, 220, 174, 249, 222, 175, 247, 219, 173, 246, 219, 171,
      248, 218, 170, 248, 217, 172, 63, 15, 4, 63, 42, 0, 119, 56, 0, 144, 65,
      0, 157, 75, 1, 152, 71, 1, 150, 67, 0, 147, 66, 0, 88, 39, 0, 59, 30, 0,
      56, 17, 0, 129, 94, 25, 101, 57, 0, 133, 74, 8, 193, 126, 27, 117, 93, 60,
      98, 85, 44, 223, 169, 100, 249, 217, 169, 248, 219, 174, 248, 216, 169,
      247, 216, 169, 247, 219, 173, 249, 219, 172, 247, 217, 171, 247, 216, 171,
      249, 220, 175, 248, 221, 172, 248, 217, 172, 245, 219, 175, 248, 219, 172,
      249, 221, 176, 249, 218, 171, 248, 218, 171, 248, 221, 175, 250, 220, 175,
      248, 216, 172, 249, 221, 175, 248, 222, 175, 250, 220, 175, 248, 218, 171,
      248, 219, 173, 250, 220, 172, 246, 218, 171, 245, 217, 170, 243, 217, 169,
      247, 217, 172, 245, 207, 157, 62, 15, 0, 55, 26, 0, 116, 46, 0, 134, 58,
      0, 151, 66, 0, 73, 39, 3, 52, 34, 6, 60, 33, 0, 35, 6, 0, 66, 27, 0, 13,
      3, 0, 16, 8, 6, 54, 29, 0, 88, 31, 0, 112, 31, 0, 123, 37, 0, 90, 65, 43,
      209, 164, 111, 242, 211, 165, 247, 216, 169, 249, 217, 171, 247, 217, 172,
      248, 217, 170, 248, 217, 171, 249, 217, 172, 248, 217, 172, 248, 219, 175,
      250, 220, 175, 246, 220, 174, 247, 220, 175, 249, 218, 173, 248, 218, 174,
      249, 219, 173, 249, 219, 174, 248, 220, 173, 249, 221, 174, 249, 217, 172,
      247, 220, 173, 248, 219, 172, 250, 221, 175, 248, 220, 174, 250, 220, 174,
      250, 219, 172, 249, 216, 167, 248, 217, 173, 247, 215, 169, 246, 217, 173,
      246, 215, 170, 48, 21, 2, 43, 13, 0, 68, 30, 0, 52, 24, 0, 21, 18, 2, 26,
      19, 6, 55, 37, 12, 38, 24, 11, 19, 12, 0, 25, 19, 2, 11, 4, 0, 21, 12, 0,
      60, 34, 1, 82, 43, 10, 119, 71, 27, 165, 119, 83, 166, 114, 63, 183, 139,
      79, 246, 214, 166, 243, 215, 168, 247, 217, 170, 250, 218, 173, 248, 217,
      172, 247, 217, 172, 247, 218, 172, 247, 216, 171, 246, 221, 174, 248, 219,
      174, 246, 218, 174, 247, 220, 175, 246, 219, 173, 249, 218, 173, 248, 218,
      172, 250, 219, 173, 248, 217, 170, 248, 220, 176, 250, 219, 172, 247, 221,
      174, 248, 216, 171, 250, 219, 173, 249, 219, 174, 250, 220, 173, 248, 216,
      166, 246, 217, 171, 247, 218, 172, 248, 216, 169, 248, 216, 170, 246, 212,
      166, 57, 35, 8, 10, 5, 0, 13, 7, 0, 32, 20, 0, 37, 20, 3, 40, 22, 1, 61,
      26, 0, 55, 17, 0, 42, 27, 0, 16, 8, 0, 12, 2, 0, 18, 9, 0, 31, 17, 0, 61,
      31, 11, 146, 102, 61, 149, 99, 51, 142, 105, 53, 139, 96, 61, 246, 212,
      167, 249, 217, 170, 248, 215, 165, 247, 218, 173, 249, 217, 172, 248, 218,
      170, 247, 219, 173, 248, 218, 173, 248, 220, 175, 247, 219, 174, 249, 220,
      174, 248, 219, 173, 246, 219, 173, 246, 218, 174, 249, 219, 172, 248, 217,
      172, 248, 219, 173, 248, 219, 172, 246, 219, 171, 249, 219, 174, 247, 219,
      174, 249, 219, 173, 249, 218, 172, 248, 220, 174, 247, 217, 171, 248, 218,
      172, 247, 217, 170, 247, 215, 169, 244, 213, 168, 246, 214, 166, 106, 63,
      31, 49, 18, 0, 37, 12, 0, 15, 13, 0, 47, 31, 6, 32, 19, 5, 30, 20, 0, 52,
      33, 9, 75, 48, 27, 7, 1, 0, 24, 17, 9, 35, 19, 0, 35, 18, 0, 13, 8, 0, 72,
      31, 0, 233, 192, 138, 234, 193, 139, 223, 183, 130, 246, 212, 166, 244,
      211, 166, 245, 215, 167, 249, 217, 172, 249, 219, 172, 249, 217, 171, 248,
      218, 174, 250, 217, 171, 248, 217, 173, 249, 218, 173, 249, 218, 173, 250,
      221, 173, 248, 220, 175, 248, 219, 171, 249, 217, 169, 248, 219, 173, 248,
      219, 173, 247, 218, 173, 248, 218, 172, 248, 218, 171, 248, 215, 167, 249,
      218, 173, 248, 218, 173, 248, 220, 174, 247, 217, 171, 248, 218, 171, 247,
      216, 168, 248, 215, 167, 246, 213, 168, 247, 215, 170, 122, 82, 50, 65,
      47, 9, 69, 44, 0, 11, 11, 0, 8, 5, 0, 8, 8, 0, 13, 7, 2, 14, 9, 1, 4, 5,
      0, 11, 6, 0, 26, 14, 0, 105, 56, 1, 71, 36, 3, 98, 67, 0, 98, 70, 0, 237,
      201, 153, 240, 206, 154, 245, 210, 162, 245, 210, 165, 246, 213, 168, 247,
      215, 170, 250, 217, 172, 248, 215, 169, 247, 216, 171, 247, 215, 169, 247,
      218, 171, 247, 214, 171, 249, 216, 171, 249, 219, 172, 249, 222, 175, 250,
      219, 173, 247, 218, 172, 249, 218, 172, 249, 218, 173, 248, 219, 171, 248,
      219, 174, 248, 218, 172, 249, 219, 174, 248, 219, 174, 247, 216, 171, 247,
      214, 170, 248, 218, 169, 248, 219, 174, 248, 218, 172, 247, 216, 171, 247,
      213, 167, 247, 213, 170, 242, 211, 165, 99, 44, 28, 61, 45, 11, 76, 57,
      12, 73, 52, 10, 64, 25, 0, 40, 14, 0, 9, 8, 0, 8, 6, 0, 20, 11, 0, 64, 39,
      0, 79, 33, 0, 86, 45, 0, 71, 31, 0, 52, 19, 0, 86, 38, 0, 242, 204, 154,
      238, 198, 146, 236, 200, 151, 243, 206, 157, 243, 210, 163, 248, 215, 169,
      248, 214, 166, 246, 215, 169, 249, 216, 169, 248, 215, 168, 247, 217, 171,
      247, 213, 165, 248, 217, 171, 248, 218, 170, 246, 220, 174, 248, 218, 172,
      248, 216, 171, 247, 218, 172, 249, 216, 170, 249, 218, 169, 249, 219, 173,
      249, 219, 174, 249, 219, 172, 249, 216, 170, 246, 217, 171, 248, 216, 171,
      249, 219, 173, 248, 216, 172, 249, 216, 170, 249, 216, 168, 247, 215, 169,
      247, 213, 168, 245, 210, 159, 79, 15, 3, 62, 26, 0, 63, 47, 10, 80, 61,
      14, 61, 45, 0, 67, 49, 0, 77, 40, 0, 57, 29, 0, 82, 41, 0, 72, 36, 0, 82,
      42, 3, 115, 62, 0, 129, 70, 9, 82, 36, 0, 101, 48, 0, 240, 203, 152, 240,
      201, 149, 243, 206, 153, 245, 210, 158, 245, 211, 162, 247, 212, 164, 246,
      213, 167, 245, 211, 165, 245, 211, 166, 247, 213, 167, 248, 218, 171, 247,
      214, 167, 249, 214, 170, 247, 215, 170, 247, 218, 174, 246, 216, 170, 246,
      214, 163, 248, 214, 168, 247, 213, 168, 250, 218, 172, 247, 216, 169, 250,
      216, 170, 249, 217, 171, 249, 215, 170, 247, 215, 173, 248, 214, 167, 247,
      216, 171, 246, 212, 167, 248, 212, 167, 248, 214, 169, 245, 211, 166, 245,
      211, 165, 244, 211, 166, 74, 31, 10, 33, 16, 0, 65, 45, 8, 72, 53, 10, 70,
      52, 12, 66, 52, 6, 50, 33, 0, 126, 54, 0, 121, 58, 0, 131, 66, 0, 110, 56,
      0, 135, 72, 4, 132, 69, 5, 58, 33, 0, 99, 47, 0, 231, 197, 144, 236, 196,
      145, 243, 203, 151, 244, 204, 150, 244, 208, 161, 244, 209, 162, 246, 211,
      166, 245, 211, 166, 246, 209, 164, 245, 209, 162, 246, 213, 167, 245, 210,
      161, 242, 208, 162, 248, 214, 171, 248, 213, 166, 247, 212, 165, 243, 212,
      168, 245, 210, 166, 247, 213, 167, 248, 213, 167, 248, 214, 168, 248, 216,
      170, 246, 214, 169, 247, 214, 170, 246, 213, 168, 247, 216, 172, 245, 212,
      164, 246, 212, 167, 248, 214, 170, 246, 212, 167, 246, 213, 166, 245, 212,
      165, 245, 209, 164, 134, 31, 2, 36, 17, 0, 31, 11, 0, 50, 15, 7, 71, 51,
      7, 66, 51, 9, 48, 38, 0, 121, 57, 0, 124, 61, 0, 48, 30, 0, 55, 35, 0, 21,
      20, 0, 26, 17, 0, 28, 22, 0, 56, 36, 0, 109, 61, 25, 193, 121, 48, 230,
      193, 141, 243, 204, 152, 243, 205, 155, 245, 208, 158, 243, 206, 156, 242,
      204, 155, 243, 205, 156, 244, 208, 159, 244, 207, 157, 244, 208, 157, 245,
      208, 159, 246, 211, 163, 241, 205, 160, 241, 205, 156, 245, 209, 161, 245,
      210, 163, 244, 208, 164, 246, 210, 165, 245, 209, 162, 240, 206, 158, 245,
      207, 158, 244, 208, 162, 243, 204, 159, 244, 209, 164, 243, 209, 160, 245,
      210, 163, 246, 211, 164, 246, 213, 167, 241, 209, 161, 242, 208, 161, 245,
      207, 161, 131, 32, 14, 142, 29, 12, 67, 19, 7, 50, 10, 2, 40, 16, 0, 65,
      47, 0, 39, 27, 0, 20, 17, 0, 23, 19, 0, 23, 15, 1, 21, 16, 0, 26, 17, 0,
      38, 21, 1, 34, 15, 0, 56, 23, 0, 66, 34, 4, 74, 33, 6, 214, 164, 118, 206,
      164, 116, 220, 176, 118, 219, 164, 112, 212, 167, 118, 217, 170, 118, 215,
      171, 122, 219, 166, 113, 216, 168, 119, 221, 176, 121, 229, 179, 117, 230,
      180, 122, 226, 180, 131, 224, 180, 133, 218, 168, 117, 223, 179, 134, 224,
      183, 138, 219, 170, 119, 212, 166, 116, 217, 172, 118, 228, 177, 123, 222,
      176, 125, 208, 169, 123, 220, 175, 127, 216, 173, 122, 212, 166, 117, 218,
      172, 121, 218, 174, 124, 218, 171, 118, 211, 167, 118, 219, 171, 123, 73,
      25, 0, 165, 114, 75, 128, 30, 6, 79, 27, 11, 30, 17, 0, 39, 18, 0, 27, 16,
      0, 24, 16, 3, 41, 23, 6, 72, 38, 11, 132, 67, 16, 59, 36, 4, 58, 39, 11,
      52, 38, 7, 25, 9, 0, 40, 25, 6, 107, 53, 8, 231, 173, 102, 234, 170, 88,
      227, 181, 132, 232, 184, 119, 235, 190, 131, 239, 195, 141, 238, 200, 149,
      236, 195, 147, 235, 189, 121, 235, 190, 131, 235, 191, 142, 239, 198, 146,
      239, 200, 148, 241, 199, 152, 240, 204, 155, 239, 197, 147, 236, 195, 143,
      234, 186, 120, 233, 191, 140, 237, 194, 149, 240, 202, 151, 234, 189, 137,
      242, 190, 132, 237, 196, 140, 241, 200, 146, 240, 187, 123, 241, 199, 148,
      240, 201, 151, 242, 204, 154, 238, 198, 149, 237, 195, 145, 42, 20, 0, 53,
      30, 8, 107, 23, 6, 75, 35, 2, 41, 23, 0, 40, 20, 0, 66, 30, 0, 42, 26, 4,
      48, 30, 4, 54, 37, 6, 48, 30, 1, 51, 28, 9, 42, 28, 8, 41, 22, 8, 16, 8,
      0, 58, 32, 0, 146, 80, 16, 194, 136, 72, 222, 172, 113, 227, 180, 125,
      225, 175, 109, 231, 180, 123, 237, 196, 144, 230, 185, 132, 228, 185, 134,
      223, 183, 129, 218, 179, 116, 234, 193, 140, 232, 179, 127, 218, 164, 95,
      225, 171, 106, 226, 183, 132, 228, 171, 102, 227, 170, 109, 228, 155, 86,
      229, 183, 127, 226, 184, 135, 230, 180, 129, 237, 187, 135, 236, 191, 135,
      238, 179, 113, 229, 170, 102, 237, 164, 89, 235, 190, 135, 242, 199, 149,
      218, 169, 95, 231, 177, 123, 219, 164, 112, 47, 22, 0, 37, 20, 0, 36, 13,
      0, 34, 20, 2, 45, 23, 0, 37, 24, 1, 44, 36, 4, 46, 31, 8, 46, 31, 12, 36,
      26, 3, 40, 24, 4, 113, 83, 34, 121, 89, 32, 105, 70, 25, 17, 9, 0, 58, 32,
      5, 153, 78, 20, 205, 160, 119, 199, 156, 114, 201, 156, 114, 193, 133, 74,
      205, 157, 111, 212, 164, 120, 200, 153, 109, 189, 136, 87, 182, 129, 79,
      186, 147, 100, 188, 141, 98, 189, 140, 97, 201, 150, 97, 191, 140, 85,
      199, 146, 90, 193, 145, 99, 192, 148, 86, 195, 143, 93, 196, 150, 102,
      206, 159, 116, 211, 164, 118, 199, 146, 101, 187, 143, 91, 195, 144, 91,
      201, 152, 91, 205, 157, 99, 193, 146, 97, 193, 146, 100, 194, 150, 101,
      191, 143, 95, 207, 162, 116, 52, 20, 2, 42, 22, 3, 41, 20, 0, 34, 22, 1,
      54, 27, 6, 20, 23, 2, 30, 23, 10, 53, 36, 17, 111, 86, 24, 76, 56, 17, 41,
      24, 0, 90, 42, 1, 111, 83, 31, 112, 86, 31, 18, 14, 0, 58, 37, 0, 165, 89,
      13, 181, 134, 90, 196, 149, 103, 211, 170, 125, 195, 132, 71, 235, 191,
      127, 236, 191, 134, 220, 179, 135, 245, 210, 159, 244, 194, 129, 238, 183,
      127, 235, 181, 117, 241, 194, 136, 241, 202, 153, 243, 197, 138, 236, 196,
      143, 232, 185, 120, 219, 177, 129, 240, 191, 130, 240, 187, 128, 234, 188,
      122, 241, 193, 133, 242, 205, 150, 230, 189, 143, 236, 179, 117, 234, 185,
      137, 238, 189, 121, 242, 198, 144, 237, 197, 137, 232, 185, 128, 232, 181,
      125, 232, 187, 138, 71, 34, 0, 56, 23, 0, 50, 21, 0, 55, 25, 1, 62, 27, 0,
      35, 28, 6, 90, 67, 11, 94, 73, 14, 96, 79, 14, 73, 52, 21, 46, 27, 2, 53,
      33, 7, 52, 31, 10, 42, 29, 9, 26, 16, 0, 58, 38, 6, 145, 70, 13, 224, 183,
      132, 224, 186, 141, 233, 194, 142, 229, 183, 134, 231, 184, 132, 240, 193,
      139, 231, 176, 116, 236, 193, 142, 236, 194, 144, 240, 202, 154, 240, 204,
      152, 240, 197, 146, 244, 204, 154, 239, 203, 148, 241, 198, 145, 235, 193,
      143, 234, 190, 140, 239, 197, 148, 239, 198, 143, 238, 197, 143, 243, 202,
      151, 237, 193, 142, 236, 195, 150, 230, 192, 145, 236, 196, 145, 237, 192,
      140, 238, 192, 140, 238, 195, 143, 235, 195, 144, 234, 193, 141, 232, 188,
      138,
    ],
  },
};

;
/* js/day-09-services.js */
"use strict";
/* Версионированная попытка дня9: свои данные, без очистки комнаты и других дней. */
window.AdventDay09Store = (() => {
  const key = "winter-advent.day09",
    contentVersion = "songs-24-v70-09";
  const songs = Day09Data.songs,
    byId = new Map(songs.map((s) => [s.id, s]));
  const groups = [...new Set(songs.map((s) => s.group))];
  let value = null,
    available = true,
    kind = "",
    acknowledged = false;
  function fresh() {
    return {
      schema: 1,
      contentVersion,
      view: "cover",
      round: [],
      options: [],
      index: 0,
      results: [],
      hints: [],
      modes: [],
      queues: {},
      last: {},
      remaining: 2000,
    };
  }
  function validate(raw) {
    if (
      !raw ||
      raw.schema !== 1 ||
      raw.contentVersion !== contentVersion ||
      !["cover", "question", "result"].includes(raw.view)
    )
      return null;
    for (const name of ["round", "options", "results", "hints", "modes"])
      if (!Array.isArray(raw[name])) return null;
    if (
      !raw.queues ||
      typeof raw.queues !== "object" ||
      Array.isArray(raw.queues) ||
      !raw.last ||
      typeof raw.last !== "object" ||
      Array.isArray(raw.last)
    )
      return null;
    if (
      !Number.isFinite(raw.remaining) ||
      raw.remaining < 0 ||
      raw.remaining > 2000
    )
      return null;
    for (const [group, ids] of Object.entries(raw.queues)) {
      if (
        !groups.includes(group) ||
        !Array.isArray(ids) ||
        ids.length > 4 ||
        new Set(ids).size !== ids.length ||
        ids.some((id) => byId.get(id)?.group !== group)
      )
        return null;
    }
    if (
      Object.entries(raw.last).some(
        ([g, id]) => !groups.includes(g) || byId.get(id)?.group !== g,
      )
    )
      return null;
    if (raw.view === "cover") {
      if (
        raw.round.length ||
        raw.options.length ||
        raw.results.length ||
        raw.hints.length ||
        raw.modes.length ||
        raw.index !== 0
      )
        return null;
      return structuredClone(raw);
    }
    if (
      raw.round.length !== 6 ||
      new Set(raw.round.map((id) => byId.get(id)?.group)).size !== 6 ||
      raw.round.some((id) => !byId.has(id))
    )
      return null;
    if (
      raw.options.length !== 6 ||
      !Number.isInteger(raw.index) ||
      raw.index < 0 ||
      raw.index > 5
    )
      return null;
    if (raw.results.length > 6 || raw.hints.length > 6 || raw.modes.length > 6)
      return null;
    for (let i = 0; i < 6; i++) {
      const ids = raw.options[i],
        correct = raw.round[i],
        group = byId.get(correct).group;
      if (
        !Array.isArray(ids) ||
        ids.length !== 4 ||
        new Set(ids).size !== 4 ||
        ids.some((id) => byId.get(id)?.group !== group)
      )
        return null;
      if (raw.hints[i] != null && typeof raw.hints[i] !== "boolean")
        return null;
      if (raw.modes[i] != null && !["hard", "easy"].includes(raw.modes[i]))
        return null;
      if (raw.hints[i] && raw.modes[i] !== "easy") return null;
      const answer = raw.results[i];
      if (
        answer != null &&
        (typeof answer !== "object" || Array.isArray(answer))
      )
        return null;
      if ((i < raw.index && !answer) || (i > raw.index && answer)) return null;
      if (answer) {
        const success = answer.id === correct,
          points = success ? (raw.hints[i] ? 1 : 2) : 0;
        if (
          !ids.includes(answer.id) ||
          answer.correct !== success ||
          answer.points !== points
        )
          return null;
      }
    }
    if (
      raw.view === "result" &&
      (raw.index !== 5 || raw.results.filter(Boolean).length !== 6)
    )
      return null;
    return structuredClone(raw);
  }
  function persist() {
    if (!available) return;
    try {
      AdventStorage.setItem(key, JSON.stringify(value));
    } catch {
      available = false;
      kind = "storage";
      acknowledged = false;
    }
  }
  function load() {
    if (value) return;
    let text = null;
    try {
      text = AdventStorage.getItem(key);
    } catch {
      available = false;
      kind = "storage";
    }
    if (text !== null) {
      try {
        value = validate(JSON.parse(text));
      } catch {}
      if (!value) {
        kind = "corrupt";
        try {
          AdventStorage.setItem(key + ".invalid-backup", text);
        } catch {
          available = false;
          kind = "storage";
        }
      }
    }
    if (!value) value = fresh();
  }
  return {
    key,
    contentVersion,
    fresh,
    validate,
    get() {
      load();
      return structuredClone(value);
    },
    save(next) {
      load();
      value = structuredClone(next);
      value.contentVersion = contentVersion;
      persist();
      return structuredClone(value);
    },
    status() {
      load();
      return {
        available,
        kind,
        acknowledged,
        notice: acknowledged
          ? ""
          : kind === "storage"
            ? "Не удалось сохранить прогресс. После перезагрузки он может потеряться"
            : kind === "corrupt"
              ? "Не удалось восстановить эту игру. Начнём новую"
              : "",
      };
    },
    acknowledge() {
      acknowledged = true;
    },
  };
})();

;
/* js/activities/day-09-layout.js */
"use strict";
/* Расположение по профилю дня 2 и адаптация стекла по реальному участку картинки. */
window.Day09CoverLayout = (() => {
  const paper = [255, 244, 227],
    green = [41, 74, 52],
    ink = [53, 45, 38];
  function luminance(rgb) {
    return rgb
      .map((v) => {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
      })
      .reduce((n, v, i) => n + v * [0.2126, 0.7152, 0.0722][i], 0);
  }
  function arrange(root, pane) {
    const mobile = root.dataset.profile === "mobile";
    root.style.left = root.style.top = root.style.transform = "";
    if (!mobile) {
      const b = root.getBoundingClientRect();
      root.style.left = Math.round((innerWidth - b.width) / 2) + "px";
      root.style.top = Math.round((innerHeight - b.height) / 2) + "px";
    }
    pane.style.width = "";
    pane.style.marginRight = "";
    pane.style.marginTop = "";
    pane.style.alignSelf = "";
    const frame = root.getBoundingClientRect(),
      style = getComputedStyle(root),
      p = parseFloat(style.paddingLeft),
      pv = parseFloat(style.paddingTop);
    const image = root.querySelector(".scene-art"),
      key = mobile ? "phone" : "cover",
      src =
        key === "phone"
          ? RoomMedia.sceneFile("assets/images/day-09/cover-phone.jpg")
          : "assets/images/day-09/cover.jpg";
    if (image.getAttribute("src") !== src) image.src = src;
    root.dataset.art = key;
    const sceneWidth = image.getBoundingClientRect().width;
    root.style.setProperty("--scene-width", sceneWidth + "px");
    root.dataset.extended = String(!mobile && frame.width > sceneWidth + 1);
    const wall = root.querySelector(".scene-extension image");
    if (root.dataset.extended === "true")
      wall.setAttribute("href", "assets/images/day-09/cover.jpg");
    else wall.removeAttribute("href");
    const close = root.querySelector("#close-preview"),
      clear = close.getBoundingClientRect().width + 16;
    if (pane.getBoundingClientRect().height > frame.height - 2 * pv)
      pane.style.width = Math.max(0, frame.width - 2 * p - clear) + "px";
    let b = pane.getBoundingClientRect(),
      c = close.getBoundingClientRect();
    const overlaps = () =>
      b.left < c.right + 8 &&
      b.right > c.left - 8 &&
      b.top < c.bottom + 8 &&
      b.bottom > c.top - 8;
    if (overlaps()) {
      const top = c.bottom + 8;
      if (top + b.height <= frame.bottom - pv) {
        pane.style.alignSelf = "start";
        pane.style.marginTop = Math.round(top - frame.top - pv) + "px";
      } else if (b.width + clear <= frame.width - 2 * p) {
        pane.style.width = frame.width - 2 * p + "px";
        pane.style.alignSelf = "start";
        pane.style.marginTop = Math.round(c.bottom+8-frame.top-pv)+"px";
      } else {
        pane.style.width = frame.width - 2 * p + "px";
        b = pane.getBoundingClientRect();
        pane.style.alignSelf = "start";
        pane.style.marginTop =
          Math.max(0, Math.round(c.bottom + 8 - frame.top - pv)) + "px";
      }
    }
  }
  function adapt(root, pane) {
    const image = root.querySelector(".scene-art"),
      grid = window.Day09ArtGrids?.[root.dataset.art];
    if (!grid) return;
    const b = image.getBoundingClientRect(),
      frame = root.getBoundingClientRect(),
      mobile = root.dataset.profile === "mobile";
    const layers = [
      {
        box: b,
        scale: (mobile ? Math.max : Math.min)(
          b.width / grid.width,
          b.height / grid.height,
        ),
      },
    ];
    // Учитываем и целую сцену, и продолжение стены в широкой части окна.
    if (!mobile)
      layers.push({
        box: frame,
        scale: frame.height / grid.height,
        edge: true,
      });
    const target = Math.max(luminance(green), luminance(ink));
    function set(node) {
      const r = node.getBoundingClientRect(),
        margin = 12;
      const cells = [];
      for (const { box, scale, edge } of layers) {
        if (r.left - margin > box.right || r.right + margin < box.left)
          continue;
        const left = box.left,
          top = box.top + (box.height - grid.height * scale) / 2;
        const x0 = edge
            ? Math.floor((1280 / grid.width) * grid.columns)
            : Math.min(
                grid.columns - 1,
                Math.max(
                  0,
                  Math.floor(
                    ((r.left - margin - left) / scale / grid.width) *
                      grid.columns,
                  ),
                ),
              ),
          x1 = edge
            ? grid.columns - 1
            : Math.min(
                grid.columns - 1,
                Math.max(
                  0,
                  Math.ceil(
                    ((r.right + margin - left) / scale / grid.width) *
                      grid.columns,
                  ),
                ),
              );
        const y0 = Math.min(
            grid.rows - 1,
            Math.max(
              0,
              Math.floor(
                ((r.top - margin - top) / scale / grid.height) * grid.rows,
              ),
            ),
          ),
          y1 = Math.min(
            grid.rows - 1,
            Math.max(
              0,
              Math.ceil(
                ((r.bottom + margin - top) / scale / grid.height) * grid.rows,
              ),
            ),
          );
        for (let y = y0; y <= y1; y++)
          for (let x = x0; x <= x1; x++) {
            const i = (y * grid.columns + x) * 3;
            cells.push(grid.rgb.slice(i, i + 3));
          }
      }
      const contrast = (a) =>
        Math.min(
          ...cells.map(
            (rgb) =>
              (luminance(rgb.map((v, i) => v * (1 - a) + paper[i] * a)) +
                0.05) /
              (target + 0.05),
          ),
        );
      let lo = 0.16,
        hi = 0.98;
      for (let i = 0; i < 14; i++) {
        const m = (lo + hi) / 2;
        if (contrast(m) >= 4.7) hi = m;
        else lo = m;
      }
      const alpha = Math.min(0.98, Math.ceil((hi + 0.015) * 100) / 100);
      node.style.setProperty("--glass-alpha", alpha);
      node.dataset.glassAlpha = String(alpha);
      node.dataset.contrast = contrast(alpha).toFixed(3);
    }
    set(pane);
    set(root.querySelector("#close-preview"));
  }
  return { arrange, adapt };
})();

("use strict");
/* Оптические поля: проверенный растровый расчёт строк из макета дня4, без изменения эталона. */
(() => {
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  const inkCanvas = document.createElement("canvas"),
    inkContext = inkCanvas.getContext("2d", { willReadFrequently: true }),
    inkCache = new Map();
  // Растровые края учитывают тонкие выносные элементы, которых не видно в прямоугольнике строки.
  function lineInk(text, font, baseline, left, size) {
    const phase = baseline - Math.floor(baseline),
      xPhase = left - Math.floor(left),
      key =
        font + "|" + text + "|" + phase.toFixed(3) + "|" + xPhase.toFixed(3);
    if (!inkCache.has(key)) {
      inkContext.font = font;
      const width = Math.ceil(inkContext.measureText(text).width) + 8,
        base = Math.ceil(size * 1.6);
      inkCanvas.width = width;
      inkCanvas.height = Math.ceil(size * 3);
      inkContext.font = font;
      inkContext.fillText(text, 4 + xPhase, base + phase);
      const pixels = inkContext.getImageData(
        0,
        0,
        inkCanvas.width,
        inkCanvas.height,
      ).data;
      let top = Infinity,
        bottom = -Infinity,
        left = Infinity,
        right = -Infinity;
      for (let y = 0; y < inkCanvas.height; y++)
        for (let x = 0; x < width; x++)
          if (pixels[(y * width + x) * 4 + 3] >= 40) {
            top = Math.min(top, y);
            bottom = Math.max(bottom, y + 1);
            left = Math.min(left, x);
            right = Math.max(right, x + 1);
          }
      inkCache.set(key, {
        top: top - base,
        bottom: bottom - base,
        left: left - 4,
        right: right - 4,
      });
    }
    const box = inkCache.get(key);
    return {
      top: Math.floor(baseline) + box.top,
      bottom: Math.floor(baseline) + box.bottom,
      left: Math.floor(left) + box.left,
      right: Math.floor(left) + box.right,
    };
  }
  function inkBounds(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node,
      top = Infinity,
      bottom = -Infinity,
      left = Infinity,
      right = -Infinity;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const style = getComputedStyle(node.parentElement);
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const lines = new Map();
      for (let i = 0; i < node.textContent.length; i++) {
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (!rect.height) continue;
        const key = Math.round(rect.top * 64) / 64;
        if (!lines.has(key))
          lines.set(key, { top: rect.top, left: Infinity, text: "" });
        lines.get(key).text += node.textContent[i];
        if (node.textContent[i].trim())
          lines.get(key).left = Math.min(lines.get(key).left, rect.left);
      }
      if (!lines.size) continue;
      // Нулевая inline-метка даёт настоящую базовую линию последней строки.
      // Это точнее приближения через fontBoundingBoxAscent и не меняет переносы.
      const marker = document.createElement("span");
      marker.setAttribute("aria-hidden", "true");
      marker.style.cssText =
        "display:inline-block;width:0;height:0;margin:0;padding:0;border:0;font-size:0;line-height:0;vertical-align:baseline";
      node.parentNode.insertBefore(marker, node.nextSibling);
      const lastBaseline = marker.getBoundingClientRect().top,
        lastLine = [...lines.values()].at(-1);
      marker.remove();
      for (const line of lines.values()) {
        const text = line.text.trim();
        if (!text) continue;
        // Высота lining-цифр счётчика стабильна; Canvas не поддерживает CSS lnum.
        const measuringText =
          element.id === "question-number" ? text.replace(/[0-9]/g, "6") : text;
        const baseline = lastBaseline - (lastLine.top - line.top),
          ink = lineInk(
            measuringText,
            ctx.font,
            baseline,
            line.left,
            parseFloat(style.fontSize),
          );
        top = Math.min(top, ink.top);
        bottom = Math.max(bottom, ink.bottom);
        left = Math.min(left, ink.left);
        right = Math.max(right, ink.right);
      }
    }
    return Number.isFinite(top) ? { top, bottom, left, right } : null;
  }
  function balance(element, target) {
    element.style.transform = "none";
    element.style.position = "relative";
    element.style.top = "0px";
    element.style.left = "0px";
    const box = target || element.getBoundingClientRect(),
      ink = inkBounds(element);
    if (!ink) return;
    const shift =
      Math.round(((box.top + box.bottom - ink.top - ink.bottom) / 2) * 2) / 2;
    const shiftX =
      Math.round((box.left + box.right - ink.left - ink.right) * 2) / 4;
    element.style.left = shiftX + "px";
    element.style.top = shift + "px";
    const actual = inkBounds(element),
      correction = Math.round(
        (box.top + box.bottom - actual.top - actual.bottom) / 2,
      );
    element.style.top = shift + correction + "px";
    element.dataset.opticalShift = String(shift + correction);
  }
  let layoutPasses = 0;
  function shown(element) {
    return (
      element.getClientRects().length &&
      getComputedStyle(element).visibility !== "hidden"
    );
  }
  function layout() {
    const root = document.querySelector("#day09");
    const content = root?.querySelector(".preview-content");
    if (!root || root.hidden ) return;
    layoutPasses++;
    if(innerWidth<560||innerHeight>innerWidth){
      if(root.dataset.view!=="question"){
        const src=RoomMedia.sceneFile("assets/images/day-09/cover-phone.jpg");
        const img=root.querySelector(".scene-art");
        if(img.getAttribute("src")!==src)img.src=src;
        root.querySelector(".scene-extension image").removeAttribute("href");
      }
      // Разрешаем подписям занять всю колонку без оптического сдвига широкого окна.
      root.style.left=root.style.top=root.style.transform='';
      // Сброс поправок, сделанных по широкой сцене до поворота.
      content.style.top=content.style.width=content.style.alignSelf=content.style.marginTop='';
      for(const b of root.querySelectorAll('.window-header,.scene,.ui-button,.ui-button > span,#answer-feedback')){
        b.style.top=b.style.left='';
        if(b.matches('.ui-button'))b.style.width='';
      }
      content.querySelector('.heading-stack').style.marginBottom='';
      return;
    }
    const header = content.querySelector(".window-header"),
      stack = header.querySelector(".heading-stack");
    stack.style.marginBottom = "";
    content.style.top = "0px";
    header.style.top = "0px";
    for (const scene of root.querySelectorAll(".scene"))
      scene.style.top = "0px";
    if (root.dataset.view === "question") {
      root.style.left = root.style.top = root.style.transform = "";
      if (innerHeight <= 350) {
        const prompt = document.querySelector("#question-heading"),
          r = prompt.getBoundingClientRect(),
          k = inkBounds(prompt);
        if (k)
          stack.style.marginBottom =
            -Math.max(0, Math.floor(r.bottom - k.bottom)) + "px";
      }
    } else Day09CoverLayout.arrange(root, content);
    // Контур каждого управления и положение букв фиксируются на целых пикселях.
    const buttons = [...root.querySelectorAll(".ui-button")].filter(shown);
    for (const b of buttons) {
      b.style.width = "";
      b.style.left = "0px";
      b.style.position = "relative";
    }
    for (const b of buttons) {
      const width = b.getBoundingClientRect().width;
      b.style.width =
        (b.matches(".answer-option") ? Math.floor(width) : Math.ceil(width)) +
        "px";
    }
    for (const b of buttons) {
      const box = b.getBoundingClientRect();
      b.style.left = Math.round(box.left) - box.left + "px";
    }
    if (root.dataset.view === "question") {
      const box = root.getBoundingClientRect(),
        title = inkBounds(document.querySelector("#window-title")),
        number = inkBounds(document.querySelector("#question-number")),
        stage = document
          .querySelector(".question-stage")
          .getBoundingClientRect();
      content.style.top =
        Math.round(
          (box.top +
            box.bottom -
            Math.min(title.top, number.top) -
            stage.bottom) /
            2,
        ) + "px";
    } else {
      // Симметрия текста внутри стекла независима от внешнего крестика.
      const pane = content.getBoundingClientRect(),
        scene = content.querySelector(".scene:not([hidden])"),
        title = inkBounds(header.querySelector("h1")),
        button = scene.querySelector("button").getBoundingClientRect();
      header.style.position = scene.style.position = "relative";
      const shift = Math.round(
        (pane.top + pane.bottom - title.top - button.bottom) / 2,
      );
      header.style.top = scene.style.top = shift + "px";
    }
    for (const label of root.querySelectorAll(".ui-button > span"))
      if (shown(label))
        balance(label, label.parentElement.getBoundingClientRect());
    const feedback = root.querySelector("#answer-feedback");
    feedback.style.top = "0px";
    if (root.dataset.view === "question" && feedback.textContent) {
      const k = inkBounds(feedback),
        dock = feedback.parentElement.getBoundingClientRect();
      if (k) feedback.style.top = Math.round(dock.bottom - k.bottom) + "px";
    }
    if (root.dataset.view !== "question") Day09CoverLayout.adapt(root, content);
  }

  window.Day09Layout = {
    inkBounds,
    balance,
    layout,
    snapshot: () => ({ passes: layoutPasses }),
  };
})();

;
/* js/activities/day-09.js */
"use strict";
/* День9: шесть групп, hard/easy, счёт и общий жизненный цикл приложения. */
(() => {
  const data = Day09Data.songs,
    byId = new Map(data.map((item) => [item.id, item]));
  const groups = [...new Set(data.map((item) => item.group))];
  const parent = document.getElementById("day-window"),
    app = document.getElementById("app");
  let root = null,
    context = null,
    audio = null,
    controller = null,
    observer = null,
    unsubscribe = null,
    fitFrame = 0,
    previousStyle = null,
    previousLabel = null,
    noticeOpen = false;
  const $ = (selector) =>
    selector === "#day09" ? root : root?.querySelector(selector);
  let state = null,
    timer = null,
    timerStarted = 0,
    visible = false,
    serial = 0;
  function shuffle(list) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function store() {
    state = context.services.attempt.save(state);
  }
  function stopAudio() {
    cancelClip();
    $("#day09").dataset.playing = "false";
    serial++;
    audio.pause();
    $("#play-icon").setAttribute("d", "m9 5 10 7-10 7Z");
  }
  function pauseTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
      state.remaining = Math.max(
        0,
        state.remaining - (performance.now() - timerStarted),
      );
      store();
    }
  }
  function paused() {
    return (
      !root ||
      !visible ||
      document.hidden ||
      app.inert ||
      noticeOpen ||
      parent.hidden
    );
  }
  function runTimer() {
    if (
      paused() ||
      state.view !== "question" ||
      !state.results[state.index] ||
      timer
    )
      return;
    timerStarted = performance.now();
    timer = setTimeout(
      () => {
        timer = null;
        if (paused()) return;
        next();
      },
      Math.max(0, state.remaining),
    );
  }
  // Шесть групп, независимые очереди и новая попытка без сброса других данных.
  function newRound() {
    stopAudio();
    pauseTimer();
    const selected = groups.map((group) => {
      let queue = state.queues[group] || [];
      if (!queue.length) {
        queue = shuffle(
          data.filter((item) => item.group === group).map((item) => item.id),
        );
        if (queue[0] === state.last[group]) queue.push(queue.shift());
      }
      const id = queue.shift();
      state.queues[group] = queue;
      state.last[group] = id;
      return id;
    });
    state.round = shuffle(selected);
    state.options = state.round.map((id) =>
      shuffle(
        data
          .filter((item) => item.group === byId.get(id).group)
          .map((item) => item.id),
      ),
    );
    state.index = 0;
    state.results = [];
    state.hints = [];
    state.modes = [];
    state.view = "question";
    state.remaining = 2000;
    store();
    render();
    if (!noticeOpen) $("#question-heading").focus({ preventScroll: true });
  }
  function current() {
    return byId.get(state.round[state.index]);
  }
  // Статус не скрывает пластинку и не запускает повторную раскладку всего экрана.
  function setStatus(text) {
    const loading = text.startsWith("Загружаем");
    $("#audio-status-compact").textContent = text;
    $("#audio-status").textContent =
      loading && root.dataset.profile === "mobile" ? "Загружаем…" : text;
    $("#audio-status").setAttribute("aria-label", text);
    $("#audio-status").dataset.kind = loading ? "loading" : "error";
    $(".player-visual").dataset.status = $("#day09").dataset.audioMessage =
      String(Boolean(text));
    $("#play").setAttribute("aria-busy", String(loading));
    $("#retry-audio").hidden = !text || loading;
    $("#hint").hidden = Boolean(text && !loading);
    if (text && !loading) {
      const retry = $("#retry-audio");
      Day09Layout.balance(
        retry.querySelector("span"),
        retry.getBoundingClientRect(),
      );
    }
  }
  // Единственный плеер: явный запуск, пауза и повтор после ошибки.
  // Текущий фрагмент читается целиком один раз. До явного нажатия плеер молчит.
  let clip = null;
  function cancelClip(){
    clip?.controller.abort();
    clip = null;
  }
  function prepareClip(){
    const file=current()[state.modes[state.index]||"hard"];
    if (clip?.file===file)return clip;
    cancelClip();
    const controller=new AbortController();
    const entry=clip={file,controller,url:location.protocol==="file:"?new URL(file,location.href).href:null};
    if(entry.url)return entry;
    const timer=setTimeout(()=>controller.abort(),30000);
    entry.request=AdventLoad.audioURL(file,controller.signal).then(src=>entry.url=src)
      .catch(()=>{if(clip===entry)clip=null;return null})
      .finally(()=>clearTimeout(timer));
    return entry;
  }
  async function play() {
    if(paused()||state.results[state.index])return;
    const request=++serial;
    const entry=prepareClip();
    if(!entry.url)setStatus("Загружаем фрагмент…");
    const src=entry.url || await entry.request;
    if(request!==serial||paused()||state.results[state.index])return;
    if(!src){setStatus("Не удалось воспроизвести фрагмент. Попробуйте ещё раз");return}
    if (!audio.paused && !audio.error && audio.src === src) {
      $("#day09").dataset.playing = "false";
      audio.pause();
      setStatus("");
      return;
    }
    if (audio.src !== src || audio.error) {
      audio.src = src;
      audio.load();
      audio.currentTime = 0;
    }
    if (audio.ended) audio.currentTime = 0;
    const token = request;
    setStatus("Загружаем фрагмент…");
    try {
      await audio.play();
      // Завершение старого play не должно останавливать новый фрагмент.
      if (token !== serial) return;
      if (paused() || state.results[state.index])
        audio.pause();
    } catch (error) {
      if (token !== serial) return;
      audio.pause();
      setStatus(
        error.name === "NotAllowedError"
          ? "Нажмите ▶, чтобы включить запись"
          : "Не удалось воспроизвести фрагмент. Попробуйте ещё раз",
      );
    }
  }
  // Подсказка переключает только версию текущей песни.
  function hint() {
    if (state.results[state.index] || state.hints[state.index]) return;
    stopAudio();
    state.modes[state.index] = "easy";
    audio.removeAttribute("src");
    audio.load();
    store();
    play();
  }
  // Непосредственная проверка выбора, одна фиксация и двухсекундный автопереход.
  function answer(id) {
    if (paused() || state.results[state.index]) return;
    const correct = id === current().id,
      points = correct ? (state.hints[state.index] ? 1 : 2) : 0;
    stopAudio();
    state.results[state.index] = { id, correct, points };
    state.remaining = 2000;
    setStatus("");
    store();
    renderAnswers();
    syncButtons();
    requestAnimationFrame(() => requestAnimationFrame(runTimer));
  }
  function next() {
    stopAudio();
    audio.removeAttribute("src");
    audio.load();
    state.remaining = 2000;
    if (state.index === 5) state.view = "result";
    else state.index++;
    store();
    render();
    if (!noticeOpen)
      (state.view === "result" ? $("#day09") : $("#question-heading")).focus({
        preventScroll: true,
      });
  }
  // Светлые варианты без знаков; отдельный статус в области управления.
  function renderAnswers() {
    const result = state.results[state.index];
    $("#day09").dataset.answered = String(Boolean(result));
    const feedback = $("#answer-feedback");
    feedback.textContent = result
      ? result.correct
        ? result.points === 2
          ? "+2 балла"
          : "+1 балл"
        : "Не совсем так"
      : "";
    feedback.dataset.kind = result && !result.correct ? "wrong" : "correct";
    $("#answers").replaceChildren(
      ...state.options[state.index].map((id) => {
        const button = document.createElement("button");
        button.className = "ui-button answer-option";
        button.dataset.id = id;
        const label = document.createElement("span");
        label.className = "answer-label";
        const full = byId.get(id).label,
          split = full.lastIndexOf(" (");
        const title = document.createElement("span"),
          artist = document.createElement("span");
        title.className = "answer-title";
        artist.className = "answer-artist";
        title.textContent = full.slice(0, split);
        artist.textContent = full.slice(split + 1);
        label.append(title, artist);
        button.setAttribute("aria-label", full);
        if (result) {
          button.disabled = true;
          button.dataset.final = "true";
          if (id === current().id) {
            button.classList.add("correct");
            button.setAttribute(
              "aria-label",
              byId.get(id).label + ". Правильный ответ",
            );
          }
          if (id === result.id) {
            if (!result.correct) button.classList.add("wrong");
            button.setAttribute("aria-describedby", "answer-feedback");
          }
        }
        button.append(label);
        button.addEventListener("click", () => answer(id));
        return button;
      }),
    );
    fit();
  }
  function syncButtons() {
    const answered = Boolean(state.results[state.index]);
    $("#play").disabled = answered;
    $("#hint").disabled = answered || Boolean(state.hints[state.index]);
  }
  // Обложка, вопрос и итог в общей стабильной рамке.
  function render() {
    if(root)root.scrollTop=0;
    pauseTimer();
    for (const view of ["cover", "question", "result"])
      $("#" + view).hidden = state.view !== view;
    $("#day09").dataset.view = state.view;
    const prompt = $("#question-heading");
    if (state.view === "question") $(".heading-stack").append(prompt);
    else $(".question-bar").prepend(prompt);
    const close = $("#close-preview");
    close.classList.toggle("close-plate", state.view !== "question");
    if (state.view === "question") $(".window-header").append(close);
    else $("#day09").prepend(close);
    $("#window-title").textContent =
      state.view === "result"
        ? "Вот и весь мини-концерт"
        : "На праздничной волне";
    $("#question-hud").hidden = state.view !== "question";
    $("#system-message").hidden = true;
    if (state.view === "question") {
      $(".vinyl-art").fetchPriority = "high";
      if(!state.results[state.index]&&!RoomMedia.modest()&&!document.hidden)prepareClip();
      $("#current-question").textContent = String(state.index + 1);
      $("#question-hud").setAttribute(
        "aria-label",
        `Вопрос ${state.index + 1} из 6`,
      );
      $("#progress-dots").replaceChildren(
        ...Array.from({ length: 6 }, (_, i) => {
          const dot = document.createElement("i");
          dot.className =
            i < state.index ? "past" : i === state.index ? "current" : "";
          return dot;
        }),
      );
      setStatus("");
      renderAnswers();
      syncButtons();
      runTimer();
    }
    if (state.view === "result") {
      const correct = state.results.filter((item) => item?.correct).length,
        points = state.results.reduce((n, item) => n + (item?.points || 0), 0);
      $("#recognized").textContent = `Узнано песен: ${correct} из 6`;
      $("#score").textContent = `Баллы: ${points} из 12`;
      $("#result-message").textContent =
        correct === 6
          ? "Все шесть узнали! Похоже, у этого плейлиста давний слушатель"
          : correct >= 3
            ? "Хорошая компания для праздничного вечера уже собралась"
            : "Теперь в знакомом плейлисте стало на несколько песен больше";
    }
    fit();
    showNotice();
  }
  // Плашка хранения не вытесняет четыре ответа на низком телефоне.
  function showNotice() {
    if (!root) return;
    const text = context.services.attempt.status().notice;
    if (!text) return;
    noticeOpen = true;
    parent.setAttribute("aria-labelledby", "day09-notice-text");
    pauseTimer();
    stopAudio();
    $("#day09-notice-text").textContent = text;
    $("#day09-notice").hidden = false;
    $(".preview-content").inert = true;
    fit();
    requestAnimationFrame(() => {
      if (root && noticeOpen) $("#day09-notice").focus({ preventScroll: true });
    });
  }
  function fit() {
    if (!root || parent.hidden) return;
    root.dataset.profile =
      (innerWidth <= 1200 || innerHeight <= 680)
        ? "mobile"
        : "desktop";
    const settings = context.services.state.get().settings;
    root.dataset.reduced = String(
      settings.motion || matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    Day09Layout.layout();
    const b = root.getBoundingClientRect();
    Object.assign(parent.style, {
      left: b.left + "px",
      top: b.top + "px",
      width: b.width + "px",
      height: b.height + "px",
      right: "auto",
      bottom: "auto",
    });
  }
  function scheduleFit() {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(fit);
  }
  function build(value) {
    context = value;
    state = value.services.attempt.get();
    visible = true;
    noticeOpen = false;
    previousStyle = parent.getAttribute("style");
    previousLabel = parent.getAttribute("aria-labelledby");
    parent.dataset.activity = "day-09";
    parent.setAttribute("aria-labelledby", "window-title");
    value.root.replaceChildren(
      document.getElementById("day-09-template").content.cloneNode(true),
    );
    root = value.root.querySelector("#day09");
    audio = value.services.media.fragment();
    controller = new AbortController();
    const signal = controller.signal;
    const onAudio = (type, fn) => audio.addEventListener(type, fn, { signal });
    onAudio("playing", () => {
      if (paused() || state.results[state.index]) {
        audio.pause();
        return;
      }
      $("#day09").dataset.playing = "true";
      if (state.modes[state.index] === "easy") {
        state.hints[state.index] = true;
        store();
      }
      $("#play-icon").setAttribute("d", "M8 5v14M16 5v14");
      $("#play").setAttribute("aria-label", "Пауза");
      setStatus("");
      syncButtons();
    });
    onAudio("pause", () => {
      $("#day09").dataset.playing = "false";
      $("#play-icon").setAttribute("d", "m9 5 10 7-10 7Z");
      $("#play").setAttribute("aria-label", "Продолжить фрагмент");
    });
    onAudio("ended", () => {
      $("#day09").dataset.playing = "false";
      $("#play-icon").setAttribute("d", "m9 5 10 7-10 7Z");
      $("#play").setAttribute("aria-label", "Повторить фрагмент");
    });
    onAudio("waiting", () => {
      $("#day09").dataset.playing = "false";
      if (!paused() && !state.results[state.index])
        setStatus("Загружаем фрагмент…");
    });
    onAudio("error", () => {
      if (!audio.error) return;
      audio.pause();
      if (!paused() && state.view === "question" && !state.results[state.index])
        setStatus("Не удалось воспроизвести фрагмент. Попробуйте ещё раз");
    });

    $("#start").addEventListener("click", newRound, { signal });
    $("#again").addEventListener("click", newRound, { signal });
    $("#play").addEventListener("click", play, { signal });
    $("#hint").addEventListener("click", hint, { signal });
    $("#retry-audio").addEventListener("click", play, { signal });
    $("#close-preview").addEventListener("click", () => context.close(), {
      signal,
    });
    $("#day09-continue").addEventListener(
      "click",
      () => {
        context.services.attempt.acknowledge();
        noticeOpen = false;
        parent.setAttribute("aria-labelledby", "window-title");
        $("#day09-notice").hidden = true;
        $(".preview-content").inert = false;
        root.focus({ preventScroll: true });
        fit();
        runTimer();
      },
      { signal },
    );
    // В служебном сообщении Tab остаётся на единственном действии, Escape принадлежит оболочке.
    document.addEventListener(
      "keydown",
      (event) => {
        if (noticeOpen && event.key === "Tab") {
          event.preventDefault();
          event.stopImmediatePropagation();
          $("#day09-continue").focus({ preventScroll: true });
        }
      },
      { capture: true, signal },
    );
    addEventListener("resize", scheduleFit, { signal });
    observer = new ResizeObserver(scheduleFit);
    observer.observe(app);
    unsubscribe = value.services.state.subscribe(scheduleFit);
    $(".vinyl-art").src = RoomMedia.sceneFile("assets/images/day-09/vinyl.webp");
    // Одна подходящая обложка задаётся раскладкой после определения профиля.
    for (const image of root.querySelectorAll("img")) {
      image.addEventListener(
        "load",
        () => {
          if (root && state.view !== "question") scheduleFit();
        },
        { signal },
      );
      image.decode().catch(() => {});
    }
    render();
  }
  function close() {
    if (!root) return;
    pauseTimer();
    stopAudio();
    visible = false;
    store();
    controller.abort();
    observer.disconnect();
    unsubscribe?.();
    cancelAnimationFrame(fitFrame);
    context.services.media.releaseFragment();
    root.remove();
    root = null;
    audio = null;
    context = null;
    noticeOpen = false;
    delete parent.dataset.activity;
    if (previousStyle === null) parent.removeAttribute("style");
    else parent.setAttribute("style", previousStyle);
    parent.setAttribute("aria-labelledby", previousLabel || "day-title");
  }
  const api = {
    open(value) {
      if (value.resume && root) {
        context = value;
        visible = true;
        fit();
        runTimer();
        return;
      }
      if (root) close();
      build(value);
    },
    pause() {
      if (!root) return;
      pauseTimer();
      stopAudio();
      visible = false;
      store();
    },
    close,
    restart() {
      if (root) newRound();
    },
    snapshot: () => ({
      state: structuredClone(state || AdventDay09Store.get()),
      open: !!root,
      paused: !visible,
      noticeOpen,
      layout: Day09Layout.snapshot(),
      audio: audio
        ? {
            src: audio.getAttribute("src"),
            playing: !audio.paused,
            time: audio.currentTime,
            duration: Number.isFinite(audio.duration) ? audio.duration : null,
          }
        : null,
      timer: timer !== null,
    }),
  };
  AdventActivities.register("day-09", api);
  window.Day09Game = api;
})();

;
/* js/data/day-07-recipe.js */
/* Авторский рецепт: единый текст для ключевого макета и печатного образца. */
window.Day07Recipe = Object.freeze({
  title: 'Кое-что вкусненькое',
  intro: 'Пора поставить чайник: к нему у нас имбирное печенье.',
  printTitle: 'Имбирное печенье',
  ingredientArt: ['eggs','butter','sugar','flour','ginger','cinnamon','baking-powder'],
  ingredients: [
    ['Яйца', '2 шт.'],
    ['Мягкое сливочное масло', '100 г'],
    ['Сахар', '125 г'],
    ['Мука', '300 г'],
    ['Молотый имбирь', '3 ст. л.'],
    ['Корица', '1 ч. л.'],
    ['Разрыхлитель', '2 ч. л.']
  ],
  steps: [
    'Смешайте муку, молотый имбирь, корицу и разрыхлитель.',
    'Взбейте мягкое масло с сахаром и яйцами.',
    'Соедините обе смеси и замесите тесто.',
    'Не охлаждая, раскатайте тесто до толщины около 5 мм и вырежьте печенье формочками.',
    'Разложите на подготовленном противне и выпекайте 10–15 минут.'
  ],
  error: 'Не удалось скачать рецепт. Попробуйте ещё раз'
});


;
/* js/data/day-07-art.js */
/* Границы самостоятельных PNG; корица заменена чайной ложкой. */
window.Day07Art = {
  "baking-powder": {
    "file": "assets/images/day-07/ingredients/baking-powder.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      441,
      236,
      1021,
      801
    ]
  },
  "butter": {
    "file": "assets/images/day-07/ingredients/butter.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      230,
      218,
      1307,
      838
    ]
  },
  "cinnamon": {
    "file": "assets/images/day-07/ingredients/cinnamon-teaspoon.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      319,
      292,
      1147,
      742
    ]
  },
  "eggs": {
    "file": "assets/images/day-07/ingredients/eggs.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      360,
      163,
      1167,
      854
    ]
  },
  "flour": {
    "file": "assets/images/day-07/ingredients/flour.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      454,
      200,
      1023,
      815
    ]
  },
  "ginger": {
    "file": "assets/images/day-07/ingredients/ginger.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      470,
      312,
      1059,
      709
    ]
  },
  "sugar": {
    "file": "assets/images/day-07/ingredients/sugar.webp",
    "width": 1536,
    "height": 1024,
    "bounds": [
      373,
      193,
      1124,
      801
    ]
  }
};

;
/* js/data/day-07-decor.js */
/* Числовые альфа-маски для подхода стрелок к видимым границам печенья. */
window.Day07Decor = {"tree":{"file":"assets/images/day-07/decorations/tree.webp","width":1312,"height":1199,"bounds":[303,130,1006,1057],"inside":[654,593],"maskWidth":192,"maskHeight":175,"mask":["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"]},"star":{"file":"assets/images/day-07/decorations/star.webp","width":1536,"height":1024,"bounds":[329,87,1201,914],"inside":[765,500],"maskWidth":192,"maskHeight":128,"mask":["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111000000111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111100000000001111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111000000000000011111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111100000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111110000000000000000000001111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111110000000000000000000000000011111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111100000000000000000000000000001111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111100000000000000000000000000000000001111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111000000000000000000000000000000000000111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111000000000000000000000000000000000000000000111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111100000000000000000000000000000000000000000000001111111111111000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111110000000000000000000000000000000000000000000000000011111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000000000000000011111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"]},"heart":{"file":"assets/images/day-07/decorations/heart.webp","width":1312,"height":1199,"bounds":[144,156,1159,1042],"inside":[651,599],"maskWidth":192,"maskHeight":175,"mask":["000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111000000000000000000000000000000000000000000000000000000000011111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000111111111111111111111100000000000000000000000000000000000000000000000001111111111111111111111100000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111000000000000000000000000000000000000000000000111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000011111111111111111111111111111111000000000000000000000000000000000000000111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111110000000000000000000000000000000000011111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000011111111111111111111111111111111111111100000000000000000000000000000001111111111111111111111111111111111111111100000000000000000000000000000000000000000","000000000000000000000000000000000000001111111111111111111111111111111111111111111000000000000000000000000000011111111111111111111111111111111111111111110000000000000000000000000000000000000000","000000000000000000000000000000000000011111111111111111111111111111111111111111111100000000000000000000000001111111111111111111111111111111111111111111111100000000000000000000000000000000000000","000000000000000000000000000000000000111111111111111111111111111111111111111111111111000000000000000000000011111111111111111111111111111111111111111111111110000000000000000000000000000000000000","000000000000000000000000000000000001111111111111111111111111111111111111111111111111100000000000000000000111111111111111111111111111111111111111111111111111000000000000000000000000000000000000","000000000000000000000000000000000011111111111111111111111111111111111111111111111111110000000000000000001111111111111111111111111111111111111111111111111111100000000000000000000000000000000000","000000000000000000000000000000000111111111111111111111111111111111111111111111111111111000000000000000011111111111111111111111111111111111111111111111111111110000000000000000000000000000000000","000000000000000000000000000000001111111111111111111111111111111111111111111111111111111100000000000000111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000","000000000000000000000000000000011111111111111111111111111111111111111111111111111111111110000000000001111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000","000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111000000000011111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000","000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111100000000111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000","000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111100000001111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000","000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111110000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000","000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000","000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111100111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000","000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000","000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000","000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000","000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000","000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000","000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000","000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000","000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000","000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000","000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000","000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000","000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000","000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000","000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000","000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000","000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000","000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000","000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000","000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000","000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000","000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000","000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000","000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000","000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000","000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000","000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000","000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000","000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000","000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000","000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000","000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000","000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000","000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000","000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000","000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000","000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000","000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000","000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000","000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"]}};

;
/* js/day-07-download.js */
"use strict";
// Локальный PDF рецепта: скачивание только из окна дня7.
window.Day07Download = (() => {
  let preparation = null;
  function prepare() {
    if (preparation) return preparation;
    preparation = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "js/data/day-07-pdf.js";
      script.onload = async () => {
        try {
          const source = window.Day07Pdf;
          const bytes = Uint8Array.from(atob(source.base64), char => char.charCodeAt(0));
          const digest = await crypto.subtle.digest("SHA-256", bytes);
          const hash = [...new Uint8Array(digest)].map(x => x.toString(16).padStart(2, "0")).join("");
          if (hash !== source.sha256 || bytes.length !== source.bytes) throw new Error("Повреждён PDF");
          resolve(new Blob([bytes], { type: "application/pdf" }));
        } catch (error) { reject(error); }
        finally { script.remove(); }
      };
      script.onerror = () => { script.remove(); reject(new Error("PDF недоступен")); };
      document.head.append(script);
    }).catch(error => { preparation = null; throw error; });
    return preparation;
  }
  return {
    async save(canCommit) {
      const blob = await prepare();
      if (!canCommit()) return false;
      const url = URL.createObjectURL(blob), link = document.createElement("a");
      link.href = url;
      link.download = "Имбирное печенье.pdf";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    }
  };
})();

;
/* js/activities/day-07.js */
/* Рецепт в рисунках: новая чайная ложка, точные подходы стрелок и молочное стекло. */
(() => {
  let position=0,view=null;
  function loadArt(image,original){
    const src=RoomMedia.sceneFile(original);
    if(src!==original)image.addEventListener("error",()=>{image.src=original},{once:true});
    image.src=src;
  }
  function create(value) {
    const root=document.getElementById('day-07'),panel=document.getElementById('day-window');
    const $=id=>root.querySelector('#d7-'+id);
    let paused=false,generation=0,disposed=false;
    panel.dataset.activity='day-07';panel.classList.add('recipe-window','ui-kit-profile');
    panel.setAttribute('aria-labelledby','d7-recipe-title');
    panel.dataset.variant='1';

  const data=window.Day07Recipe,art=window.Day07Art,decor=window.Day07Decor,variant='1';
  const content=root.querySelector('.window-content');
  const intro=$('intro'),guard=document.getElementById('orientation');
  const error=$('error'),close=$('close');
  const download=$('download');
  const ingredients=root.querySelector('.ingredients'),method=root.querySelector('.method');
  const ctx=document.createElement('canvas').getContext('2d');
  let pendingDownload=false;
  let phone=false,lastPhoneMode=null,lastErrorKey='';
  const navigation=root.querySelector('.gallery-navigation'),previous=$('previous'),next=$('next');
  const caption=$('slide-caption'),counter=$('slide-position'),stage=root.querySelector('.method-stage');
  const footer=root.querySelector('.window-footer'),masthead=root.querySelector('.masthead-copy');
  const phoneMaterial=document.createElement('div');phoneMaterial.className='phone-material';phoneMaterial.hidden=true;phoneMaterial.setAttribute('aria-hidden','true');
  const frost=document.createElement('div');frost.className='phone-frost';phoneMaterial.append(frost);panel.prepend(phoneMaterial);

  $('recipe-title').textContent=data.title;intro.textContent=data.intro;
  data.ingredients.forEach(([name,amount],index)=>{
    const row=document.createElement('li');row.className='ingredient-row';
    const picture=document.createElement('span');picture.className='ingredient-picture';picture.dataset.art=data.ingredientArt[index];
    const image=document.createElement('img');image.className='ingredient-icon';loadArt(image,art[picture.dataset.art].file);image.alt='';image.draggable=false;picture.append(image);
    const copy=document.createElement('span');copy.className='ingredient-copy';
    const nameLabel=document.createElement('span');nameLabel.className='ingredient-name';nameLabel.textContent=index===1?'Сливочное масло':name;row.setAttribute('aria-label',name+' '+amount);
    const amountLabel=document.createElement('span');amountLabel.className='ingredient-amount';amountLabel.textContent=amount;
    copy.append(nameLabel,document.createTextNode(' '),amountLabel);row.append(picture,copy);$('ingredients-list').append(row);
  });
  data.steps.forEach((text,index)=>{
    text=text.replace("5 мм","5\u00a0мм");
    const row=document.createElement('li');row.value=index+1;
    const number=document.createElement('span');number.className='step-index';number.textContent=String(index+1).padStart(2,'0');number.setAttribute('aria-hidden','true');
    const copy=document.createElement('span');copy.className='step-copy';
    // Смысловое окончание шага не отделяется короткой висячей строкой.
    const count=[3,4,3,4,3][index],ending=text.split(' ').slice(-count).join(' '),tail=document.createElement('span');tail.className='recipe-tail';
    copy.append(document.createTextNode(text.slice(0,-ending.length)));tail.textContent=ending;copy.append(tail);
    row.append(number,copy);$('steps-list').append(row);
  });
  // Треугольник из трёх самостоятельных прозрачных печений; у панорамы декора нет.
  if(variant!=='2'){
    const center=document.createElement('li');center.className='cookie-center';center.setAttribute('aria-hidden','true');
    const triangle=document.createElement("div");
    triangle.className="cookie-triangle";
    for (const key of ["tree","star","heart"]){
      const img=document.createElement("img");
      img.alt="";img.draggable=false;img.className=key;
      loadArt(img,decor[key].file);
      triangle.append(img);
    }
    center.replaceChildren(triangle);
    $('ingredients-list').append(center);
  }
  // Полноцветные рисунки находятся ПОД стеклом; заголовок входит в ту же поверхность.
  method.classList.add('ui-glass','frosted-recipe');
  const underlay=root.querySelector('.cookie-underlay');underlay.hidden=false;
  const backdrop=document.createElement('div');backdrop.className='method-backdrop';
  root.querySelector('.method-stage').append(backdrop);backdrop.append(underlay,method);
  const cookiePositions=[
    ['tree',.18,.12,.85,-14],['star',.52,.12,.85,12],['heart',.86,.13,.80,-16],
    ['star',.12,.36,.70,-15],['heart',.40,.36,.95,17],['tree',.74,.37,.85,-10],
    ['heart',.20,.64,.90,-12],['star',.54,.63,.75,15],['star',.87,.64,.80,-18],
    ['tree',.12,.87,.90,-13],['tree',.44,.88,.75,12],['heart',.80,.89,.95,-14]
  ];
  cookiePositions.forEach(([key,x,y,size,angle])=>{
    const patch=document.createElement('span');patch.className='cookie-patch';patch.dataset.key=key;
    Object.assign(patch.dataset,{x,y,size,angle});
    const image=document.createElement('img');loadArt(image,decor[key].file);image.alt='';image.draggable=false;patch.append(image);underlay.append(patch);
  });


  // Настоящая базовая линия, без оценки по высоте строки.
  function probeFor(element) {
    let probe=element.querySelector('.baseline-probe');
    if(!probe){probe=document.createElement('span');probe.className='baseline-probe';probe.setAttribute('aria-hidden','true');element.append(probe);}
    return probe;
  }
  function textInk(element) {
    const probe=probeFor(element),style=getComputedStyle(element);ctx.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT),range=document.createRange(),letters=[];
    while(walker.nextNode()){
      const node=walker.currentNode;
      for(let i=0;i<node.length;i++)if(node.textContent[i].trim()){
        range.setStart(node,i);range.setEnd(node,i+1);letters.push({character:node.textContent[i],box:range.getBoundingClientRect()});
      }
    }
    const lastY=Math.max(...letters.map(x=>x.box.y)),lastBaseline=probe.getBoundingClientRect().top;
    let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity;
    for(const {character,box} of letters){
      const metrics=ctx.measureText(character),baseline=lastBaseline-(lastY-box.y);
      left=Math.min(left,box.x-metrics.actualBoundingBoxLeft);right=Math.max(right,box.x+metrics.actualBoundingBoxRight);
      top=Math.min(top,baseline-metrics.actualBoundingBoxAscent);bottom=Math.max(bottom,baseline+metrics.actualBoundingBoxDescent);
    }
    return{left,top,right,bottom};
  }
  function fitPictures() {
    for(const picture of root.querySelectorAll('.ingredient-picture')){
      const meta=art[picture.dataset.art],box=picture.getBoundingClientRect(),[left,top,right,bottom]=meta.bounds;
      const scale=Math.min(box.width/(right-left),box.height/(bottom-top));
      Object.assign(picture.firstChild.style,{width:`${meta.width*scale}px`,height:`${meta.height*scale}px`,left:`${(box.width-(right-left)*scale)/2-left*scale}px`,top:`${(box.height-(bottom-top)*scale)/2-top*scale}px`});
    }
  }
  function centerStepNumbers() {
    if(phone&&panel.dataset.tightPhone==='true'){method.querySelectorAll('.step-index').forEach(n=>n.style.translate='0 0');return;}
    for(const row of method.querySelectorAll('li')){
      const number=row.querySelector('.step-index');number.style.translate='0 0';
      const indexInk=textInk(number),copyInk=textInk(row.querySelector('.step-copy'));
      number.style.translate=`0 ${(copyInk.top+copyInk.bottom-indexInk.top-indexInk.bottom)/2}px`;
    }
  }
  function centerDownloadGroup() {
    const group=download.querySelector('.button-content');group.style.transform='none';
    const text=textInk(download.querySelector('.ui-button-label')),svg=download.querySelector('svg'),box=svg.getBoundingClientRect();
    let icon=text;
    if(box.width){
      const path=svg.querySelector('path'),shape=path.getBBox(),stroke=parseFloat(getComputedStyle(path).strokeWidth)/2;
      icon={left:box.x+(shape.x-stroke)*box.width/24,right:box.x+(shape.x+shape.width+stroke)*box.width/24,top:box.y+(shape.y-stroke)*box.height/24,bottom:box.y+(shape.y+shape.height+stroke)*box.height/24};
    }
    const button=download.getBoundingClientRect(),left=Math.min(text.left,icon.left),right=Math.max(text.right,icon.right),top=Math.min(text.top,icon.top),bottom=Math.max(text.bottom,icon.bottom);
    group.style.transform=`translate(${button.x+button.width/2-(left+right)/2}px,${button.y+button.height/2-(top+bottom)/2}px)`;
  }
  function centerWindow() {
    content.style.translate='0 0';
    const title=textInk($('recipe-title')),button=download.getBoundingClientRect(),box=panel.getBoundingClientRect();
    content.style.translate=`0 ${(box.y+box.bottom-title.top-button.bottom)/2}px`;
  }
  // Видимые поля стекла, отдельно от оптического центра всего окна.
  function centerGlass(){
    if(variant!=='1')return;
    const pack=root.querySelector('.method-content');pack.style.translate='0 0';
    const boxes=[...pack.querySelectorAll('h2,.step-copy,.step-index')].map(textInk),box=method.getBoundingClientRect();
    const top=Math.min(...boxes.map(x=>x.top)),bottom=Math.max(...boxes.map(x=>x.bottom));
    // Оптический центр всего текста, включая заголовок внутри стекла.
    const shift=(box.y+box.bottom-top-bottom)/2;pack.style.translate=`0 ${shift}px`;
    // Общая видимая ось заголовков с учётом1px рамки стекла.
    ingredients.style.translate='none';
    const leftTitle=$('ingredients-title');leftTitle.style.translate='0 0';
    const rightTitleInk=textInk($('method-title')),leftTitleInk=textInk(leftTitle);
    leftTitle.style.translate=`0 ${rightTitleInk.top-leftTitleInk.top}px`;
    // Нижняя видимая строка обеих колонок имеет одну ось, сами контейнеры не смещаются.
    const lastRows=[...ingredients.querySelectorAll('.ingredient-row')].slice(-2);lastRows.forEach(n=>n.style.translate='0 0');
    const captionBottom=Math.max(...lastRows.flatMap(n=>[...n.querySelectorAll('.ingredient-name,.ingredient-amount')].map(x=>textInk(x).bottom)));
    const lastStepBottom=textInk(method.querySelector('li:last-child .step-copy')).bottom;
    lastRows.forEach(n=>n.style.translate=`0 ${lastStepBottom-captionBottom}px`);
  }
  // Нормализация размера фоновых PNG по видимой альфе, без редактирования самих изображений.
  function fitCookieImages(){
    if(!underlay.getClientRects().length)return;
    const host=underlay.getBoundingClientRect(),base=Math.min(96,host.width/5,host.height/4);
    for(const patch of underlay.children){
      const meta=decor[patch.dataset.key],size=base*Number(patch.dataset.size),angle=Number(patch.dataset.angle),radians=angle*Math.PI/180;
      const extent=size/2*(Math.abs(Math.cos(radians))+Math.abs(Math.sin(radians)))+8;
      const x=Math.max(extent,Math.min(host.width-extent,host.width*Number(patch.dataset.x))),y=Math.max(extent,Math.min(host.height-extent,host.height*Number(patch.dataset.y)));
      Object.assign(patch.style,{width:`${size}px`,height:`${size}px`,left:`${x-size/2}px`,top:`${y-size/2}px`,transform:`rotate(${angle}deg)`});
      const [left,top,right,bottom]=meta.bounds,scale=Math.min(size/(right-left),size/(bottom-top));
      Object.assign(patch.firstChild.style,{width:`${meta.width*scale}px`,height:`${meta.height*scale}px`,left:`${(size-(right-left)*scale)/2-left*scale}px`,top:`${(size-(bottom-top)*scale)/2-top*scale}px`});
    }
  }
  // Обратное преобразование учитывает object-fit, прозрачные поля PNG и поворот каждого печенья.
  function cookieGeometry(image){
    const key=['tree','star','heart'].find(k=>image.classList.contains(k)),meta=decor[key],s=getComputedStyle(image),parent=image.parentElement.getBoundingClientRect();
    const width=parseFloat(s.width),height=parseFloat(s.height),origin=s.transformOrigin.split(' ').map(Number.parseFloat),matrix=new DOMMatrix(s.transform==='none'?undefined:s.transform),inverse=matrix.inverse();
    let left=parseFloat(s.left),top=parseFloat(s.top);if(!Number.isFinite(left))left=parent.width-parseFloat(s.right)-width;if(!Number.isFinite(top))top=parent.height-parseFloat(s.bottom)-height;
    const scale=Math.min(width/meta.width,height/meta.height),offX=(width-meta.width*scale)/2,offY=(height-meta.height*scale)/2;
    const forward=([x,y])=>{const p=matrix.transformPoint({x:offX+x*scale-origin[0],y:offY+y*scale-origin[1]});return{x:parent.x+left+origin[0]+p.x,y:parent.y+top+origin[1]+p.y};};
    const hit=p=>{
      const local=inverse.transformPoint({x:p.x-parent.x-left-origin[0],y:p.y-parent.y-top-origin[1]});
      const x=Math.floor((local.x+origin[0]-offX)/scale/meta.width*meta.maskWidth),y=Math.floor((local.y+origin[1]-offY)/scale/meta.height*meta.maskHeight);
      return x>=0&&y>=0&&x<meta.maskWidth&&y<meta.maskHeight&&meta.mask[y][x]==='1';
    };
    return{key,meta,forward,hit};
  }
  // Каждая кривая обрезается ДО первого видимого пикселя печенья, а не за прямоугольником PNG.
  function drawArrows(){
    const svg=root.querySelector('.flow-arrows'),board=root.querySelector('.ingredient-map').getBoundingClientRect();
    svg.setAttribute('viewBox',`0 0 ${board.width} ${board.height}`);
    const boxes=[...ingredients.querySelectorAll('.ingredient-picture,.ingredient-copy')].map(n=>n.getBoundingClientRect());
    const mask=boxes.map(b=>`<rect x="${b.x-board.x-4}" y="${b.y-board.y-4}" width="${b.width+8}" height="${b.height+8}" fill="black"/>`).join('');
    const shapes=[...root.querySelectorAll('.cookie-triangle img')].map(cookieGeometry),hit=p=>shapes.some(shape=>shape.hit(p));
    const targets=['tree','tree','tree','star','heart','star','heart'];
    const paths=targets.map((target,index)=>{
      const image=ingredients.querySelectorAll('.ingredient-picture')[index].getBoundingClientRect(),shape=shapes.find(s=>s.key===target);
      const p0={x:image.x+image.width/2,y:image.y+image.height/2},p2=shape.forward(shape.meta.inside),dx=p2.x-p0.x,dy=p2.y-p0.y;
      const p1={x:(p0.x+p2.x)/2-dy*.14,y:(p0.y+p2.y)/2+dx*.14};
      const point=t=>({x:(1-t)**2*p0.x+2*(1-t)*t*p1.x+t*t*p2.x,y:(1-t)**2*p0.y+2*(1-t)*t*p1.y+t*t*p2.y});
      let contactT=1;
      for(let t=.002;t<=1.001;t+=.002)if(hit(point(Math.min(1,t)))){let lo=t-.002,hi=Math.min(1,t);for(let n=0;n<12;n++){const m=(lo+hi)/2;if(hit(point(m)))hi=m;else lo=m;}contactT=hi;break;}
      const contact=point(contactT);let endT=contactT;
      while(endT>0&&Math.hypot(point(endT).x-contact.x,point(endT).y-contact.y)<8)endT-=.001;
      // Весь наконечник должен быть виден перед печеньем, включая его боковые грани.
      for(let n=0;n<40;n++){
        const end=point(endT),before=point(Math.max(0,endT-.002)),length=Math.hypot(end.x-before.x,end.y-before.y),ux=(end.x-before.x)/length,uy=(end.y-before.y)/length;
        const test=[{x:end.x+ux,y:end.y+uy},{x:end.x-ux*9-uy*5,y:end.y-uy*9+ux*5},{x:end.x-ux*9+uy*5,y:end.y-uy*9-ux*5}];
        if(!test.some(hit))break;endT=Math.max(0,endT-.002);
      }
      const end=point(endT),control={x:p0.x+(p1.x-p0.x)*endT,y:p0.y+(p1.y-p0.y)*endT};
      return `<path data-ingredient="${data.ingredientArt[index]}" data-target="${target}" data-end="${end.x-board.x},${end.y-board.y}" data-contact="${contact.x-board.x},${contact.y-board.y}" d="M${p0.x-board.x} ${p0.y-board.y} Q${control.x-board.x} ${control.y-board.y} ${end.x-board.x} ${end.y-board.y}" marker-end="url(#arrowhead)"/>`;
    }).join('');
    svg.innerHTML=`<defs><marker id="arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 9 5 0 10 3 5Z"/></marker><mask id="caption-space"><rect width="100%" height="100%" fill="white"/>${mask}</mask></defs><g mask="url(#caption-space)">${paths}</g>`;
  }
  function updatePhoneCopy(){
    if(lastPhoneMode===phone)return;lastPhoneMode=phone;
    const copies=[...method.querySelectorAll('.step-copy')];
    data.steps.forEach((text,index)=>{
    text=text.replace("5 мм","5\u00a0мм");
      const count=phone?2:[3,4,3,4,3][index],ending=text.split(' ').slice(-count).join(' '),tail=document.createElement('span');tail.className='recipe-tail';tail.textContent=ending;
      copies[index].replaceChildren(document.createTextNode(text.slice(0,-ending.length)),tail);
    });
  }
  function setMethodColumns(two){
    const list=$('steps-list'),second=$('steps-more');
    if(two&&!second){
      const wrapper=document.createElement('div');wrapper.className='method-columns';list.before(wrapper);wrapper.append(list);
      const other=document.createElement('ol');other.id='d7-steps-more';other.start=4;other.setAttribute('role','list');wrapper.append(other);
      [...list.children].slice(3).forEach(n=>other.append(n));
    }else if(!two&&second){list.append(...second.children);list.parentElement.replaceWith(list);}
  }
  function showErrorState(){
    error.hidden=!error.textContent;
    if(phone){
      intro.hidden=position===1&&panel.dataset.tightPhone==='true';
      root.querySelector('.gallery-description').hidden=Boolean(error.textContent);
      const key=error.textContent+'|'+position;if(key!==lastErrorKey){lastErrorKey=key;queueMicrotask(layout);}
    }
  }
  function centerPhonePage(){
    const active=position===0?ingredients:stage;active.style.translate='0 0';
    const ink=[...active.querySelectorAll(position===0?'.ingredient-name,.ingredient-amount':'.step-copy,.step-index')].map(textInk);
    let top=Math.min(...ink.map(x=>x.top)),bottom=Math.max(...ink.map(x=>x.bottom));
    if(position===0){
      for(const n of ingredients.querySelectorAll('.ingredient-picture')){
        const meta=art[n.dataset.art],box=n.getBoundingClientRect(),h=(meta.bounds[3]-meta.bounds[1])*Math.min(box.width/(meta.bounds[2]-meta.bounds[0]),box.height/(meta.bounds[3]-meta.bounds[1]));
        top=Math.min(top,box.y+(box.height-h)/2);bottom=Math.max(bottom,box.y+(box.height+h)/2);
      }
    }
    const host=root.querySelector('.recipe-content').getBoundingClientRect();active.style.translate=`0 ${(host.y+host.bottom-top-bottom)/2}px`;
  }
  function layout(){
    const portrait=false;
    if(disposed||portrait||panel.hidden)return;
    phone=innerHeight<=680||innerWidth<=1200;panel.dataset.uiProfile=phone?'mobile':'desktop';
    panel.dataset.tightPhone=String(phone&&innerHeight<=350);navigation.hidden=!phone;
    if(!phone&&navigation.contains(document.activeElement))panel.focus({preventScroll:true});
    ingredients.hidden=phone&&position!==0;stage.hidden=phone&&position!==1;
    setMethodColumns(phone&&panel.dataset.tightPhone==='true');updatePhoneCopy();
    if(phone){
      if(error.parentElement!==root.querySelector('.gallery-state'))root.querySelector('.gallery-state').append(error);
      if(underlay.parentElement!==phoneMaterial)phoneMaterial.prepend(underlay);
      phoneMaterial.hidden=position!==1;const label=position===0?'Ингредиенты':'Приготовление',count=`${position+1} из 2`;
      if(caption.textContent!==label)caption.textContent=label;if(counter.textContent!==count)counter.textContent=count;
      root.querySelector('.method-content').style.translate='none';ingredients.style.translate='none';$('ingredients-title').style.translate='none';
      ingredients.querySelectorAll('.ingredient-row').forEach(n=>n.style.translate='none');
    }else{
      if(error.parentElement!==footer)footer.prepend(error);
      if(underlay.parentElement!==root.querySelector('.method-backdrop'))root.querySelector('.method-backdrop').prepend(underlay);
      phoneMaterial.hidden=true;intro.hidden=false;ingredients.style.translate='none';stage.style.translate='none';
    }
    showErrorState();content.style.translate='0 0';
    root.querySelector('.method-content').style.translate='0 0';
    for(const density of ['normal','dense','tight','minimal']){
      panel.dataset.density=density;
      const style=getComputedStyle(panel);
      const tall=innerHeight>innerWidth||innerWidth<560;
      const area=tall?panel.clientHeight-parseFloat(style.paddingBlockStart)-parseFloat(style.paddingBlockEnd)-2*parseFloat(getComputedStyle(content).rowGap)-8:content.clientHeight;
      const available=area-root.querySelector('.masthead').getBoundingClientRect().height-footer.getBoundingClientRect().height-(phone?0:48);
      const required=phone?(position===0?ingredients:stage).getBoundingClientRect().height:root.querySelector('.recipe-content').getBoundingClientRect().height;
      if(required<=available+.1)break;
    }
    fitPictures();fitCookieImages();
    if(innerWidth<560||innerHeight>innerWidth){
      stage.style.translate=ingredients.style.translate='none';
      if(!position)drawArrows();centerDownloadGroup();return;
    }
    centerWindow();centerStepNumbers();
    if(phone){centerPhonePage();if(position===0&&panel.dataset.tightPhone!=='true')drawArrows();}
    else{centerGlass();drawArrows();}
    centerDownloadGroup();

  }
  function turnPage(){
    if(!phone || disposed || paused)return;
    position=1-position;
    panel.scrollTop=0;
    layout();
  }
  previous.addEventListener('click',turnPage);
  next.addEventListener('click',turnPage);
  AdventSwipe(root.querySelector('.recipe-content'),turnPage);
  // Один ресурс и одно имя используются здесь и в находках.
  close.addEventListener('click',()=>value.close());
  download.addEventListener('click',async()=>{
    if(pendingDownload||paused||document.getElementById('app').inert)return;
    pendingDownload=true;error.textContent='';showErrorState();download.setAttribute('aria-busy','true');
    const ticket=generation;
    try { await Day07Download.save(()=>!disposed&&!paused&&ticket===generation&&guard.hidden&&!panel.hidden); }
    catch(_) { if(!disposed&&!paused&&ticket===generation){error.textContent=data.error;showErrorState();} }
    finally {pendingDownload=false;download.removeAttribute('aria-busy');}
  });
  addEventListener('resize', layout);


  const observer=new ResizeObserver(layout);observer.observe(document.getElementById('app'));
  layout();document.fonts.ready.then(()=>{if(!disposed)layout();});
  return {
    layout,
    pause(){paused=true;generation++;},
    resume(){paused=false;layout();},
    restart(){position=0;error.textContent='';layout();},
    destroy(){disposed=true;generation++;paused=true;observer.disconnect();removeEventListener('resize',layout);phoneMaterial.remove();panel.classList.remove('recipe-window','ui-kit-profile');
      for(const key of ['activity','uiProfile','tightPhone','density','variant'])delete panel.dataset[key];
      panel.setAttribute('aria-labelledby','day-title');root.remove();},
    snapshot(){return{page:position+1,phone,paused,error:error.textContent};}
  };
  }
  // open/pause/close/restart — общий контракт всех дней, без отдельного запуска.
  AdventActivities.register('day-07',{
    scormSnapshot:()=>({position}),
    scormRestore(value){if([0,1].includes(value.position))position=value.position;},
    open(value){if(value.resume&&view){view.resume();return;}
      value.root.replaceChildren(document.getElementById('day-07-template').content.cloneNode(true));view=create(value);},
    pause(){view?.pause();},
    close(){view?.destroy();view=null;},
    restart(){view?.restart();}
  });
  window.Day07Review={snapshot:()=>view?.snapshot()||{open:false,page:position+1}};
})();

;
/* js/data/day-06.js */
/* Авторские24названия и реальные пары кадров в трёх размерах. */
window.day06Design = {
  "groups": [
    [
      "8-битное Рождество",
      "Один дома",
      "Лучшее рождественское представление на свете",
      "Гарри Поттер"
    ],
    [
      "Тем Рождеством",
      "Холодное сердце",
      "Анастасия",
      "Красавица и Чудовище"
    ],
    [
      "Отпуск по обмену",
      "Реальная любовь",
      "Дневник Бриджит Джонс",
      "Последний отпуск"
    ],
    [
      "Карнавальная ночь",
      "Чародеи",
      "Сирота казанская",
      "Гусарская баллада"
    ],
    [
      "День сурка",
      "Гринч — похититель Рождества",
      "Пока ты спал",
      "Эдвард Руки-ножницы"
    ],
    [
      "Друзья",
      "Теория большого взрыва",
      "Тед Лассо",
      "Это мы"
    ]
  ],
  "semanticLines": {
    "Лучшее рождественское представление на свете": [
      "Лучшее рождественское",
      "представление на свете"
    ]
  },
  "correct": "Один дома",
  "hard": "assets/images/day-06/bank-10/film-01-02-hard-1600.webp",
  "easy": "assets/images/day-06/bank-10/film-01-02-easy-1600.webp",
  "bank": [
    {
      "id": "film-01-01",
      "group": 1,
      "title": "8-битное Рождество",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-01-hard-960.webp",
            "bytes": 47332,
            "sha256": "884609296fd6cef36fdb0fb3177501d24cc3b3ad964c555bdd7986964af79679"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-01-hard-1600.webp",
            "bytes": 87586,
            "sha256": "3621091a7c5678890f2f8533a89b97d3e1a69de467f56bb7ce717d839c1a341d"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-01-hard-2560.webp",
            "bytes": 155686,
            "sha256": "b3121b26619c8a89b28cf9f790d0461198515176000410f27658931a532e8719"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-01-easy-960.webp",
            "bytes": 55264,
            "sha256": "51d76830fa1117a434c31c7a32ccc30a2450ba0f93ce68c72acecf20b5fbd852"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-01-easy-1600.webp",
            "bytes": 159862,
            "sha256": "a338002505929d625365dd56ffd694cc8ad06afc186884fbcc01b4434f1a183a"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-01-easy-2560.webp",
            "bytes": 270590,
            "sha256": "98dd6a8d0764b5521167a8be7d1fd275d253a9664fea616be4f43e2ebf4e93a2"
          }
        ]
      }
    },
    {
      "id": "film-01-02",
      "group": 1,
      "title": "Один дома",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-02-hard-960.webp",
            "bytes": 63440,
            "sha256": "3baff0a75357b7af67ebe329d69909046a6bdeb7015bb981a296ecd9e681e4ab"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-02-hard-1600.webp",
            "bytes": 109780,
            "sha256": "0f99eba787b38705315386aaa72dca4823163585619bb24a324822d8e44e53b1"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-02-hard-2560.webp",
            "bytes": 190112,
            "sha256": "3de69b7f397c476e70aae437180be4ae7809b4696132137246ae9d96256c6b44"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-02-easy-960.webp",
            "bytes": 72648,
            "sha256": "3ac356090ccdbdf809fa30f8d6354ce2762e4e7a033a19f4427bf792fe1d8a18"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-02-easy-1600.webp",
            "bytes": 155108,
            "sha256": "d27e02bef5517b25a607af0facdc30d251e7fef91daf1f7954f1e6f3c6efa09c"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-02-easy-2560.webp",
            "bytes": 280970,
            "sha256": "b2bc907570d3613dbaa1cc49225bef9b67eb10d9c502ece40175faeb8d5b3a75"
          }
        ]
      }
    },
    {
      "id": "film-01-03",
      "group": 1,
      "title": "Лучшее рождественское представление на свете",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-03-hard-960.webp",
            "bytes": 86574,
            "sha256": "45bc7051bc3c402ef240e4b779c3795bca0ec4dac583603baed1613f4be69762"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-03-hard-1600.webp",
            "bytes": 155604,
            "sha256": "b386bdc83b11ec7a505972b6b614263dcf34265e0b10bd7f18a77762775fcf56"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-03-hard-2560.webp",
            "bytes": 258920,
            "sha256": "06df05449b1bad9938789bfcde26e35976c0aadc95425a061fc53a717cd2aa03"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-03-easy-960.webp",
            "bytes": 78316,
            "sha256": "fb0586a636af7fdf5f35542cef77b9ef99e415727e4d4d556cf81cbfedaa90e2"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-03-easy-1600.webp",
            "bytes": 165580,
            "sha256": "cecebc4d142ec885fdf95ce7743bfb29101f5dfbfc351625e7cc34b914e2a2fe"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-03-easy-2560.webp",
            "bytes": 398542,
            "sha256": "ee133e4ca7a76989f6af8ec3b14099fae27d1cbfde740430a4af9805e77022b7"
          }
        ]
      }
    },
    {
      "id": "film-01-04",
      "group": 1,
      "title": "Гарри Поттер",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-04-hard-960.webp",
            "bytes": 73798,
            "sha256": "e1516452228c04cfa537541d011f30ee27c31ce005d48103d8a7fbcfe0cb4a15"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-04-hard-1600.webp",
            "bytes": 128872,
            "sha256": "e9223d891be7d8e3215a9f9c4c61361d3f9ca4b63a6417bf0b82f73a987cca52"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-04-hard-2560.webp",
            "bytes": 217640,
            "sha256": "09581169630795c107c142e9a155d2176e7d36dbcf0c6fb69fb68b750a446dd6"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-01-04-easy-960.webp",
            "bytes": 68114,
            "sha256": "b3613952024f3fd86ba03834d8945a9ccfbb40bdecff5e44b6fbc91160518871"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-01-04-easy-1600.webp",
            "bytes": 135958,
            "sha256": "9f43dc06c9d260062727744a5fa5bc9edf915f3fe9b59062978543834b940e3a"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-01-04-easy-2560.webp",
            "bytes": 233484,
            "sha256": "d9fa2ab37a333e8c9c13ceb05a334d71c093aca2bd83e95e1f769073e986cdb1"
          }
        ]
      }
    },
    {
      "id": "film-02-01",
      "group": 2,
      "title": "Тем Рождеством",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-01-hard-960.webp",
            "bytes": 91972,
            "sha256": "de29b0b4e6f0cd62697420d01905c1e716625a657b89b557f1a54ad7453bc6b8"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-01-hard-1600.webp",
            "bytes": 160586,
            "sha256": "b383c781051972708c0e37ecc6d740b8b3adcdf65458df58e607b769dda96c12"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-01-hard-2560.webp",
            "bytes": 268108,
            "sha256": "5a1e2f241cbf8a277eb396c49d71d6d94f41690d033265cce413bb5018f22bf7"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-01-easy-960.webp",
            "bytes": 46508,
            "sha256": "ecf20e6fc0e465f255880c670d46ec16c5c173758196b26c63be6b3776f0b4f9"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-01-easy-1600.webp",
            "bytes": 83812,
            "sha256": "944b4907625bf20f712589d4ea0258340d1acf58ddcd08bd1f9301d6ce1f36a2"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-01-easy-2560.webp",
            "bytes": 145498,
            "sha256": "f99ec88f694f10c02180c6680a061c6f350ef6f2159e289d496763257ba2e3fe"
          }
        ]
      }
    },
    {
      "id": "film-02-02",
      "group": 2,
      "title": "Холодное сердце",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-02-hard-960.webp",
            "bytes": 36798,
            "sha256": "c11b10b8a49f60298411b238b634563e3dfc576ba313a2b2717c9ddbcc28107f"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-02-hard-1600.webp",
            "bytes": 66090,
            "sha256": "48f7a8695136818bd8ef29a053178dc61782ea876c2b1030e3af6b999f0d1d97"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-02-hard-2560.webp",
            "bytes": 114810,
            "sha256": "0ddcaf1d97653a15cc80e62e77f356781390c544bc25cc11c716558684a8cddd"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-02-easy-960.webp",
            "bytes": 58336,
            "sha256": "79b5fda489e2042e9768d32a49ccacb6175fe7d40a3f51e55337d63d853e39c6"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-02-easy-1600.webp",
            "bytes": 102812,
            "sha256": "5afa984a650e72fac478b5c674c4772656c58d3881328595445805aef18ad63c"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-02-easy-2560.webp",
            "bytes": 174330,
            "sha256": "988560fd01de13236f490e3d5eb16678fd75f78070e797289318a1c4b11a7dbc"
          }
        ]
      }
    },
    {
      "id": "film-02-03",
      "group": 2,
      "title": "Анастасия",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-03-hard-960.webp",
            "bytes": 73392,
            "sha256": "9c6dffdfbb4d5be5b6d16a4a8b01f5ce059b2fa7af7ea0aec62783ddb836fc5d"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-03-hard-1600.webp",
            "bytes": 124930,
            "sha256": "9d997e7f27a5e10855e6544e39067d17c973825bde02186defe9ccc57b183127"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-03-hard-2560.webp",
            "bytes": 210870,
            "sha256": "7a46a3332ced41f7fda7b5b13c94137cdb2a1d1815261e995e1bfebe1619ec79"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-03-easy-960.webp",
            "bytes": 82342,
            "sha256": "30fdcbd2b9294fd9e3b1612cc875603474b575762e1aec910f147f5c23407e12"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-03-easy-1600.webp",
            "bytes": 162880,
            "sha256": "8330d2874197721f4d6c132fa9310b5f3083ab68fc70b6c2d1962ea909e4bcc2"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-03-easy-2560.webp",
            "bytes": 291268,
            "sha256": "656059dd6acf2e1e4697f0319030dbecb60fe8bd77962386df78d295e576c059"
          }
        ]
      }
    },
    {
      "id": "film-02-04",
      "group": 2,
      "title": "Красавица и Чудовище",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-04-hard-960.webp",
            "bytes": 49092,
            "sha256": "054a01615be3460134661c09e8c92b4853030b58f92879e858311dc3f8593cc7"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-04-hard-1600.webp",
            "bytes": 113870,
            "sha256": "85fc9b756d6b2a8a438035ea3d3a7a6e8e2b023ce85cf3f4a7b6c9088f9d3a2d"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-04-hard-2560.webp",
            "bytes": 213994,
            "sha256": "c2c6a91a1e4e71da87b9ad21805c1527857da2772846aa5e270e282310afb1e2"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-02-04-easy-960.webp",
            "bytes": 80102,
            "sha256": "6a0e79a33188ebb94406f90fb29fe0d8a7c0b6099f3d9e5d980ec2e3f70297a1"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-02-04-easy-1600.webp",
            "bytes": 154674,
            "sha256": "4f5e8c68acfefdaa6e1be482e3b907aaec83411fbfa96dfc9ffcb0f47e3be2d9"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-02-04-easy-2560.webp",
            "bytes": 254334,
            "sha256": "536f07a06eb86fadd311cd428265e206fdf0b61f2bb2afc0336a12e9837aed50"
          }
        ]
      }
    },
    {
      "id": "film-03-01",
      "group": 3,
      "title": "Отпуск по обмену",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-01-hard-960.webp",
            "bytes": 54462,
            "sha256": "c122912cb7ffc2c123ceabe53610dbdc462efc1ee1705b643a4c9e8bae342c30"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-01-hard-1600.webp",
            "bytes": 104488,
            "sha256": "07b660a563f8af87653486ddc9447fde08001901e07eb299c1aac4b0a7b305f3"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-01-hard-2560.webp",
            "bytes": 177760,
            "sha256": "a3bc880b71d5f9bc6076d9ed264c5db6adefee721b34e460fc6e2a2b8a9e87b3"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-01-easy-960.webp",
            "bytes": 66402,
            "sha256": "23ecdbad4d896bc0b34c81f035b5bb4bcf0d74eff4d3324b8ea9681b8843818d"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-01-easy-1600.webp",
            "bytes": 196084,
            "sha256": "5eba38a5abf6996517485fa18daafa81efd67e1467bd2b52d551e1a96f8f1691"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-01-easy-2560.webp",
            "bytes": 501482,
            "sha256": "8c9f7f74f9176f547c5116c51fc1db45531ad826eaf393cabc843ea87a254d96"
          }
        ]
      }
    },
    {
      "id": "film-03-02",
      "group": 3,
      "title": "Реальная любовь",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-02-hard-960.webp",
            "bytes": 99826,
            "sha256": "dac6c76ec70e2ed479b3e26474ec3637950b664d08a2ea9504a9ff1bddda67f5"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-02-hard-1600.webp",
            "bytes": 170260,
            "sha256": "9d7eacd3c8ae199363cb7d6c12ea0e27c869701bef5dabc0073db06ebd73a383"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-02-hard-2560.webp",
            "bytes": 282744,
            "sha256": "ba0aa6b1afe559540ec96d860e12815cb1d62b52543db4ec1ce3726c62b43f59"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-02-easy-960.webp",
            "bytes": 63332,
            "sha256": "a20561f20c15f1603ce5c7b67207d1c0829c278670bca456df007af628ab2f89"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-02-easy-1600.webp",
            "bytes": 120698,
            "sha256": "507ecd5bda030f2cafda9177756fc15f64ba3e301c01d5d9ab6e00c2651217ad"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-02-easy-2560.webp",
            "bytes": 216168,
            "sha256": "ac992cef9763d95c134399b14eee4fbe2a2bc394cc271f24d54e462bf1f05542"
          }
        ]
      }
    },
    {
      "id": "film-03-03",
      "group": 3,
      "title": "Дневник Бриджит Джонс",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-03-hard-960.webp",
            "bytes": 63066,
            "sha256": "c3de9fb7814ce946041e9719adcb47feade0ece985e92c6661a5d80ef04a886a"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-03-hard-1600.webp",
            "bytes": 109606,
            "sha256": "b440928633e76355238573886f975961c54f1a9b6bd932c50c33542ac3a85c86"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-03-hard-2560.webp",
            "bytes": 188158,
            "sha256": "45133823e568adb14fdfd7ab3e26321a861b72cac08f082ab06c0c130797b749"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-03-easy-960.webp",
            "bytes": 53202,
            "sha256": "34e0a292b3007f1d75f92de7f4580f94051fc4856d9cb2be25bb817836b69a43"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-03-easy-1600.webp",
            "bytes": 117924,
            "sha256": "dbbd47a28d02957a471947621713c5eccafd3a38f2156799b0007ff561e50d31"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-03-easy-2560.webp",
            "bytes": 211174,
            "sha256": "6bbc8fcc0c9c4277ded5c0f75bea79e6caba0235fb20f8c975ccffcfc3fc976b"
          }
        ]
      }
    },
    {
      "id": "film-03-04",
      "group": 3,
      "title": "Последний отпуск",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-04-hard-960.webp",
            "bytes": 47538,
            "sha256": "12e7904f2d80be3a19fa8247db10f9bc8df7ee4991effe76fad23c0f640441b5"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-04-hard-1600.webp",
            "bytes": 91586,
            "sha256": "1b607a7ca7d8c7a7d9a6ac06b2bdc2d9829914b934bdfefa81e4faf83840fbbb"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-04-hard-2560.webp",
            "bytes": 160720,
            "sha256": "ea86b2e9522882dbe557cf95ce86b55382af0ac62017d04a316344987cca32f3"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-03-04-easy-960-v2.webp",
            "bytes": 107996,
            "sha256": "bbbe529d35f4a0713744e8dffb83632ef2823cbe756302f12aff123c27445e3d"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-03-04-easy-1600-v2.webp",
            "bytes": 287404,
            "sha256": "ac29b52bb31d21563bb887bf318cf52f5aa57635d5040bc57c91a748a229f680"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-03-04-easy-2560-v2.webp",
            "bytes": 499496,
            "sha256": "1615b7ee4def98b01576b1ab25e1846712c5e64001f7336f4c1930ab00cc3fe1"
          }
        ]
      }
    },
    {
      "id": "film-04-01",
      "group": 4,
      "title": "Карнавальная ночь",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-01-hard-960.webp",
            "bytes": 46198,
            "sha256": "9118816e7e6c1fb7348e718dccd5531af09e74694d447037c76e9c6e4d4c4cef"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-01-hard-1600.webp",
            "bytes": 80274,
            "sha256": "6d70f517d069b592c5dae01d7fcc31ecc7fe143ae0668b87c610f147c2540aae"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-01-hard-2560.webp",
            "bytes": 135638,
            "sha256": "8f657b3dae43873acc10ddf043ab940a1086c3e1c70048f0cce0f8feec108903"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-01-easy-960.webp",
            "bytes": 64122,
            "sha256": "4562f187ba63e3a2668ddd7dad7afb6efc5f67c24fb196ee8f913bc3debb9d04"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-01-easy-1600.webp",
            "bytes": 112344,
            "sha256": "ee9d76bb748ff181fdd1bacb484998e37c19ce65f028cac41c206abe15161657"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-01-easy-2560.webp",
            "bytes": 190942,
            "sha256": "5b2806b517a8d67fee25811f02253823b9320f64e0e88cb34579177e67280f9b"
          }
        ]
      }
    },
    {
      "id": "film-04-02",
      "group": 4,
      "title": "Чародеи",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-02-hard-960.webp",
            "bytes": 66756,
            "sha256": "47ac74c97ecec23bf8e0a0c96cebfcd21291c2fd3495ff987a29c3e751fb40a6"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-02-hard-1600.webp",
            "bytes": 113644,
            "sha256": "6ed03b0368a289bab3ea0991c2db23722e488e6c82b10eb7d0d0cf1cff34146c"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-02-hard-2560.webp",
            "bytes": 192326,
            "sha256": "3dee544bd15f9b420d93d278e204f1bbac541d35ec93ac913114cf48ad9df39c"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-02-easy-960.webp",
            "bytes": 51194,
            "sha256": "16850aeb014be0f6613aae3f463857bd2d0cf8b19dd22b73f4312e43904bde63"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-02-easy-1600.webp",
            "bytes": 93168,
            "sha256": "2a60042c7245ad60612c235364863a94e80e584a25537ef7cb97c1bd2e2e2514"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-02-easy-2560.webp",
            "bytes": 156954,
            "sha256": "ec84c8470c5823f76ddbf1c91532a474e03707fd75343f603c7b11aae37d2a7b"
          }
        ]
      }
    },
    {
      "id": "film-04-03",
      "group": 4,
      "title": "Сирота казанская",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-03-hard-960.webp",
            "bytes": 53076,
            "sha256": "ba2e020529d897879f94cb8c387945fe64c48eb994287cc18f79573ecc1aefcb"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-03-hard-1600.webp",
            "bytes": 95636,
            "sha256": "65058a1ad92b47b42654c84db44052af69c8f3babbe97964a6d1ab8746252106"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-03-hard-2560.webp",
            "bytes": 165184,
            "sha256": "a85f668270cf23e6e95257530425c281986e0aae33941b46ca574759573a1386"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-03-easy-960.webp",
            "bytes": 30914,
            "sha256": "bb9dbc54d534c8555a0a7e96217edc198d073cf90c498a47daa94f3e35c5638a"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-03-easy-1600.webp",
            "bytes": 58422,
            "sha256": "91ff737958b6020fad246b007533b353e9079c21cfc7d3b24edaef38fe6d5f51"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-03-easy-2560.webp",
            "bytes": 104584,
            "sha256": "c156145595a5ab8f3406af5cb5120f4b8bab888e04b67bb7e1783fcff4cc9310"
          }
        ]
      }
    },
    {
      "id": "film-04-04",
      "group": 4,
      "title": "Гусарская баллада",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-04-hard-960.webp",
            "bytes": 48468,
            "sha256": "24d2e20453e2fe7239e2592a4a086c96be56fabd86e674de7f33bd9c65a93238"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-04-hard-1600.webp",
            "bytes": 84944,
            "sha256": "a330fa1ae5584e0dc588cfa49b02c74898f9b4e032b30c2b98bac276d2d943d1"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-04-hard-2560.webp",
            "bytes": 144102,
            "sha256": "4b92bad22946002fd1152437ff8a251ecce0dc15449702256c052b647874f966"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-04-04-easy-960.webp",
            "bytes": 72820,
            "sha256": "c36f1fa486c44db9ed1b6305372af67a7204d035e199b5a89ac3ff428ae52fc0"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-04-04-easy-1600.webp",
            "bytes": 121444,
            "sha256": "66e5ed89ae76008d0275250ecf3b22579b8c138ab3de5de49bbb03d37d8e9339"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-04-04-easy-2560.webp",
            "bytes": 202332,
            "sha256": "440279d9e23db322710a442274c6fbeba10120e693634d324f3e68640dd4e341"
          }
        ]
      }
    },
    {
      "id": "film-05-01",
      "group": 5,
      "title": "День сурка",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-01-hard-960.webp",
            "bytes": 31446,
            "sha256": "5b793b5f2d9dad1a9661b84e5caccdda038939ae59b78bf34649e94cea5a6074"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-01-hard-1600.webp",
            "bytes": 57014,
            "sha256": "8aea7146b48875ce0414262e9a70d8932d912e19a3858e18f1784c446b8ddec6"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-01-hard-2560.webp",
            "bytes": 103536,
            "sha256": "1ca3ac116deba3faf63564981452fd3cd6847c226fa7ae60ca96377df7a324f5"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-01-easy-960.webp",
            "bytes": 45558,
            "sha256": "c2e4cdc0e2bbd819c649edc5ce89a122a5b64b30da95f01d9338ffaa373aa289"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-01-easy-1600.webp",
            "bytes": 103896,
            "sha256": "b9e23bd51189790256a396f16da03437da16b7a42ecc348871eea6a0207f3a54"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-01-easy-2560.webp",
            "bytes": 184128,
            "sha256": "2d67e385a020d9ed7d8eff67f9ea5ed282f7e5075691fe72673ea0f100bc2686"
          }
        ]
      }
    },
    {
      "id": "film-05-02",
      "group": 5,
      "title": "Гринч — похититель Рождества",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-02-hard-960.webp",
            "bytes": 128464,
            "sha256": "1eb3c0238dd41a25a761b51d34763a338685ab29533894c6cd999a00720576d5"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-02-hard-1600.webp",
            "bytes": 222442,
            "sha256": "23f89468e8769d7750712e347b5f2e0db65def2cfe1a397cfd1fa8c258e76f15"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-02-hard-2560.webp",
            "bytes": 376622,
            "sha256": "b6ebbdc0497a88c21b7dbe26f54da4be5ab909789684e037004a9f4fee3c83ce"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-02-easy-960.webp",
            "bytes": 62166,
            "sha256": "5314ec0f0d62c79d964913df16f782cb9560d976bc3b803c3136c69e2a843908"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-02-easy-1600.webp",
            "bytes": 109492,
            "sha256": "d6599eedeb854c543aaf7b91d906842b70c8db65bf994b74a41b9592a5044d68"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-02-easy-2560.webp",
            "bytes": 199648,
            "sha256": "465e3e87483603ace6289eca54c6df0c1e3168b46dff7fa0fa266fd784ab578f"
          }
        ]
      }
    },
    {
      "id": "film-05-03",
      "group": 5,
      "title": "Пока ты спал",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-03-hard-960.webp",
            "bytes": 50524,
            "sha256": "0592424f8e82e0b0b0b144a27ed8f5516869e8a86eab3f0c9458b4f2ca4a262f"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-03-hard-1600.webp",
            "bytes": 112490,
            "sha256": "09905bc119be00f53acd617018bd03bd65b73fb1e8cb62b706974d198caa9cb1"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-03-hard-2560.webp",
            "bytes": 197334,
            "sha256": "312b47b9eb881f81792b962e7ff4303db4086a8963dd1c597c677f85261cd612"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-03-easy-960.webp",
            "bytes": 82026,
            "sha256": "8767382ba5634ffbbf05ec8349f163991436d6baa9f447303cb1be77bc332eb3"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-03-easy-1600.webp",
            "bytes": 154960,
            "sha256": "b9755f7292d228e60a09207b84ab4d70d4c38eba9f64353122214a7582a9e667"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-03-easy-2560.webp",
            "bytes": 263462,
            "sha256": "7bf713c891d6b9e870334e4faa010e269f3d239eadc0dc2814100c6d928a86bc"
          }
        ]
      }
    },
    {
      "id": "film-05-04",
      "group": 5,
      "title": "Эдвард Руки-ножницы",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-04-hard-960.webp",
            "bytes": 84458,
            "sha256": "8668e366139b1e213d13167b535654f2fbf14dda5c360c655af1a2e1180f7f3d"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-04-hard-1600.webp",
            "bytes": 208044,
            "sha256": "456e32f3feaa4697a1ad3b97a532c04ebc1976cbff2af73b997327ee5feef8b8"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-04-hard-2560.webp",
            "bytes": 377204,
            "sha256": "07a0fa00d7ac33797cda2bbff8e9f9da29a5e0d8c093d205ad3684f4b3662b11"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-05-04-easy-960.webp",
            "bytes": 96262,
            "sha256": "4dcc00eba50d7350efc97b93401c1e35f6c558b94a3be38d373e7426de2b763e"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-05-04-easy-1600.webp",
            "bytes": 249802,
            "sha256": "53de8ce0c4f133e27c2fd35add532c792fae64ea7d4ccd4e1a5275bdcbdd1629"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-05-04-easy-2560.webp",
            "bytes": 507510,
            "sha256": "98b69664d132fdeecf539810f33ebef77c7b42c4c9be90ef2b51f977d120017f"
          }
        ]
      }
    },
    {
      "id": "film-06-01",
      "group": 6,
      "title": "Друзья",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-01-hard-960.webp",
            "bytes": 58010,
            "sha256": "cd1bffdcd646e98494df0a80eb0072b94e91e58737f348e48072d7e81c15f59a"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-01-hard-1600.webp",
            "bytes": 98144,
            "sha256": "072496f4723a730a3ec9e81f3b8af8015859f432a6eea41db2df985ad3955f1b"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-01-hard-2560.webp",
            "bytes": 161884,
            "sha256": "b06252790ba9be0f21fe6a38341df47aef7bb2ab05f674b03fb769f6a751ef22"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-01-easy-960.webp",
            "bytes": 124996,
            "sha256": "5ab56d85ccaeca2ca73e45c8bed1743719c359c0962b5f3f18ccfe089ad629af"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-01-easy-1600.webp",
            "bytes": 311638,
            "sha256": "540ef4c9ba76773315c507b98234fb5dbf23fcaf5c26b13c14f977128ee1a842"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-01-easy-2560.webp",
            "bytes": 600758,
            "sha256": "9e47063fa0a89a116520490b67f187431dc65fb66171da4af8ca6e29dd03f41c"
          }
        ]
      }
    },
    {
      "id": "film-06-02",
      "group": 6,
      "title": "Теория большого взрыва",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-02-hard-960.webp",
            "bytes": 75044,
            "sha256": "b1bdbe9b7420d2fa02e662796115851921a6bc1d7327e4d852dc532419ee4df6"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-02-hard-1600.webp",
            "bytes": 135354,
            "sha256": "9f68ed475a5767e3476f1d11014cb7e9362a0d391aa890140811723f0f744b83"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-02-hard-2560.webp",
            "bytes": 225502,
            "sha256": "bf586ad6096a87f96e05bfeae9f6d661ba658ff0c5b4f8af6fdd606b8976b874"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-02-easy-960.webp",
            "bytes": 55886,
            "sha256": "959a4dc37034c944e5733ce2b331aa586c29b9eb38015adc797633d85ade90fa"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-02-easy-1600.webp",
            "bytes": 115248,
            "sha256": "fb9efec4a410300b5ce46af3856a83e7213012cbd72216fe8a4f04ea7f5a056a"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-02-easy-2560.webp",
            "bytes": 216730,
            "sha256": "dc761b8e0410ee38f0107bda6bda615d9e18ea35d66baf9963809bfce24eee8d"
          }
        ]
      }
    },
    {
      "id": "film-06-03",
      "group": 6,
      "title": "Тед Лассо",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-03-hard-960.webp",
            "bytes": 33114,
            "sha256": "a012e09bdad5b3caf76e5a6939f89fcbeccf07d73a395a47c03f24d247e9c38d"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-03-hard-1600.webp",
            "bytes": 59216,
            "sha256": "0f3c9f593c159f82eef8fefae8c4a77f57f0ab6813b08167c8b687f831c26340"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-03-hard-2560.webp",
            "bytes": 106064,
            "sha256": "0b68e778380b7abca44d88b4450b72aac6ce64366dadf1bd96f5ba99f95ce7ea"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-03-easy-960.webp",
            "bytes": 79940,
            "sha256": "61abcec21f1ec3d25e8fb68ee17fa9f87aceebe95a238d5ec2739e4b1236bdd6"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-03-easy-1600.webp",
            "bytes": 191748,
            "sha256": "6772515d238c1a8b22780c18569ae8a70c93efb48fdf17212a8d8ef0e0d4027b"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-03-easy-2560.webp",
            "bytes": 457036,
            "sha256": "f13ef1137bd53f53bf5f79049f803c247b3ee5badd369c734ab0b81f2fca64ba"
          }
        ]
      }
    },
    {
      "id": "film-06-04",
      "group": 6,
      "title": "Это мы",
      "variants": {
        "hard": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-04-hard-960.webp",
            "bytes": 69896,
            "sha256": "8c8e5da672afbd73cf61b3e2ee4bbb8c7dc33450ca6e2e753e1a6907111872d8"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-04-hard-1600.webp",
            "bytes": 123886,
            "sha256": "67cb63809dd055cc9ac57c93072cfdcc046f384e20387f97ea5eadbfda663010"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-04-hard-2560.webp",
            "bytes": 208228,
            "sha256": "c9043ea89cf56c69e296f19b8007e3c3e18249dc0c4378ac6ddec9dff01285bd"
          }
        ],
        "easy": [
          {
            "width": 960,
            "height": 540,
            "src": "assets/images/day-06/bank-10/film-06-04-easy-960.webp",
            "bytes": 82892,
            "sha256": "59d9a22cf050abcc27c2a5a9eaff284bfb76b1828e44777df0a27d5453d7105f"
          },
          {
            "width": 1600,
            "height": 900,
            "src": "assets/images/day-06/bank-10/film-06-04-easy-1600.webp",
            "bytes": 141268,
            "sha256": "6140a8c3199a2f64c4e96cca8b632524d9fbd76e81a8e5370c7ceeee00375337"
          },
          {
            "width": 2560,
            "height": 1440,
            "src": "assets/images/day-06/bank-10/film-06-04-easy-2560.webp",
            "bytes": 239866,
            "sha256": "7baf1ec20011aeb5e82c0a19514e4da42fdd1e42a9b9b0c2158cbbc3869ebb90"
          }
        ]
      }
    }
  ]
};

;
/* js/activities/day-06-rules.js */
"use strict";
/* Случайные очереди групп:24фильма за4раунда, вопросы и ответы перемешиваются независимо. */
window.Day06Rules = (() => {
  const films = day06Design.bank;
  const byId = new Map(films.map(film => [film.id, film]));
  const groups = [1, 2, 3, 4, 5, 6];
  function shuffle(values, random = Math.random) {
    const result = [...values];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function draw(previous, random = Math.random) {
    const state = structuredClone(previous);
    const selected = groups.map(group => {
      let queue = state.queues[group] || [];
      if (!queue.length) {
        queue = shuffle(films.filter(film => film.group === group).map(film => film.id), random);
        if (queue[0] === state.last[group]) queue.push(queue.shift());
      }
      const id = queue.shift();
      state.queues[group] = queue;
      state.last[group] = id;
      return id;
    });
    state.round = shuffle(selected, random);
    state.options = state.round.map(id => shuffle(films.filter(film => film.group === byId.get(id).group).map(film => film.id), random));
    state.index = 0;
    state.results = Array(6).fill(null);
    state.hints = Array(6).fill(false);
    state.remaining = 2000;
    state.view = "question";
    return state;
  }
  function totals(state) {
    return { recognized: state.results.filter(item => item?.correct).length, points: state.results.reduce((sum, item) => sum + (item?.points || 0), 0) };
  }
  return { draw, shuffle, totals, byId, groups };
})();

;
/* js/day-06-services.js */
"use strict";
/* Одна атомарная запись очередей и попытки; другие дни и данные комнаты не изменяются. */
window.AdventDay06Store = (() => {
  const key = "winter-advent.day06", contentVersion = "films-24-v74-bank10";
  const byId = new Map(day06Design.bank.map(film => [film.id, film]));
  let value = null, available = true, kind = "", acknowledged = false;
  let blocked = false, readOnly = false;
  function fresh() {
    return { schema: 1, contentVersion, view: "cover", round: [], options: [], index: 0, results: [], hints: [], queues: {}, last: {}, remaining: 2000 };
  }
  function validate(raw) {
    if (!raw || raw.schema !== 1 || raw.contentVersion !== contentVersion || !["cover", "question", "result"].includes(raw.view)) return null;
    if (!["round", "options", "results", "hints"].every(name => Array.isArray(raw[name]))) return null;
    if (![raw.queues, raw.last].every(obj => obj && typeof obj === "object" && !Array.isArray(obj))) return null;
    if (!Number.isFinite(raw.remaining) || raw.remaining < 0 || raw.remaining > 2000) return null;
    for (const [group, ids] of Object.entries(raw.queues)) {
      if (![1, 2, 3, 4, 5, 6].includes(Number(group)) || !Array.isArray(ids) || ids.length > 4 || new Set(ids).size !== ids.length || ids.some(id => byId.get(id)?.group !== Number(group))) return null;
    }
    if (Object.entries(raw.last).some(([group, id]) => byId.get(id)?.group !== Number(group))) return null;
    if (raw.view === "cover") {
      return raw.index === 0 && !raw.round.length && !raw.options.length && !raw.results.length && !raw.hints.length && !Object.keys(raw.queues).length && !Object.keys(raw.last).length ? structuredClone(raw) : null;
    }
    if (raw.round.length !== 6 || raw.round.some(id => !byId.has(id)) || new Set(raw.round.map(id => byId.get(id)?.group)).size !== 6) return null;
    if (raw.options.length !== 6 || raw.results.length !== 6 || raw.hints.length !== 6 || !Number.isInteger(raw.index) || raw.index < 0 || raw.index > 5) return null;
    if (Object.keys(raw.queues).length !== 6 || Object.keys(raw.last).length !== 6 || new Set(Object.values(raw.queues).map(queue => queue.length)).size !== 1) return null;
    for (let i = 0; i < 6; i++) {
      const correct = raw.round[i], group = byId.get(correct).group, ids = raw.options[i], result = raw.results[i];
      if (raw.last[group] !== correct || raw.queues[group].includes(correct)) return null;
      if (!Array.isArray(ids) || ids.length !== 4 || new Set(ids).size !== 4 || ids.some(id => byId.get(id)?.group !== group)) return null;
      if (typeof raw.hints[i] !== "boolean" || (i > raw.index && raw.hints[i])) return null;
      if ((i < raw.index && !result) || (i > raw.index && result)) return null;
      if (result !== null) {
        if (!result || typeof result !== "object" || !ids.includes(result.id)) return null;
        const success = result.id === correct, points = success ? raw.hints[i] ? 1 : 2 : 0;
        if (result.correct !== success || result.points !== points) return null;
      }
    }
    if (raw.view === "result" && (raw.index !== 5 || raw.results.some(result => !result))) return null;
    return structuredClone(raw);
  }
  function failStorage() { available = false; if (kind !== "storage") acknowledged = false; kind = "storage"; }
  function load() {
    if (value) return;
    let text = null;
    try { text = AdventStorage.getItem(key); } catch { failStorage(); }
    if (text !== null) {
      let raw;
      try { raw = JSON.parse(text); value = validate(raw); } catch {}
      if (!value) {
        blocked = true; kind = "corrupt"; readOnly = raw?.schema > 1;
        try { AdventStorage.setItem(key + ".invalid-backup", text); }
        catch { available = false; readOnly = true; }
      }
    }
    value ||= fresh();
  }
  function save(next) {
    load();
    const valid = validate(next);
    if (!valid) throw new Error("Некорректное состояние дня6");
    value = valid;
    if (available && !blocked && !readOnly) {
      try { AdventStorage.setItem(key, JSON.stringify(value)); } catch { failStorage(); }
    }
    return structuredClone(value);
  }
  function status() {
    load();
    return { available, kind, acknowledged, blocked, readOnly, notice: acknowledged ? "" : kind === "corrupt" ? "Не получилось восстановить прохождение. Можно начать новую игру." : kind === "storage" ? "Не получается сохранить прогресс в этом браузере. В этой вкладке всё продолжит работать." : "" };
  }
  return {
    key, contentVersion, fresh, validate, save, status,
    get() { load(); return structuredClone(value); },
    acknowledge(sharedStorageUnavailable = false) { acknowledged = true; if (sharedStorageUnavailable) { available = false; kind = "storage"; } },
    recover() { load(); blocked = false; value = fresh(); if (readOnly || !available) { kind = "storage"; acknowledged = false; } else { kind = ""; acknowledged = false; } return structuredClone(value); }
  };
})();

;
/* js/film-images.js */
/* Локальные WebP: текущая пара готовится заранее, декодированный кеш ограничен восемью кадрами. */
(() => {
  'use strict';
  const cache=new Map(),pinned=new Set();
  let loads=0;
  function choose(record,cssWidth){
    const target=Math.ceil(cssWidth*Math.min(devicePixelRatio||1,3));
    const pick=kind=>record.variants[kind].find(v=>v.width>=target)||record.variants[kind].at(-1);
    return{hard:pick('hard').src,easy:pick('easy').src,width:pick('hard').width};
  }
  function load(src){
    if(cache.has(src))return cache.get(src).promise;
    const image=new Image();image.decoding='async';
    const entry={image,ready:false,promise:null};
    entry.promise=(async()=>{loads++;image.src=src;await image.decode();entry.ready=true;return image;})().catch(error=>{cache.delete(src);throw error;});
    cache.set(src,entry);
    while(cache.size>8){const oldest=[...cache.keys()].find(key=>!pinned.has(key));if(!oldest)break;cache.delete(oldest);}
    return entry.promise;
  }
  async function prepare(pair){await Promise.all([load(pair.hard),load(pair.easy)]);return pair;}
  function pin(pair){pinned.clear();pinned.add(pair.hard);pinned.add(pair.easy);}
  window.day06Images={choose,load,prepare,pin,isReady:src=>Boolean(cache.get(src)?.ready),stats:()=>({loads,decoded:[...cache.values()].filter(r=>r.ready).length,entries:cache.size})};
})();

;
/* js/activities/day-06-layout.js */
/* Принятые геометрия и оптика09–10; вычисления изолированы контейнером дня6. */
window.Day06Layout = (() => {
  "use strict";
  let frame,
    currentView = "cover",
    answer = null,
    closed = false;
  const data = window.day06Design,
    coverWidths = new Map();
  const $ = (s) =>
    s === "#orientation" ? document.querySelector(s) : frame.querySelector(s);
  function inkBounds(element) {
    const ctx = document.createElement("canvas").getContext("2d"),
      style = getComputedStyle(element);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const walk = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node,
      left = Infinity,
      right = -Infinity,
      top = Infinity,
      bottom = -Infinity;
    while ((node = walk.nextNode()))
      for (let i = 0; i < node.length; i++) {
        if (!node.textContent[i].trim()) continue;
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect(),
          m = ctx.measureText(node.textContent[i]);
        const baseline = rect.bottom - m.fontBoundingBoxDescent;
        left = Math.min(left, rect.left - m.actualBoundingBoxLeft);
        right = Math.max(right, rect.left + m.actualBoundingBoxRight);
        top = Math.min(top, baseline - m.actualBoundingBoxAscent);
        bottom = Math.max(bottom, baseline + m.actualBoundingBoxDescent);
      }
    for (const svg of element.querySelectorAll("svg path")) {
      const r = svg.getBoundingClientRect(),
        stroke = parseFloat(getComputedStyle(svg).strokeWidth) / 2;
      left = Math.min(left, r.left - stroke);
      right = Math.max(right, r.right + stroke);
      top = Math.min(top, r.top - stroke);
      bottom = Math.max(bottom, r.bottom + stroke);
    }
    return { left, right, top, bottom };
  }
  // Общий перенос группы сохраняет шрифты/интервалы и уравнивает видимые внешние поля.
  function alignGroups() {
    if (closed || !$("#orientation").hidden) return;
    if (currentView !== "question") {
      frame.style.setProperty("--intro-optical-y", "0px");
      const panel = $(".intro-glass").getBoundingClientRect(),
        title = inkBounds($("#window-title")),
        button = $(
          currentView === "result" ? "#again" : "#start",
        ).getBoundingClientRect();
      frame.style.setProperty(
        "--intro-optical-y",
        (panel.top + panel.bottom - title.top - button.bottom) / 2 + "px",
      );
    } else {
      frame.style.setProperty("--question-optical-y", "0px");
      // Шапка и вся подложка — единая группа; не сдвигать шапку внутрь бумаги.
      const box = frame.getBoundingClientRect(),
        title = $("#window-title");
      const ink =
        rasterInk(title, title.getBoundingClientRect()) || inkBounds(title);
      const number = $(".ui-number"),
        numberInk =
          rasterInk(number, number.getBoundingClientRect()) ||
          inkBounds(number);
      const cross = $("#close path").getBoundingClientRect();
      const top = Math.min(ink.top, numberInk.top, cross.top - 0.75);
      const paper = $(".question-stage").getBoundingClientRect();
      frame.style.setProperty(
        "--question-optical-y",
        Math.round((box.top + box.bottom - top - paper.bottom) / 2) + "px",
      );
      layout();
      alignLabels();
      alignFeedback();
    }
  }

  // Стиль дня9; по последней правке статус оптически занимает центр места подсказки.
  function alignFeedback() {
    const label = $("#reward");
    label.style.top = "0px";
    label.style.left = "0px";
    if (!answer || $("#feedback").hidden) return;
    const dock = $(".film-footer").getBoundingClientRect();
    let dx = 0,
      dy = 0;
    for (let pass = 0; pass < 2; pass++) {
      const ink =
        rasterInk(label, label.getBoundingClientRect()) || inkBounds(label);
      if (!Number.isFinite(ink.bottom)) break;
      dx += (dock.left + dock.right - ink.left - ink.right) / 2;
      dy += (dock.top + dock.bottom - ink.top - ink.bottom) / 2;
      label.style.left = dx + "px";
      label.style.top = dy + "px";
    }
  }

  // Оптическое центрирование надписи по видимым границам глифов, без изменения шрифта.
  function alignLabels(
    labels = frame.querySelectorAll(".ui-button > span,.answer-option > span"),
  ) {
    for (const label of labels) {
      if (!label.getClientRects().length) continue;
      label.style.transform = "none";
      label.style.position = "relative";
      label.style.left = "0px";
      label.style.top = "0px";
      const parent = label.parentElement.getBoundingClientRect(),
        ink = inkBounds(label);
      if (Number.isFinite(ink.left)) {
        let dx = (parent.left + parent.right - ink.left - ink.right) / 2,
          dy = (parent.top + parent.bottom - ink.top - ink.bottom) / 2;
        label.style.left = dx + "px";
        label.style.top = dy + "px";
        // Уточнение по реальному растру той же системной гарнитуры и фазе пикселя.
        for (let pass = 0; pass < 2; pass++) {
          const raster = rasterInk(label, parent);
          if (!raster) break;
          dx += (parent.left + parent.right - raster.left - raster.right) / 2;
          dy += (parent.top + parent.bottom - raster.top - raster.bottom) / 2;
          label.style.left = dx + "px";
          label.style.top = dy + "px";
        }
      }
    }
  }
  function rasterInk(label, parent) {
    // Растр ограничен самой надписью: широкая плашка на4К не требует сканирования пустоты.
    const bounds = label.getBoundingClientRect(),
      dpr = devicePixelRatio || 1,
      pad = 4,
      ox = Math.floor(bounds.left * dpr) / dpr,
      oy = Math.floor(bounds.top * dpr) / dpr;
    const canvas = document.createElement("canvas");
    canvas.width = Math.ceil((bounds.right - ox + pad * 2) * dpr);
    canvas.height = Math.ceil((bounds.bottom - oy + pad * 2) * dpr);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.scale(dpr, dpr);
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const style = getComputedStyle(node.parentElement);
      ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      ctx.fillStyle = style.color;
      const lines = [];
      for (let i = 0; i < node.length; i++) {
        const range = document.createRange();
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const r = range.getBoundingClientRect();
        let line = lines.find((l) => Math.abs(l.y - r.top) < 0.2);
        if (!line) {
          line = { y: r.top, x: r.left, bottom: r.bottom, text: "" };
          lines.push(line);
        }
        line.text += node.textContent[i];
      }
      for (const line of lines) {
        const m = ctx.measureText(line.text);
        ctx.fillText(
          line.text,
          line.x - ox + pad,
          line.bottom - m.fontBoundingBoxDescent - oy + pad,
        );
      }
    }
    for (const svg of label.querySelectorAll("svg")) {
      const r = svg.getBoundingClientRect(),
        p = svg.querySelector("path");
      if (!p) continue;
      ctx.save();
      ctx.translate(r.left - ox + pad, r.top - oy + pad);
      ctx.scale(r.width / 24, r.height / 24);
      ctx.strokeStyle = getComputedStyle(p).stroke;
      ctx.lineWidth = parseFloat(getComputedStyle(p).strokeWidth);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(new Path2D(p.getAttribute("d")));
      ctx.restore();
    }
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let left = Infinity,
      top = Infinity,
      right = -Infinity,
      bottom = -Infinity;
    for (let y = 0; y < image.height; y++)
      for (let x = 0; x < image.width; x++)
        if (image.data[(y * image.width + x) * 4 + 3] >= 32) {
          left = Math.min(left, x);
          right = Math.max(right, x + 1);
          top = Math.min(top, y);
          bottom = Math.max(bottom, y + 1);
        }
    return Number.isFinite(left)
      ? {
          left: ox - pad + left / dpr,
          right: ox - pad + right / dpr,
          top: oy - pad + top / dpr,
          bottom: oy - pad + bottom / dpr,
        }
      : null;
  }

  // Геометрия сцены и независимый читаемый UI; размеры вычисляются при изменении окна.
  function layout() {
    const width = frame.clientWidth,
      height = frame.clientHeight;
    const mobile = matchMedia(
      "(max-height:680px), (max-width:1200px)",
    ).matches;
    frame.dataset.profile = mobile ? "mobile" : "desktop";
    const sceneWidth = Math.min(width, (height * 1672) / 941);
    frame.style.setProperty("--scene-width", sceneWidth + "px");
    frame.dataset.extended = String(sceneWidth < width - 1);
    if (currentView !== "question") {
      const container = $(".cover-content"),
        panel = $(".intro-glass"),
        close = $("#close");
      panel.style.top = "0px";
      panel.style.marginTop = "0px";
      const available = container.clientWidth,
        base = available * (mobile ? 0.74 : 0.52);
      const pad = parseFloat(getComputedStyle(frame).paddingTop),
        key = available + ":" + height + ":" + mobile + ":" + currentView;
      let target = coverWidths.get(key) || base;
      panel.style.width = target + "px";
      const orphan = () =>
        [...panel.querySelectorAll(".intro-copy:not([hidden]) p")].some((p) => {
          const node = p.firstChild,
            lines = [];
          for (const word of node.textContent.matchAll(/\S+/g)) {
            const range = document.createRange();
            range.setStart(node, word.index);
            range.setEnd(node, word.index + word[0].length);
            const y = range.getBoundingClientRect().top;
            let line = lines.find((l) => Math.abs(l.y - y) < 0.2);
            if (!line) {
              line = { y, count: 0 };
              lines.push(line);
            }
            line.count++;
          }
          return lines.length > 1 && lines.at(-1).count === 1;
        });
      const fits = () => {
        const p = panel.getBoundingClientRect(),
          c = close.getBoundingClientRect(),
          f = frame.getBoundingClientRect();
        return p.bottom + Math.max(0, c.bottom + 8 - p.top) <= f.bottom - pad;
      };
      const maximum = available;
      while ((orphan() || !fits()) && target < maximum) {
        target = Math.min(maximum, target + 8);
        panel.style.width = target + "px";
      }
      coverWidths.set(key, target);
      const p = panel.getBoundingClientRect(),
        c = close.getBoundingClientRect();
      panel.style.top = Math.max(0, c.bottom + 8 - p.top) + "px";
      const compact = mobile || innerWidth <= 1400;
      const source = compact
        ? RoomMedia.sceneFile("assets/images/day-06/cover-phone.jpg")
        : "assets/images/day-06/cover.jpg";
      if ($(".cover-art").getAttribute("src") !== source)
        $(".cover-art").src = source;
      $(".cover-picture source").srcset = source;
      $("#wall-image").setAttribute("href", source);
      return;
    }
    const stage = $(".question-stage"),
      area = $(".question-layout");
    if (stage.hidden) return;
    const s = getComputedStyle(stage),
      gap = parseFloat(getComputedStyle(area).columnGap),
      footer = mobile ? 48 : 52,
      dockGap = mobile ? 8 : 16;
    const availableWidth =
      stage.clientWidth -
      parseFloat(s.paddingLeft) -
      parseFloat(s.paddingRight);
    const availableHeight =
      stage.clientHeight -
      parseFloat(s.paddingTop) -
      parseFloat(s.paddingBottom);
    const stack = $("#answers"),
      buttons = [...stack.children],
      rowGap = mobile ? 8 : 16;
    const canvas = document.createElement("canvas"),
      ctx = canvas.getContext("2d");
    let minimumRight = mobile ? 176 : 240;
    for (const button of buttons) {
      const c = getComputedStyle(button),
        title = button.dataset.title || button.textContent;
      ctx.font = c.fontWeight + " " + c.fontSize + " " + c.fontFamily;
      const ink = (t) => {
        const m = ctx.measureText(t);
        return m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      };
      const semantic = data.semanticLines?.[title],
        need = semantic ? Math.max(...semantic.map(ink)) : ink(title);
      minimumRight = Math.max(
        minimumRight,
        Math.ceil(
          need + parseFloat(c.paddingLeft) + parseFloat(c.paddingRight) + 2 - 1,
        ),
      );
    }
    const usable = availableWidth - gap,
      heightLimit = Math.max(
        0,
        ((availableHeight - footer - dockGap) * 16) / 9,
      );
    const leftWidth = Math.max(
      144,
      Math.floor(
        Math.min((usable * 2) / 3, heightLimit, usable - minimumRight) / 16,
      ) * 16,
    );
    // Обе колонки образуют одну композицию; ширина ответов не растёт за счёт уменьшения кадра.
    const rightWidth = Math.ceil(Math.max(minimumRight, leftWidth / 2)),
      rowWidth = leftWidth + gap + rightWidth;
    area.style.width = rowWidth + "px";
    area.style.justifySelf = "start";
    area.style.marginLeft =
      Math.max(0, Math.floor((availableWidth - rowWidth) / 2)) + "px";
    area.style.gridTemplateColumns = leftWidth + "px " + rightWidth + "px";
    const photoHeight = (leftWidth * 9) / 16,
      minimums = [];
    for (const button of buttons) {
      const lines = formatAnswerLabel(button, rightWidth),
        c = getComputedStyle(button);
      const natural =
        lines.length * parseFloat(c.lineHeight) +
        parseFloat(c.paddingTop) +
        parseFloat(c.paddingBottom) +
        2;
      minimums.push(Math.max(mobile ? 48 : 52, Math.ceil(natural / 2) * 2));
    }
    const minimumStack = minimums.reduce((sum, h) => sum + h, 0) + rowGap * 3;
    const compact =
      mobile &&
      (height <= 350 ||
        width <= 620 ||
        photoHeight < minimumStack ||
        rowWidth > availableWidth);
    frame.dataset.questionLayout = compact ? "compact" : "columns";
    if (compact) {
      // Прямо разрешённый вариант тесного телефона: 2×2 снизу, подсказка рядом с кадром.
      const buttonWidth = (availableWidth - rowGap) / 2;
      const heights = buttons.map((button) => {
        const lines = formatAnswerLabel(button, buttonWidth),
          c = getComputedStyle(button);
        return Math.max(
          48,
          lines.length * parseFloat(c.lineHeight) +
            parseFloat(c.paddingTop) +
            parseFloat(c.paddingBottom) +
            2,
        );
      });
      const first = Math.max(...heights.slice(0, 2)),
        second = Math.max(...heights.slice(2)),
        answerHeight = first + rowGap + second;
      const pictureWidth = Math.max(
          128,
          Math.floor(
            Math.min(
              availableWidth - 128 - gap,
              ((availableHeight - answerHeight - dockGap) * 16) / 9,
            ) / 16,
          ) * 16,
        ),
        pictureHeight = (pictureWidth * 9) / 16;
      area.style.width = availableWidth + "px";
      area.style.marginLeft = "0px";
      area.style.gridTemplateColumns = "minmax(0,1fr)";
      area.style.height = pictureHeight + dockGap + answerHeight + "px";
      frame.style.setProperty("--column-height", pictureHeight + "px");
      frame.style.setProperty("--answer-height", answerHeight + "px");
      frame.style.setProperty("--image-dock-gap", gap + "px");
      stack.style.display = "flex";
      stack.style.gap = rowGap + "px";
      stack.style.alignContent = "normal";
      buttons.forEach((button, i) => {
        const h = i < 2 ? first : second;
        button.style.width = buttonWidth + "px";
        button.style.minHeight = h + "px";
        button.style.height = h + "px";
        button.style.flex = "0 0 " + buttonWidth + "px";
      });
      $(".film-frame").style.width = pictureWidth + "px";
      $(".film-frame").style.height = pictureHeight + "px";
      frame.dataset.compactAnswerFallback = "false";
      return;
    }
    const answerHeight = photoHeight,
      rowHeight = photoHeight + dockGap + footer;
    const free = Math.max(
      0,
      answerHeight - rowGap * 3 - minimums.reduce((sum, h) => sum + h, 0),
    );
    buttons.forEach((button, i) => {
      const height = minimums[i] + free / 4;
      button.style.width = "100%";
      button.style.minHeight = height + "px";
      button.style.height = height + "px";
      button.style.flex = "0 0 " + height + "px";
      button.style.gridRow = "";
    });
    stack.style.display = "flex";
    stack.style.gap = rowGap + "px";
    stack.style.alignContent = "normal";
    stack.style.gridTemplateRows = "";
    area.style.height = rowHeight + "px";
    frame.style.setProperty("--column-height", rowHeight + "px");
    frame.style.setProperty("--answer-height", answerHeight + "px");
    frame.style.setProperty("--image-dock-gap", dockGap + "px");
    $(".film-frame").style.width = leftWidth + "px";
    $(".film-frame").style.height = photoHeight + "px";
    frame.dataset.compactAnswerFallback = String(answerHeight !== photoHeight);
  }

  // Прямое исключение пользователя: две смысловые соразмерные строки без одиночного хвоста.
  function formatAnswerLabel(button, width) {
    const title = button.dataset.title || button.textContent,
      c = getComputedStyle(button),
      label = button.firstElementChild;
    const canvas = document.createElement("canvas"),
      ctx = canvas.getContext("2d");
    ctx.font = c.fontWeight + " " + c.fontSize + " " + c.fontFamily;
    const budget =
      width -
      parseFloat(c.paddingLeft) -
      parseFloat(c.paddingRight) -
      parseFloat(c.borderLeftWidth) -
      parseFloat(c.borderRightWidth);
    const ink = (text) => {
      const m = ctx.measureText(text);
      return m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
    };
    let lines = [title];
    if (ink(title) > budget + 1) {
      const approved = data.semanticLines?.[title];
      if (approved && approved.every((t) => ink(t) <= budget + 1))
        lines = approved;
      else {
        const words = title.split(" "),
          candidates = [];
        for (let i = 2; i <= words.length - 2; i++) {
          const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
          if (pair.every((t) => ink(t) <= budget + 1 && !/^—|—$/.test(t)))
            candidates.push(pair);
        }
        candidates.sort(
          (a, b) =>
            Math.abs(ink(a[0]) - ink(a[1])) - Math.abs(ink(b[0]) - ink(b[1])),
        );
        if (candidates.length) lines = candidates[0];
      }
    }
    // Не пересоздавать строки при той же ширине/подписи: кадр меняется независимо.
    const key = JSON.stringify(lines);
    if (label.dataset.linesKey !== key) {
      label.classList.add("answer-label");
      label.replaceChildren();
      lines.forEach((text, i) => {
        const line = document.createElement("span");
        line.className = "answer-line";
        line.textContent = text + (i < lines.length - 1 ? " " : "");
        label.append(line);
      });
      label.dataset.linesKey = key;
    }
    button.dataset.lines = String(lines.length);
    return lines;
  }

  return {
    update(root, view, result) {
      frame = root;
      currentView = view;
      answer = result;
      if(innerWidth<560 || innerHeight>innerWidth){
        frame.dataset.profile='mobile';
        frame.dataset.questionLayout='portrait';
        if(view!=="question"){
          const src=RoomMedia.sceneFile("assets/images/day-06/cover-phone.jpg");
          const img=$(".cover-art"),variant=$(".cover-picture source");
          if(variant.getAttribute("srcset")!==src)variant.srcset=src;
          if(img.getAttribute("src")!==src)img.src=src;
          $("#wall-image").removeAttribute("href");
        }
        if(view==='question'){
          for(const b of frame.querySelectorAll('.answer-option'))formatAnswerLabel(b,b.clientWidth);
          // Занимаем кадром всё свободное место после переноса названий.
          const height=s=>frame.querySelector(s).getBoundingClientRect().height;
          const vertical=s=>{
            const c=getComputedStyle(s?frame.querySelector(s):frame);
            return parseFloat(c.paddingTop)+parseFloat(c.paddingBottom);
          };
          const available=frame.clientHeight-vertical()-vertical('.question-stage')
            -height('.window-header')-height('.film-footer')-height('#answers')-3*8;
          frame.style.setProperty('--mobile-frame',Math.max(160,Math.floor(available*16/9))+'px');
        }
        return;
      }

      layout();
      alignLabels();
      alignGroups();
    },
    hint(root) {
      frame = root;
      alignLabels([$("#hint span")]);
    },
    snapshot() {
      return { profile: frame?.dataset.profile };
    },
  };
})();

;
/* js/activities/day-06.js */
"use strict";
/* Полный день6: раунд, подготовленные кадры, подсказки, видимый отсчёт и итог. */
(() => {
  const parent = document.getElementById("day-window"), app = document.getElementById("app");
  const store = AdventDay06Store, rules = Day06Rules, images = day06Images;
  let root = null, context = null, state = null, controller = null, observer = null;
  let visible = false, noticeOpen = false, imageReady = false, hintPending = false;
  let serial = 0, frameSerial = 0, fitFrame = 0, timer = null, timerStarted = 0;
  let pair = null, previousStyle = null, previousLabel = null, readyPromise = Promise.resolve();
  const $ = selector => root?.querySelector(selector);
  const current = () => rules.byId.get(state.round[state.index]);
  const result = () => state.results[state.index];
  const paused = () => !root || !visible || noticeOpen || app.inert || document.hidden || parent.hidden;
  function save() { state = store.save(state); }
  function focusWindow() { if (!paused()) root.focus({ preventScroll: true }); }

  // Остаток отсчёта сохраняется; скрытое время не расходуется.
  function pauseTimer() {
    if (timer === null) return;
    clearTimeout(timer); timer = null;
    state.remaining = Math.max(0, state.remaining - (performance.now() - timerStarted));
    save();
  }
  function runTimer() {
    if (paused() || state.view !== "question" || !result() || timer !== null) return;
    timerStarted = performance.now();
    timer = setTimeout(() => {
      timer = null;
      if (paused()) return;
      state.remaining = 2000;
      if (state.index === 5) state.view = "result";
      else state.index++;
      save(); render(); focusWindow();
    }, state.remaining);
  }
  function scheduleTimer() {
    const token = serial;
    requestAnimationFrame(() => requestAnimationFrame(() => { if (token === serial) runTimer(); }));
  }
  function fit() {
    if (!root || parent.hidden || app.inert) return;
    Day06Layout.update(root, state.view, result());
    const bounds = root.getBoundingClientRect();
    Object.assign(parent.style, { left: bounds.left + "px", top: bounds.top + "px", right: "auto", bottom: "auto", width: bounds.width + "px", height: bounds.height + "px" });
    if (!paused() && context.services.state.get().settings.snow) adventSnow.setSurface("day", root);
  }
  function scheduleFit() {
    cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(() => { fit(); refreshResolution(); });
  }
  function errorMessage(text, retry = true) {
    $("#hint-error").textContent = text;
    $("#hint-error").hidden = false;
    $("#image-error-panel").hidden = false;
    $("#retry-image").hidden = !retry;
  }
  function clearError() {
    $("#hint-error").hidden = true;
    $("#image-error-panel").hidden = true;
  }
  function syncHint() {
    const answered = Boolean(result()), hinted = state.hints[state.index];
    $("#hint").hidden = answered;
    $("#hint").disabled = !imageReady || hinted || hintPending;
    $("#hint span").textContent = hinted ? "Подсказка использована" : !$("#hint-error").hidden && imageReady ? "Повторить подсказку" : "Подсказка";
    $("#hint").setAttribute("aria-label", hinted ? "Подсказка использована" : "Подсказка: другой кадр, за верный ответ — 1 балл");
    $("#answers").inert = !imageReady || hintPending;
    for (const button of $("#answers").children) button.disabled = answered || !imageReady || hintPending;
  }
  function picture(easy) {
    $("#film-image").src = easy ? pair.easy : pair.hard;
    $("#film-image").hidden = false;
    $("#film-image").alt = result() ? `Кадр из «${current().title}»` : easy ? `Более узнаваемый кадр для вопроса ${state.index + 1}` : `Кадр для вопроса ${state.index + 1}`;
  }
  function warmNext() {
    if (!root || state.view !== "question" || paused() || RoomMedia.modest()) return;
    const width = $(".film-frame").clientWidth;
    const ahead = RoomMedia.profile().tier === "small" ? 1 : 2;
    for (let i = state.index + 1; i <= Math.min(5, state.index + ahead); i++) images.prepare(images.choose(rules.byId.get(state.round[i]), width)).catch(() => {});
  }
  async function prepareQuestion() {
    const token = ++frameSerial, id = current().id;
    pair = images.choose(current(), $(".film-frame").clientWidth);
    images.pin(pair);
    const available = images.isReady(pair.hard) && images.isReady(pair.easy);
    imageReady = available;
    $("#image-status").textContent = "Загружаем кадр…";
    $("#image-status").hidden = available;
    $("#film-image").hidden = !available;
    if (available) picture(Boolean(state.hints[state.index] || result()));
    syncHint();
    try {
      await images.prepare(pair);
      if (!root || token !== frameSerial || state.view !== "question" || current().id !== id) return;
      imageReady = true;
      picture(Boolean(state.hints[state.index] || result()));
      $("#image-status").hidden = true; clearError(); syncHint();
      warmNext();
    } catch {
      if (!root || token !== frameSerial) return;
      $("#image-status").hidden = true;
      errorMessage("Не получилось загрузить кадр. Попробуйте ещё раз.");
      syncHint();
    }
  }
  async function refreshResolution() {
    if (!root || paused() || state.view !== "question" || !imageReady || hintPending) return;
    const next = images.choose(current(), $(".film-frame").clientWidth);
    if (next.hard === pair?.hard && next.easy === pair?.easy) return;
    const token = ++frameSerial;
    try {
      await images.prepare(next);
      if (!root || token !== frameSerial || paused()) return;
      pair = next; images.pin(pair); picture(Boolean(state.hints[state.index] || result())); warmNext();
    } catch { /* Уже видимый кадр остаётся до доступной новой версии. */ }
  }

  // Подсказка обновляет только кадр и своё управление, без перестройки ответов.
  async function hint() {
    if (paused() || !imageReady || hintPending || result() || state.hints[state.index]) return;
    const token = ++serial;
    hintPending = true; clearError(); syncHint();
    $("#image-status").hidden = images.isReady(pair.easy);
    $("#image-status").textContent = "Загружаем подсказку…";
    try {
      await images.load(pair.easy);
      if (!root || token !== serial || paused()) return;
      picture(true);
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      if (!root || token !== serial || paused()) return;
      state.hints[state.index] = true; save();
      $("#answer-announcement").textContent = "Подсказка показана. За верный ответ — 1 балл.";
      focusWindow();
    } catch {
      if (root && token === serial) errorMessage("Не получилось загрузить подсказку. Балл не списан.", false);
    } finally {
      if (root && token === serial) {
        hintPending = false; $("#image-status").hidden = true; syncHint(); Day06Layout.hint(root); showNotice(); refreshResolution();
      }
    }
  }
  function cancelPending() {
    serial++; frameSerial++;
    if (hintPending && pair && !state.hints[state.index] && !result()) picture(false);
    hintPending = false;
    if (root) { $("#image-status").hidden = true; syncHint(); }
  }
  function respond(id) {
    if (paused() || !imageReady || hintPending || state.view !== "question" || result() || !state.options[state.index].includes(id)) return;
    const correct = id === current().id, points = correct ? state.hints[state.index] ? 1 : 2 : 0;
    state.results[state.index] = { id, correct, points }; state.remaining = 2000;
    save(); syncAnswers(); syncFeedback(); picture(true); syncHint(); fit(); focusWindow();
    $("#answer-announcement").textContent = `${correct ? "Верно!" : "Не совсем."} Это «${current().title}». ${points ? "Плюс " + points : "0"} ${points === 1 ? "балл" : points === 2 ? "балла" : "баллов"}.`;
    showNotice(); scheduleTimer();
  }
  function syncAnswers() {
    const area = $("#answers"), ids = state.options[state.index], answered = result();
    const key = ids.join("/");
    if (area.dataset.key !== key) {
      area.replaceChildren(); area.dataset.key = key;
      for (const id of ids) {
        const button = document.createElement("button");
        button.type = "button"; button.className = "ui-button answer-option";
        button.dataset.film = id; button.dataset.title = rules.byId.get(id).title;
        const span = document.createElement("span"); span.textContent = button.dataset.title; button.append(span);
        button.addEventListener("click", () => respond(id), { signal: controller.signal }); area.append(button);
      }
    }
    for (const button of area.children) {
      const id = button.dataset.film, correct = id === current().id;
      button.disabled = Boolean(answered);
      button.classList.toggle("answered", Boolean(answered));
      button.classList.toggle("is-correct", Boolean(answered) && correct);
      button.classList.toggle("is-wrong", Boolean(answered) && answered.id === id && !correct);
      button.setAttribute("aria-label", button.dataset.title + (answered && correct ? ". Правильный ответ" : answered?.id === id ? ". Ваш ответ, неверно" : ""));
    }
  }
  function syncFeedback() {
    const answered = result();
    root.dataset.correct = answered ? String(answered.correct) : "";
    $("#feedback").hidden = !answered;
    $("#reward").textContent = answered ? answered.correct ? answered.points === 2 ? "+2 балла" : "+1 балл" : "Не совсем так" : "";
    $("#score").textContent = "Баллы: " + rules.totals(state).points;
  }
  function render() {
    if(root)root.scrollTop=0;
    if (!root) return;
    pauseTimer(); cancelPending(); clearError();
    const question = state.view === "question", ending = state.view === "result";
    root.dataset.view = state.view;
    $("#cover").hidden = question; $("#question").hidden = !question;
    $(".question-hud").hidden = !question; $(".question-stack").hidden = !question;
    $("#intro-copy").hidden = ending; $("#result-copy").hidden = !ending;
    $("#start").hidden = ending; $("#again").hidden = !ending;
    if (question) $(".heading-stack").prepend($("#window-title"));
    else $(".intro-inner").prepend($("#window-title"));
    if (question) {
      $(".ui-number span").textContent = state.index + 1;
      $(".question-hud").setAttribute("aria-label", `Вопрос ${state.index + 1} из 6`);
      [...$(".progress").children].forEach((dot, index) => { dot.classList.toggle("current", index === state.index); dot.classList.toggle("past", index < state.index); });
      syncAnswers(); syncFeedback(); fit(); readyPromise = prepareQuestion();
      scheduleTimer();
    } else if (ending) {
      const total = rules.totals(state);
      $("#recognized").textContent = `Узнано: ${total.recognized} из 6`;
      $("#result-score").textContent = `Баллы: ${total.points} из 12`;
      $("#result-message").textContent = total.recognized === 6 ? "Все шесть узнали! Похоже, эти истории успели хорошо запомниться." : total.recognized >= 3 ? "Несколько знакомых историй вы узнали даже по таким кадрам. Остальные пока сохранили интригу." : "В этот раз кадры хорошо спрятались. В следующем раунде вас ждут другие истории.";
      fit();
    } else fit();
    showNotice();
  }
  function newRound() {
    if (paused() || state.view === "question") return;
    pauseTimer(); state = rules.draw(state); save(); render(); focusWindow();
  }
  function showNotice() {
    if (!root) return;
    let status = store.status();
    if (!status.notice && !context.services.state.status().storageAvailable && !store.status().acknowledged) status = { ...status, kind: "storage", notice: "Не получается сохранить прогресс в этом браузере. В этой вкладке всё продолжит работать." };
    if (!status.notice) return;
    pauseTimer(); noticeOpen = true;
    $("#notice-text").textContent = status.notice;
    $("#notice-action span").textContent = status.kind === "corrupt" ? "Начать заново" : "Продолжить";
    $("#day06-notice").dataset.kind = status.kind;
    $("#day06-notice").hidden = false; $(".day06-content").inert = true;
    parent.setAttribute("aria-labelledby", "notice-text");
    requestAnimationFrame(() => { if (root && noticeOpen && !app.inert) $("#day06-notice").focus({ preventScroll: true }); });
  }
  function continueNotice() {
    const corrupt = $("#day06-notice").dataset.kind === "corrupt";
    store.acknowledge(!context.services.state.status().storageAvailable); noticeOpen = false;
    $("#day06-notice").hidden = true; $(".day06-content").inert = false;
    parent.setAttribute("aria-labelledby", "window-title");
    if (corrupt) { state = store.recover(); state = rules.draw(state); save(); render(); }
    else { fit(); syncHint(); scheduleTimer(); }
    focusWindow();
  }
  function build(value) {
    context = value; state = store.get(); visible = true; noticeOpen = false;
    previousStyle = parent.getAttribute("style"); previousLabel = parent.getAttribute("aria-labelledby");
    parent.dataset.activity = "day-06"; parent.setAttribute("aria-labelledby", "window-title");
    value.root.replaceChildren(document.getElementById("day-06-template").content.cloneNode(true));
    root = value.root.querySelector("#day06"); controller = new AbortController();
    const signal = controller.signal;
    $("#close").addEventListener("click", () => context.close(), { signal });
    $("#notice-close").addEventListener("click", () => context.close(), { signal });
    $("#start").addEventListener("click", newRound, { signal });
    $("#again").addEventListener("click", newRound, { signal });
    $("#hint").addEventListener("click", hint, { signal });
    $("#retry-image").addEventListener("click", () => { clearError(); readyPromise = prepareQuestion(); }, { signal });
    $("#notice-action").addEventListener("click", continueNotice, { signal });
    addEventListener("resize", scheduleFit, { signal });
    addEventListener("pagehide", () => { pauseTimer(); cancelPending(); }, { signal });
    observer = new ResizeObserver(scheduleFit); observer.observe(app);
    document.addEventListener("keydown", event => {
      if (noticeOpen && event.key === "Tab") {
        event.preventDefault(); event.stopImmediatePropagation();
        const controls = [$("#notice-close"), $("#notice-action")], index = controls.indexOf(document.activeElement);
        controls[index < 0 ? event.shiftKey ? 1 : 0 : (index + 1) % 2].focus({ preventScroll: true });
      }
    }, { capture: true, signal });
    render();
    Promise.all([document.fonts.ready, $(".cover-art").decode().catch(() => {})]).then(() => { if (root) { fit(); focusWindow(); } });
  }
  function pause() {
    if (!root) return;
    pauseTimer(); cancelPending(); visible = false; save();
  }
  function close() {
    if (!root) return;
    pause(); controller.abort(); observer.disconnect(); cancelAnimationFrame(fitFrame);
    root.remove(); root = null; context = null; pair = null; imageReady = false;
    noticeOpen = false; delete parent.dataset.activity;
    if (previousStyle === null) parent.removeAttribute("style"); else parent.setAttribute("style", previousStyle);
    parent.setAttribute("aria-labelledby", previousLabel || "day-title");
  }
  const api = {
    open(value) {
      if (value.resume && root) { context = value; visible = true; fit(); if (state.view === "question") readyPromise = prepareQuestion(); showNotice(); scheduleTimer(); return; }
      if (root) close(); build(value);
    },
    pause, close,
    restart() { if (root && state.view === "result") newRound(); },
    snapshot() { return { state: structuredClone(state || store.get()), open: Boolean(root), paused: !visible, noticeOpen, imageReady, hintPending, cache: images.stats(), timer: timer !== null, remaining: timer === null ? state?.remaining : Math.max(0, state.remaining - performance.now() + timerStarted) }; },
    ready: () => readyPromise
  };
  AdventActivities.register("day-06", api);
  window.Day06Game = api;
})();

;
/* js/data/day-10-config.js */
"use strict";
// Три готовые основы и своё фото; единая геометрия дуг и экспорта.
window.Day10Config = {
  size: 1080,
  font: "Montserrat",
  fontWeight: 600,
  avatarTextSize: 80,
  arc: { radius: 470, thickness: 112, endPadding: 32, maxTextSpan: 2.55 },
  maxFileBytes: 10 * 1024 * 1024,
  maxPixels: 24 * 1000 * 1000,
  maxZoom: 3,
  photoTypes: ["image/jpeg", "image/png", "image/webp"],
  image: "js/data/day-10-newyear-data.js",
  templates: {
    newyear: "js/data/day-10-newyear-data.js",
    sea: "js/data/day-10-sea-data.js",
    nature: "js/data/day-10-nature-data.js",
  },
  demoPhoto: "js/data/day-10-demo-data.js",
  initial: {
    top: "Отдыхаю",
    bottom: "",
    text: "#fff4e3",
    background: "#294a34",
  },
};

;
/* js/data/day-10-copy.js */
"use strict";
// Точные сообщения полного сценария; основные подписи остаются в шаблоне редактора.
window.Day10Copy = {
  initial: "Готовим аватарку…",
  openingImage: "Открываем картинку…",
  openingPhoto: "Открываем фото…",
  assetError:
    "Не получилось открыть картинку. Выберите другую или загрузите фото.",
  photoError: "Не получилось открыть фото. Выберите другой файл.",
  photoLarge: "Фото слишком большое. Выберите файл поменьше.",
  fontError: "Не получилось загрузить шрифт. Попробуйте ещё раз.",
  previewError: "Не получилось показать аватарку. Попробуйте ещё раз.",
  pngBusy: "Готовим PNG…",
  pngError: "Не получилось подготовить аватарку. Попробуйте ещё раз.",
  pngSent:
    "Аватарка готова. Если скачивание не началось, нажмите кнопку ещё раз.",
  pngHeld: "Аватарка готова. Нажмите «Скачать аватарку».",
  launchError:
    "Не получилось начать скачивание. Нажмите «Скачать аватарку» ещё раз.",
  retry: "Попробовать ещё раз",
  download: "Скачать аватарку",
};

;
/* js/day-10-text.js */
"use strict";
// Вместимость измеряется тем же Montserrat и той же дугой, что итоговый PNG.
window.Day10Text = (() => {
  const ctx = document.createElement("canvas").getContext("2d");
  const segmenter =
    typeof Intl.Segmenter === "function"
      ? new Intl.Segmenter("ru", { granularity: "grapheme" })
      : null;
  const normalize = (value) => String(value).replace(/[\r\n\t]+/g, " ");
  function width(value, config) {
    ctx.font = `${config.fontWeight} ${config.avatarTextSize}px ${config.font}`;
    return ctx.measureText(value).width;
  }
  function fits(value, config) {
    return width(value, config) <= config.arc.radius * config.arc.maxTextSpan;
  }
  // При вставке в середину сохраняем обе части прежнего текста и целые символы.
  function take(value, config, prefix = "", suffix = "") {
    value = normalize(value);
    if (fits(prefix + value + suffix, config)) return value;
    let result = "";
    const parts = segmenter ? segmenter.segment(value) : Array.from(value);
    for (const part of parts) {
      const next = result + (typeof part === "string" ? part : part.segment);
      if (!fits(prefix + next + suffix, config)) break;
      result = next;
    }
    return result;
  }
  return { normalize, fits, take, width };
})();

;
/* js/day-10-render.js */
"use strict";
// Надписи по дуге: одинаковая геометрия для предпросмотра и скачиваемогоPNG.
window.Day10Renderer = (() => {
  function positions(ctx, text, lower, config) {
    const letters = Array.from(text),
      whole = ctx.measureText(text),
      width = whole.width;
    const radius = config.arc.radius,
      span = width / radius;
    let prefix = "";
    return {
      span,
      width,
      letters: letters.map((letter) => {
        prefix += letter;
        const after = ctx.measureText(prefix).width;
        const glyphWidth = ctx.measureText(letter).width;
        const distance = after - glyphWidth / 2 - width / 2;
        const angle = lower
          ? Math.PI / 2 - distance / radius
          : -Math.PI / 2 + distance / radius;
        return {
          letter,
          angle,
          x: config.size / 2 + radius * Math.cos(angle),
          y: config.size / 2 + radius * Math.sin(angle),
          rotation: lower ? angle - Math.PI / 2 : angle + Math.PI / 2,
          baseline:
            (whole.actualBoundingBoxAscent - whole.actualBoundingBoxDescent) /
            2,
        };
      }),
    };
  }
  function caption(ctx, text, lower, state, config) {
    if (!text) return;
    const center = config.size / 2,
      layout = positions(ctx, text, lower, config);
    const middle = lower ? Math.PI / 2 : -Math.PI / 2;
    const half = layout.span / 2 + config.arc.endPadding / config.arc.radius;
    const outer = config.arc.radius + config.arc.thickness / 2,
      inner = config.arc.radius - config.arc.thickness / 2;
    // Подложка повторяет дугу и исчезает вместе с пустой надписью.
    ctx.beginPath();
    ctx.arc(center, center, outer, middle - half, middle + half);
    ctx.arc(center, center, inner, middle + half, middle - half, true);
    ctx.closePath();
    ctx.fillStyle = state.background;
    ctx.fill();
    ctx.fillStyle = state.text;
    ctx.textAlign = "center";
    for (const glyph of layout.letters) {
      ctx.save();
      ctx.translate(glyph.x, glyph.y);
      ctx.rotate(glyph.rotation);
      ctx.fillText(glyph.letter, 0, glyph.baseline);
      ctx.restore();
    }
    return layout;
  }
  function draw(ctx, state, config) {
    ctx.font = `${config.fontWeight} ${config.avatarTextSize}px ${config.font}`;
    ctx.textBaseline = "alphabetic";
    return {
      top: caption(ctx, state.top.trim(), false, state, config),
      bottom: caption(ctx, state.bottom.trim(), true, state, config),
    };
  }
  return { draw, positions };
})();

;
/* js/day-10-services.js */
"use strict";
// Границы браузерных операций: обычный редактор использует настоящие локальные службы.
window.Day10Services = {
  async loadFont(config) {
    const faces = await document.fonts.load(
      `${config.fontWeight} ${config.avatarTextSize}px ${config.font}`,
    );
    if (!faces.length) throw new Error("font");
  },
  decodeImage: (image) => image.decode(),
  render: (draw) => draw(),
  encode: (canvas) =>
    new Promise((resolve, reject) =>
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("blob"))),
        "image/png",
      ),
    ),
  transfer(blob) {
    const url = URL.createObjectURL(blob),
      link = document.createElement("a");
    link.href = url;
    link.download = "day-10-avatar.png";
    try {
      link.click();
    } catch (error) {
      URL.revokeObjectURL(url);
      throw error;
    }
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  },
};

;
/* js/activities/day-10.js */
"use strict";
// Генератор аватарки: локальный круг, две надписи, кадр и PNG.
(() => {
  const config = window.Day10Config;
  const copy = window.Day10Copy,
    services = window.Day10Services;
  const resources = new Map();
  // Локальные JS-данные предотвращают tainted canvas при обычномfile://.
  function loadLocalImage(key) {
    if (!resources.has(key))
      resources.set(
        key,
        new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = `js/data/day-10-${key}-data.js`;
          script.onload = () => resolve(window.Day10ImageData[key]);
          script.onerror = () => {
            resources.delete(key);
            reject(new Error("resource"));
          };
          document.head.append(script);
        }),
      );
    return resources.get(key);
  }
  let view = null,
    lastContext = null;
  function create(context) {
    const panel = document.getElementById("day-window");
    panel.classList.add("ui-kit-profile");
    panel.dataset.activity = "day-10";
    panel.setAttribute("aria-labelledby", "d10-title");
    context.root.innerHTML = `<main id="day-10">
      <header class="d10-header"><h1 id="d10-title" class="ui-title">Отпускная аватарка</h1><button id="d10-close" class="close-control" aria-label="Закрыть редактор"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header>
      <div class="d10-body"><div class="d10-workspace">
        <div class="d10-preview-column"><div class="d10-preview-space"><canvas id="d10-canvas" width="1080" height="1080" role="img" aria-label="Предпросмотр аватарки"></canvas></div><p id="d10-photo-help" class="d10-photo-help ui-caption" hidden>Перемещайте фото внутри круга.</p><button id="d10-download" class="ui-button d10-download" disabled><span>Скачать аватарку</span></button></div>
        <div class="d10-form">
          <div class="d10-sources" role="radiogroup" aria-label="Картинка"><button class="d10-source" data-theme="newyear" role="radio" aria-checked="true" id="d10-newyear"><span>Отмечаю Новый год</span></button><button class="d10-source" data-theme="sea" role="radio" aria-checked="false" id="d10-sea"><span>Отдыхаю на море</span></button><button class="d10-source" data-theme="nature" role="radio" aria-checked="false" id="d10-nature"><span>Наслаждаюсь природой</span></button></div>
          <div class="d10-row d10-preset-row"><label class="d10-field"><span>Надпись</span><select id="d10-preset"><option>В отпуске</option><option>Выходной день</option><option selected>Отдыхаю</option><option>Свой текст</option></select></label><button class="ui-button secondary d10-upload" id="d10-upload">Загрузить фото</button><input id="d10-file" type="file" accept="image/jpeg,image/png,image/webp" hidden></div>
          <div class="d10-row"><label class="d10-field"><span>Сверху</span><input id="d10-top" type="text" value="Отдыхаю" placeholder="Ваш текст" autocomplete="off"></label><label class="d10-field"><span>Снизу</span><input id="d10-bottom" type="text" placeholder="Например: до 15 января" autocomplete="off"></label></div>
          <div class="d10-row d10-colors"><div class="d10-field d10-color-field"><span id="d10-text-label">Цвет текста</span><div class="d10-color-controls"><input id="d10-text" type="color" value="#fff4e3" aria-labelledby="d10-text-label"><input id="d10-text-hex" class="d10-hex" type="text" value="#FFF4E3" aria-label="Цвет текста, HEX" autocomplete="off" spellcheck="false" autocapitalize="characters"></div></div><div class="d10-field d10-color-field"><span id="d10-background-label">Цвет фона</span><div class="d10-color-controls"><input id="d10-background" type="color" value="#294a34" aria-labelledby="d10-background-label"><input id="d10-background-hex" class="d10-hex" type="text" value="#294A34" aria-label="Цвет фона, HEX" autocomplete="off" spellcheck="false" autocapitalize="characters"></div></div></div>
          <div class="d10-meta"><p class="d10-privacy ui-caption">Фото остаётся на вашем устройстве и не отправляется на сервер.</p><div id="d10-zoom" class="d10-zoom" role="group" aria-labelledby="d10-zoom-label" hidden><span id="d10-zoom-label" class="ui-caption">Масштаб фото</span><button id="d10-minus" class="ui-button secondary" aria-label="Уменьшить фото">−</button><button id="d10-plus" class="ui-button secondary" aria-label="Увеличить фото">+</button></div></div>
          <p id="d10-message" class="d10-message ui-caption" role="status" aria-live="polite"></p>
        </div>
      </div></div></main>`;
    const root = document.getElementById("day-10"),
      $ = (id) => root.querySelector("#d10-" + id);
    for (const source of root.querySelectorAll(".d10-source")) {
      source.classList.add("ui-image-choice", "ui-theme-choice");
      source.tabIndex = source.dataset.theme === "newyear" ? 0 : -1;
    }
    for (const field of root.querySelectorAll(".d10-field"))
      field.classList.add("ui-field");
    $("message").classList.add("ui-form-message");
    $("canvas").classList.add("ui-crop-target");
    const canvas = $("canvas"),
      ctx = canvas.getContext("2d", { willReadFrequently: true });
    const stage = document.createElement("canvas");
    stage.width = stage.height = config.size;
    let stageCtx = stage.getContext("2d", { willReadFrequently: true }),
      resetStage = false;
    const form = root.querySelector(".d10-form"),
      workspace = root.querySelector(".d10-workspace");
    // Масштаб явно подписан и относится только к своему фото; цвета имеют HEX-пару.
    const privacy = root.querySelector(".d10-privacy");
    privacy.remove();
    root.querySelector(".d10-header").insertBefore($("zoom"), $("close"));
    root.querySelector(".d10-meta").remove();
    const feedback = document.createElement("div");
    feedback.className = "d10-feedback ui-caption";
    const feedbackCopy = document.createElement("div");
    feedbackCopy.className = "d10-feedback-copy";
    feedbackCopy.append(
      $("photo-help"),
      document.createTextNode(" "),
      $("message"),
      document.createTextNode(" "),
      privacy,
    );
    // Существующее сообщение оболочки находится в потоке этого окна, без второй модалки.
    const storageNotice = document.getElementById("storage-notice"),
      storageParent = storageNotice.parentNode,
      storageNext = storageNotice.nextSibling;
    feedbackCopy.insertBefore(storageNotice, privacy);
    feedbackCopy.insertBefore(document.createTextNode(" "), privacy);
    feedback.append(feedbackCopy);
    workspace.append(feedback);
    // Тесный телефон сохраняет все поля; переносим те же узлы без сброса данных.
    const header = root.querySelector(".d10-header"),
      previewColumn = root.querySelector(".d10-preview-column"),
      previewSpace = root.querySelector(".d10-preview-space"),
      sources = root.querySelector(".d10-sources"),
      presetRow = root.querySelector(".d10-preset-row"),
      presetField = $("preset").closest("label"),
      textRow = $("top").closest(".d10-row"),
      compactTools = document.createElement("div");
    compactTools.className = "d10-compact-tools";
    let tightLayout = false;
    function arrangeTight(enabled) {
      if (enabled === tightLayout) return;
      const focused = document.activeElement;
      tightLayout = enabled;
      root.dataset.tight = String(enabled);
      if (enabled) {
        feedback.append(pad);
        compactTools.append(previewSpace);
        header.insertBefore($("download"), $("close"));
        sources.append($("upload"));
        textRow.prepend(presetField);
        textRow.append(compactTools);
        root.querySelector(".d10-colors").append($("zoom"));
        root.append(feedback);
      } else {
        previewColumn.prepend(previewSpace);
        previewColumn.append(pad, $("download"));
        header.insertBefore($("zoom"), $("close"));
        presetRow.append(presetField, $("upload"));
        workspace.append(feedback);
        compactTools.remove();
      }
      if (
        focused?.isConnected &&
        root.contains(focused) &&
        !document.querySelector("#app").inert
      )
        focused.focus({ preventScroll: true });
    }
    $("photo-help").hidden = false;
    $("photo-help").textContent = "";
    const state = {
      source: "newyear",
      image: null,
      loadingSource: null,
      initializing: true,
      fontStatus: "loading",
      assetError: "",
      previewError: false,
      hasGoodPreview: false,
      zoom: 1,
      x: 0,
      y: 0,
      top: config.initial.top,
      bottom: "",
      text: config.initial.text,
      background: config.initial.background,
      paused: false,
      busy: false,
      error: "",
      operationError: "",
      operationKind: "error",
      photoError: "",
      validationErrors: [],
      colorErrors: { text: false, background: false },
      ready: false,
    };
    let disposed = false,
      request = 0,
      ownedUrl = null,
      drag = null,
      fontReady = false,
      downloadBlob = null;
    const pendingUrls = new Set();
    for (const name of ["top", "bottom"]) {
      $(name).disabled = true;
      $(name).setAttribute(
        "aria-description",
        "Длина ограничена размером дуги. Лишние символы не добавляются.",
      );
    }
    const abort = new AbortController(),
      on = (element, event, fn) =>
        element.addEventListener(event, fn, { signal: abort.signal });
    const fontNeeded = () => Boolean(state.top.trim() || state.bottom.trim());
    function syncControls() {
      const arrows=root.querySelector('.d10-nudge');
      if(arrows)arrows.hidden=state.source!=='photo';
      for (const el of root.querySelectorAll("input,select,button")) {
        if (el === $("close") || el === $("download")) continue;
        el.disabled =
          state.busy ||
          (["d10-top", "d10-bottom"].includes(el.id) &&
            state.fontStatus === "loading");
      }
      $("minus").disabled = state.busy || state.zoom <= 1;
      $("plus").disabled = state.busy || state.zoom >= config.maxZoom;
      const retry =
        (fontNeeded() && state.fontStatus === "error") || state.previewError;
      const label = state.busy
        ? copy.pngBusy
        : retry
          ? copy.retry
          : copy.download;
      const changed = $("download").firstElementChild.textContent !== label;
      if (changed) $("download").firstElementChild.textContent = label;
      $("download").dataset.action = retry ? "retry" : "download";
      $("download").setAttribute("aria-busy", String(state.busy));
      $("download").setAttribute("aria-disabled", String(state.busy));
      // Во время PNG кнопка удерживает фокус; повтор защищён состоянием busy.
      $("download").disabled =
        !state.busy &&
        (state.initializing ||
          Boolean(state.loadingSource) ||
          (fontNeeded() && state.fontStatus === "loading") ||
          (!retry && !state.ready));
      canvas.setAttribute("aria-disabled", String(state.busy));
      return changed;
    }
    function message(text = "", kind = "error") {
      state.operationError = text;
      state.operationKind = kind;
      const errors = [
        ...state.validationErrors,
        state.photoError,
        state.assetError,
        fontNeeded() && state.fontStatus === "error" ? copy.fontError : "",
        state.previewError ? copy.previewError : "",
      ].filter(Boolean);
      const preparing =
        state.initializing || (fontNeeded() && state.fontStatus === "loading")
          ? copy.initial
          : state.loadingSource
            ? state.loadingSource === "photo"
              ? copy.openingPhoto
              : copy.openingImage
            : "";
      state.error = [...errors, preparing || text].filter(Boolean).join(" ");
      const nextKind = errors.length ? "error" : preparing ? "info" : kind;
      const changedControl = syncControls();
      if (
        $("message").textContent === state.error &&
        $("message").dataset.kind === nextKind
      ) {
        if (changedControl) layout();
        return;
      }
      $("message").textContent = state.error;
      $("message").dataset.kind = nextKind;
      layout();
    }
    // Canvas и PNG используют одну функцию рисования, без второй версии шаблона.
    function paint() {
      if (disposed || state.paused) return;
      const top = state.top.trim(),
        bottom = state.bottom.trim();
      ctx.font = `${config.fontWeight} ${config.avatarTextSize}px ${config.font}`;
      const invalid = [];
      $("photo-help").textContent =
        state.source === "photo" ? "Перемещайте фото внутри круга." : "";
      for (const [name, value] of [
        ["top", top],
        ["bottom", bottom],
      ]) {
        const metrics = ctx.measureText(value);
        const bad =
          fontReady &&
          metrics.width / config.arc.radius > config.arc.maxTextSpan;
        $(name).setAttribute("aria-invalid", String(bad));
        $(name).setAttribute("aria-describedby", "d10-message");
        if (bad)
          invalid.push(
            `Надпись ${name === "top" ? "сверху" : "снизу"} не помещается. Сделайте её короче.`,
          );
      }
      state.validationErrors =
        invalid.length > 1
          ? ["Надписи не помещаются. Сделайте их короче."]
          : [...invalid];
      const invalidColor = Object.values(state.colorErrors).some(Boolean);
      if (invalidColor)
        state.validationErrors.push("Введите HEX-код цвета: #RRGGBB.");
      if (invalid.length || invalidColor) {
        state.ready = false;
        $("photo-help").textContent = invalid.length
          ? "Предпросмотр обновится после исправления надписи."
          : "Предпросмотр обновится после исправления цвета.";
        message(state.operationError, state.operationKind);
        return;
      }
      if (!state.image || state.previewError) {
        state.ready = false;
        message(state.operationError, state.operationKind);
        return;
      }
      const n = config.size;
      const canFinish = !fontNeeded() || fontReady;
      if (!canFinish && state.hasGoodPreview) {
        state.ready = false;
        message(state.operationError, state.operationKind);
        return;
      }
      try {
        services.render(() => {
          if (resetStage) {
            stage.width = stage.height = n;
            stageCtx = stage.getContext("2d", { willReadFrequently: true });
            resetStage = false;
          }
          stageCtx.clearRect(0, 0, n, n);
          stageCtx.save();
          try {
            stageCtx.beginPath();
            stageCtx.arc(n / 2, n / 2, n / 2, 0, Math.PI * 2);
            stageCtx.clip();
            const cover =
              Math.max(n / state.image.width, n / state.image.height) *
              state.zoom;
            const w = state.image.width * cover,
              h = state.image.height * cover;
            state.x = Math.max(-(w - n) / 2, Math.min((w - n) / 2, state.x));
            state.y = Math.max(-(h - n) / 2, Math.min((h - n) / 2, state.y));
            stageCtx.drawImage(
              state.image,
              (n - w) / 2 + state.x,
              (n - h) / 2 + state.y,
              w,
              h,
            );
            if (fontReady) Day10Renderer.draw(stageCtx, state, config);
          } finally {
            stageCtx.restore();
          }
        });
        ctx.clearRect(0, 0, n, n);
        ctx.drawImage(stage, 0, 0);
        state.ready = canFinish;
        if (canFinish) state.hasGoodPreview = true;
      } catch (error) {
        resetStage = true;
        state.previewError = true;
        state.ready = false;
        downloadBlob = null;
      }
      message(state.operationError, state.operationKind);
    }
    const inkContext = document.createElement("canvas").getContext("2d");
    function visibleInk(element) {
      let probe = element.querySelector(".d10-baseline-probe");
      if (!probe) {
        probe = document.createElement("span");
        probe.className = "d10-baseline-probe";
        probe.setAttribute("aria-hidden", "true");
        Object.assign(probe.style, {
          display: "inline-block",
          width: "0",
          height: "0",
          verticalAlign: "baseline",
        });
        element.append(probe);
      }
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT),
        range = document.createRange(),
        letters = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        for (let i = 0; i < node.length; i++)
          if (node.textContent[i].trim()) {
            range.setStart(node, i);
            range.setEnd(node, i + 1);
            const box = range.getBoundingClientRect();
            letters.push({
              letter: node.textContent[i],
              y: box.y,
              font: getComputedStyle(node.parentElement).font,
            });
          }
      }
      if (!letters.length) return null;
      const lastY = Math.max(...letters.map((x) => x.y)),
        baseline = probe.getBoundingClientRect().top;
      let top = Infinity,
        bottom = -Infinity;
      for (const item of letters) {
        inkContext.font = item.font;
        const m = inkContext.measureText(item.letter),
          line = baseline - (lastY - item.y);
        top = Math.min(top, line - m.actualBoundingBoxAscent);
        bottom = Math.max(bottom, line + m.actualBoundingBoxDescent);
      }
      return { top, bottom };
    }
    function layout() {
      if (disposed) return;
      
      const phone = innerWidth <= 1200 || innerHeight <= 680;
      panel.dataset.uiProfile = phone ? "mobile" : "desktop";
      const column=innerWidth<560||innerWidth<760&&innerHeight>innerWidth;
      arrangeTight(!column&&phone && (innerHeight <= 350 || innerWidth <= 620));
      if(column){
        workspace.style.gridTemplateColumns='minmax(0,1fr)';
        workspace.style.gridTemplateRows='auto';
        root.style.setProperty('--preview-size','clamp(136px,24dvh,228px)');
        root.style.setProperty('--d10-workspace-y','0px');
        return;
      }
      if (tightLayout) {
        // Круг остаётся пригодной целью касания, поля и кнопки не масштабируются.
        workspace.style.gridTemplateColumns = "minmax(0, 1fr)";
        workspace.style.gridTemplateRows = "auto";
        root.style.setProperty("--preview-size", "48px");
        root.style.setProperty("--d10-workspace-y", "0px");
      } else {
        // Кнопка скачивания и круг имеют общий центр; пустую колонку не растягиваем.
        const available = workspace.getBoundingClientRect().width;
        const rowHeight = form.getBoundingClientRect().height;
        const firstColumn =
          innerWidth <= 720
            ? 152
            : Math.min(
                Math.max(phone ? 181 : 230, rowHeight - (phone ? 56 : 68)),
                available - (phone ? 420 : 580) - (phone ? 16 : 24),
              );
        workspace.style.gridTemplateColumns = `${firstColumn}px minmax(0, 1fr)`;
        const height = form.getBoundingClientRect().height;
        workspace.style.gridTemplateRows = height + "px auto";
        const space = root
          .querySelector(".d10-preview-space")
          .getBoundingClientRect();
        root.style.setProperty(
          "--preview-size",
          Math.max(1, Math.min(space.width, space.height)) + "px",
        );
        // Полупиксель от центрирования на нечётной высоте не смещает видимые поля кнопок.
        const workspaceTop = workspace.getBoundingClientRect().top;
        const oldShift =
          parseFloat(root.style.getPropertyValue("--d10-workspace-y")) || 0;
        root.style.setProperty(
          "--d10-workspace-y",
          Math.round(workspaceTop) - (workspaceTop - oldShift) + "px",
        );
      }
      // Шапка закреплена сверху по прямой правке пользователя; содержимое в оставшемся поле.
      // Надпись и знаки масштаба центрируются по видимым буквам, а не по строке.
      for (const button of root.querySelectorAll(
        ".ui-button, .ui-theme-choice",
      )) {
        if (!button.getClientRects().length) continue;
        let label = button.firstElementChild;
        if (!label) {
          label = document.createElement("span");
          label.textContent = button.textContent;
          button.replaceChildren(label);
        }
        label.classList.add("d10-action-copy");
        const ink = visibleInk(label),
          box = button.getBoundingClientRect();
        if (ink) {
          const current =
            parseFloat(label.style.getPropertyValue("--d10-button-ink-y")) || 0;
          label.style.setProperty(
            "--d10-button-ink-y",
            Math.round(
              current + (box.top + box.bottom - ink.top - ink.bottom) / 2,
            ) + "px",
          );
        }
      }
    }
    async function setImage(url, source, owns = false) {
      const ticket = ++request;
      state.loadingSource = source;
      state.photoError = "";
      state.assetError = "";
      message();
      try {
        const image = new Image();
        image.src =
          url === config.templates[source] ? await loadLocalImage(source) : url;
        await services.decodeImage(image, source);
        if (disposed || ticket !== request) {
          if (owns) {
            URL.revokeObjectURL(url);
            pendingUrls.delete(url);
          }
          return;
        }
        if (image.width * image.height > config.maxPixels) {
          throw new Error("large");
        }
        if (ownedUrl) URL.revokeObjectURL(ownedUrl);
        ownedUrl = owns ? url : null;
        if (owns) pendingUrls.delete(url);
        state.loadingSource = null;
        state.previewError = false;
        state.source = source;
        state.image = image;
        state.zoom = 1;
        state.x = 0;
        state.y = 0;
        downloadBlob = null;
        for (const key of Object.keys(config.templates)) {
          $(key).setAttribute("aria-checked", String(source === key));
          $(key).tabIndex =
            source === key || (source === "photo" && key === "newyear")
              ? 0
              : -1;
        }
        $("upload").textContent =
          source === "photo" ? "Заменить фото" : "Загрузить фото";
        $("zoom").hidden = source !== "photo";
        canvas.dataset.photo = String(source === "photo");
        canvas.tabIndex = source === "photo" ? 0 : -1;
        canvas.setAttribute(
          "aria-label",
          source === "photo" ? "Перемещение фото" : "Предпросмотр аватарки",
        );
        if (source === "photo")
          canvas.setAttribute(
            "aria-description",
            "Используйте стрелки, чтобы переместить фото внутри круга.",
          );
        message();
        paint();
        layout();
      } catch (error) {
        if (owns) {
          URL.revokeObjectURL(url);
          pendingUrls.delete(url);
        }
        if (disposed || ticket !== request) return;
        state.loadingSource = null;
        if (source === "photo") {
          state.photoError =
            error.message === "large" ? copy.photoLarge : copy.photoError;
          message();
        } else {
          state.assetError = copy.assetError;
          resources.delete(source);
          if (!state.image)
            canvas.setAttribute("aria-label", "Картинка не открылась");
          message();
        }
      }
    }
    async function uploadFile(file) {
      if (!file) return;
      if (file.size > config.maxFileBytes) {
        state.photoError = "Фото слишком большое. Выберите файл поменьше.";
        message();
        return;
      }
      if (!config.photoTypes.includes(file.type)) {
        state.photoError = "Не получилось открыть фото. Выберите другой файл.";
        message();
        return;
      }
      const url = URL.createObjectURL(file);
      pendingUrls.add(url);
      await setImage(url, "photo", true);
    }
    function updateText() {
      for (const name of ["top", "bottom"]) {
        const field = $(name),
          cursor = field.selectionStart;
        const clean = Day10Text.normalize(field.value);
        // Без шрифта разрешено убрать надпись; новые знаки ждут настоящих метрик.
        const old = state[name];
        let deletionAt = 0;
        for (const char of old) if (char === clean[deletionAt]) deletionAt++;
        const safeWithoutFont =
          clean === "" ||
          deletionAt === clean.length ||
          (name === "top" &&
            ["В отпуске", "Выходной день", "Отдыхаю"].includes(clean));
        const fitted = fontReady
          ? Day10Text.take(clean, config)
          : safeWithoutFont
            ? clean
            : old;
        if (field.value !== fitted) {
          field.value = fitted;
          const next = Math.min(cursor ?? fitted.length, fitted.length);
          field.setSelectionRange(next, next);
        }
        state[name] = fitted;
      }
      downloadBlob = null;
      message();
      paint();
    }
    function setBusy(busy) {
      state.busy = busy;
      if (syncControls()) layout();
    }
    async function download() {
      if (state.busy || !state.ready || state.loadingSource) return;
      const ticket = request;
      setBusy(true);
      message();
      try {
        const blob = downloadBlob || (await services.encode(canvas));
        if (disposed || ticket !== request) return;
        if (state.paused || document.hidden ) {
          downloadBlob = blob;
          message(copy.pngHeld, "success");
          return;
        }
        try {
          services.transfer(blob);
          message(copy.pngSent, "success");
        } catch (error) {
          downloadBlob = blob;
          message(copy.launchError);
        }
      } catch (_) {
        if (!disposed) message(copy.pngError);
      } finally {
        if (!disposed) {
          setBusy(false);
          paint();
          layout();
        }
      }
    }
    async function prepareFont() {
      state.fontStatus = "loading";
      fontReady = false;
      downloadBlob = null;
      message();
      try {
        await services.loadFont(config);
        if (disposed) return;
        state.fontStatus = "ready";
        fontReady = true;
        updateText();
      } catch (error) {
        if (disposed) return;
        state.fontStatus = "error";
        fontReady = false;
        paint();
        message();
      } finally {
        if (!disposed) {
          syncControls();
          layout();
        }
      }
    }
    async function primary() {
      if (disposed || state.busy || state.paused) return;
      if (fontNeeded() && state.fontStatus === "error") {
        await prepareFont();
        return;
      }
      if (state.previewError) {
        state.previewError = false;
        paint();
        layout();
        return;
      }
      return download();
    }
    on($("close"), "click", () => context.close());
    on($("upload"), "click", () => {
      $("file").value = "";
      $("file").click();
    });
    on($("file"), "change", () => uploadFile($("file").files[0]));
    on($("file"), "cancel", () => $("upload").focus({ preventScroll: true }));
    for (const [key, url] of Object.entries(config.templates))
      on($(key), "click", () => {
        if (
          !state.image ||
          state.assetError ||
          state.source !== key ||
          state.loadingSource
        )
          setImage(url, key);
      });
    // Группа тем доступна стрелками; Tab посещает только одну текущую тему.
    const themeKeys = Object.keys(config.templates);
    for (const key of themeKeys)
      on($(key), "keydown", (event) => {
        if (
          ![
            "ArrowLeft",
            "ArrowRight",
            "ArrowUp",
            "ArrowDown",
            "Home",
            "End",
          ].includes(event.key)
        )
          return;
        event.preventDefault();
        const at = themeKeys.indexOf(key);
        const index =
          event.key === "Home"
            ? 0
            : event.key === "End"
              ? themeKeys.length - 1
              : (at +
                  (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1) +
                  themeKeys.length) %
                themeKeys.length;
        $(themeKeys[index]).focus();
        $(themeKeys[index]).click();
      });
    on($("preset"), "change", () => {
      if ($("preset").value !== "Свой текст")
        $("top").value = $("preset").value;
      else $("top").focus();
      updateText();
    });
    // До изменения поля отсекаем лишний ввод; вставка сохраняет текст по обе стороны выделения.
    for (const name of ["top", "bottom"]) {
      const field = $(name);
      function insertLimited(text) {
        const start = field.selectionStart ?? field.value.length;
        const end = field.selectionEnd ?? start;
        const prefix = field.value.slice(0, start),
          suffix = field.value.slice(end);
        const fitted = Day10Text.take(text, config, prefix, suffix);
        if (!fitted) return;
        field.setRangeText(fitted, start, end, "end");
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
      on(field, "beforeinput", (event) => {
        if (!fontReady && event.inputType?.startsWith("insert")) {
          event.preventDefault();
          return;
        }
        if (
          !fontReady ||
          event.isComposing ||
          !event.cancelable ||
          !event.inputType.startsWith("insert")
        )
          return;
        const text = event.data ?? event.dataTransfer?.getData("text/plain");
        if (text == null) return;
        const start = field.selectionStart ?? field.value.length,
          end = field.selectionEnd ?? start;
        const clean = Day10Text.normalize(text);
        if (
          !Day10Text.fits(
            field.value.slice(0, start) + clean + field.value.slice(end),
            config,
          ) ||
          clean !== text
        ) {
          event.preventDefault();
          insertLimited(clean);
        }
      });
      on(field, "paste", (event) => {
        if (!fontReady) {
          event.preventDefault();
          return;
        }
        if (!event.clipboardData) return;
        const text = event.clipboardData.getData("text/plain"),
          clean = Day10Text.normalize(text);
        const start = field.selectionStart ?? field.value.length,
          end = field.selectionEnd ?? start;
        if (
          clean !== text ||
          !Day10Text.fits(
            field.value.slice(0, start) + clean + field.value.slice(end),
            config,
          )
        ) {
          event.preventDefault();
          insertLimited(clean);
        }
      });
      function edited(event) {
        if (event.isComposing) return;
        if (name === "top") $("preset").value = "Свой текст";
        updateText();
      }
      on(field, "input", edited);
      on(field, "compositionend", edited);
    }
    for (const key of ["text", "background"])
      on($(key), "input", () => {
        state[key] = $(key).value;
        $(key + "-hex").value = state[key].toUpperCase();
        state.colorErrors[key] = false;
        $(key + "-hex").setAttribute("aria-invalid", "false");
        downloadBlob = null;
        message();
        paint();
      });
    // HEX редактируется в обе стороны; незавершённый код не экспортирует старый цвет молча.
    for (const key of ["text", "background"])
      on($(key + "-hex"), "input", () => {
        const field = $(key + "-hex"),
          match = field.value.trim().match(/^#?([0-9a-f]{6})$/i);
        state.colorErrors[key] = !match;
        field.setAttribute("aria-invalid", String(!match));
        field.setAttribute("aria-describedby", "d10-message");
        if (match) {
          state[key] = "#" + match[1].toLowerCase();
          $(key).value = state[key];
          field.value = state[key].toUpperCase();
        }
        downloadBlob = null;
        message();
        paint();
      });
    function zoom(delta) {
      if (state.source !== "photo") return;
      state.zoom = Math.min(config.maxZoom, Math.max(1, state.zoom + delta));
      downloadBlob = null;
      message();
      paint();
    }
    on($("minus"), "click", () => zoom(-0.1));
    on($("plus"), "click", () => zoom(0.1));
    on($("download"), "click", primary);
    // Сдвиг своего фото одним касанием, мышью или клавишами проходит через тот же paint().
    const pad=document.createElement('div');
    pad.className='d10-nudge';
    const shift=(dx,dy)=>{
      if(state.source!=='photo'||state.busy||state.paused)return;
      state.x+=dx;state.y+=dy;downloadBlob=null;paint();
    };
    for(const [label,dx,dy] of [['Влево',-24,0],['Вверх',0,-24],['Вниз',0,24],['Вправо',24,0]]){
      const b=document.createElement('button');
      b.className='ui-button secondary';b.type='button';
      b.setAttribute('aria-label','Сдвинуть фото. '+label);
      b.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2" transform="rotate('+Math.atan2(dy,dx)*180/Math.PI+' 12 12)"/></svg>';
      on(b,'click',()=>shift(dx,dy));pad.append(b);
    }
    previewColumn.insertBefore(pad,$('download'));
    pad.hidden=true;
    // Координаты фото хранятся в пикселях экспортного файла.
    const contacts=new Map();
    function gesture() {
      const [a,b]=contacts.values();
      if(!a)return null;
      const rect=canvas.getBoundingClientRect(), k=config.size/rect.width;
      return {x:((a.x+(b||a).x)/2-rect.left-rect.width/2)*k,
        y:((a.y+(b||a).y)/2-rect.top-rect.height/2)*k,
        distance:b?Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)):0,
        zoom:state.zoom,startX:state.x,startY:state.y};
    }
    on(canvas, "pointerdown", (e) => {
      if (state.source !== "photo" || state.busy || state.paused || e.button!==0 || contacts.size>=2) return;
      canvas.setPointerCapture(e.pointerId);
      contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      drag=gesture();
    });
    on(canvas, "pointermove", (e) => {
      if(!drag || !contacts.has(e.pointerId) || state.paused || state.busy)return;
      contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      const g=gesture();
      if(drag.distance)state.zoom=Math.max(1,Math.min(config.maxZoom,drag.zoom*g.distance/drag.distance));
      const ratio=state.zoom/drag.zoom;
      state.x=g.x+(drag.startX-drag.x)*ratio;
      state.y=g.y+(drag.startY-drag.y)*ratio;
      downloadBlob = null;
      paint();
    });
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"])
      on(canvas, event, e => {
        if(contacts.delete(e.pointerId))drag=gesture();
      });
    on(canvas, "keydown", (e) => {
      const d = {
        ArrowLeft: [-12, 0],
        ArrowRight: [12, 0],
        ArrowUp: [0, -12],
        ArrowDown: [0, 12],
      }[e.key];
      if (!d || state.source !== "photo" || state.busy || state.paused) return;
      e.preventDefault();
      shift(...d);
    });
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    const noticeObserver = new MutationObserver(layout);
    noticeObserver.observe(storageNotice, {
      attributes: true,
      childList: true,
      subtree: true,
    });
    on(window, "resize", layout);
    const settled = Promise.allSettled([
      prepareFont(),
      setImage(config.image, "newyear"),
    ]).then(() => {
      if (disposed) return;
      state.initializing = false;
      paint();
      message(state.operationError, state.operationKind);
      layout();
    });
    layout();
    return {
      pause() {
        state.paused = true;
          contacts.clear();
        drag = null;
      },
      resume() {
        state.paused = false;
        paint();
        layout();
      },
      destroy() {
        disposed = true;
        request++;
        observer.disconnect();
        noticeObserver.disconnect();
        abort.abort();
        if (ownedUrl) URL.revokeObjectURL(ownedUrl);
        for (const url of pendingUrls) URL.revokeObjectURL(url);
        pendingUrls.clear();
        if (storageNext?.parentNode === storageParent)
          storageParent.insertBefore(storageNotice, storageNext);
        else storageParent.append(storageNotice);
        panel.classList.remove("ui-kit-profile");
        panel.removeAttribute("data-activity");
        panel.removeAttribute("data-ui-profile");
        panel.setAttribute("aria-labelledby", "day-title");
        root.remove();
      },
      snapshot() {
        return {
          source: state.source,
          zoom: state.zoom,
          x: state.x,
          y: state.y,
          top: state.top,
          bottom: state.bottom,
          ready: state.ready && !state.loadingSource,
          loading: state.loadingSource,
          paused: state.paused,
          error: state.error,
          fontReady,
          initializing: state.initializing,
          fontStatus: state.fontStatus,
          busy: state.busy,
          previewError: state.previewError,
          hasGoodPreview: state.hasGoodPreview,
          assetError: state.assetError,
          photoError: state.photoError,
          heldPNG: Boolean(downloadBlob),
          action: $("download").dataset.action,
          previewSize: canvas.getBoundingClientRect().width,
        };
      },
      demo: async () => {
        const data = await loadLocalImage("demo");
        const bytes = Uint8Array.from(atob(data.split(",")[1]), (c) =>
          c.charCodeAt(0),
        );
        return uploadFile(
          new File([bytes], "demo-portrait.webp", { type: "image/webp" }),
        );
      },
      uploadFile,
      settled,
      primary,
      prepareFont,
    };
  }
  // Жизненный цикл общего реестра; день не имеет самостоятельного HTML.
  AdventActivities.register("day-10", {
    open(context) {
      if (context.resume && view) {
        view.resume();
        return;
      }
      lastContext = context;
      view = create(context);
      document.getElementById('day-window').scrollTop=0;
    },
    pause() {
      view?.pause();
    },
    close() {
      view?.destroy();
      view = null;
      lastContext = null;
    },
    restart() {
      if (lastContext) {
        view?.destroy();
        view = create(lastContext);
      }
    },
  });
  window.Day10Review = {
    warm() { loadLocalImage("newyear").catch(()=>{}); services.loadFont(config).catch(()=>{}); },
    snapshot: () => view?.snapshot() || { open: false },
    demo: () => view?.demo(),
    uploadFile: (file) => view?.uploadFile(file),
    settled: () => view?.settled || Promise.resolve(),
    primary: () => view?.primary(),
    reloadFont: () => view?.prepareFont(),
  };
})();

;
/* js/ui-optics.js */
"use strict";
// Оптические границы реального набора: гарнитура и её размер остаются прежними.
window.AdventUIOptics = (() => {
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  function ink(el) {
    const node = el.firstChild;
    if (!node || node.nodeType !== Node.TEXT_NODE)
      return el.getBoundingClientRect();
    ctx.font = getComputedStyle(el).font;
    const lines = new Map(),
      range = document.createRange();
    for (let i = 0; i < node.length; i++) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const r = range.getBoundingClientRect();
      const key = r.top.toFixed(2);
      if (!lines.has(key))
        lines.set(key, { top: r.top, left: r.left, text: "" });
      lines.get(key).text += node.textContent[i];
    }
    const boxes = [...lines.values()]
      .filter((l) => l.text.trim())
      .map((l) => {
        const m = ctx.measureText(l.text),
          baseline = l.top + m.fontBoundingBoxAscent;
        return {
          left: l.left - m.actualBoundingBoxLeft,
          right: l.left + m.actualBoundingBoxRight,
          top: baseline - m.actualBoundingBoxAscent,
          bottom: baseline + m.actualBoundingBoxDescent,
        };
      });
    return {
      left: Math.min(...boxes.map((b) => b.left)),
      right: Math.max(...boxes.map((b) => b.right)),
      top: Math.min(...boxes.map((b) => b.top)),
      bottom: Math.max(...boxes.map((b) => b.bottom)),
    };
  }
  function labels(scope) {
    for (const b of scope.querySelectorAll(".ui-button")) {
      const label = b.querySelector(".ui-button-label");
      if (!label || label.getBoundingClientRect().width < 2) continue;
      label.style.translate = "none";
      const r = b.getBoundingClientRect(),
        i = ink(label);
      const raster = Number(b.dataset.inkCorrection || 0);
      label.style.translate =
        (r.left + r.right - i.left - i.right) / 2 +
        "px " +
        ((r.top + r.bottom - i.top - i.bottom) / 2 + raster) +
        "px";
    }
    for (const b of scope.querySelectorAll(".ui-choice")) {
      const group = b.querySelector(".d8-choice-content");
      group.style.translate = "none";
      const r = b.getBoundingClientRect(),
        t = ink(b.querySelector(".d8-choice-label")),
        mark = b.querySelector(".choice-mark").getBoundingClientRect();
      const top = Math.min(t.top, mark.top),
        bottom = Math.max(t.bottom, mark.bottom);
      group.style.translate =
        "0 " + (r.top + r.bottom - top - bottom) / 2 + "px";
    }
  }
  function stage(scope) {
    const view = scope.dataset.view,
      root = scope.getBoundingClientRect();
    if (view === "cover") {
      const panel = scope.querySelector(".d8-cover");
      for (const e of panel.children) e.style.translate = "none";
      const r = panel.getBoundingClientRect(),
        first = ink(panel.querySelector("h1")),
        last = panel.querySelector("button").getBoundingClientRect();
      const shift =
        (r.top + r.bottom - first.top - last.bottom) / 2 +
        (scope.dataset.uiProfile === "mobile" ? 0.5 : 0);
      for (const e of panel.children) e.style.translate = "0 " + shift + "px";
    }
    if (view === "question") {
      const panel = scope.querySelector(".d8-question");
      panel.style.translate = "none";
      const parts = [...panel.querySelectorAll("h1,h2,p")]
        .filter(
          (e) =>
            e.getClientRects().length && e.getBoundingClientRect().width > 2,
        )
        .map(ink);
      const buttons = [
        ...panel.querySelectorAll(".ui-choice,.d8-nav .ui-button"),
      ]
        .filter((e) => e.getClientRects().length)
        .map((e) => e.getBoundingClientRect());
      const first = Math.min(...parts.map((r) => r.top)),
        last = Math.max(...buttons.map((r) => r.bottom));
      panel.style.translate =
        "0 " + (root.top + root.bottom - first - last) / 2 + "px";
    }
  }
  return {
    ink,
    align(scope) {
      labels(scope);
      stage(scope);
    },
  };
})();

;
/* js/data/day-08-scenes.js */
"use strict";
// Обложка сохранена. Каждый результат — цельная иллюстрация с блюдом на столе.
window.Day08Scenes = {
  width: 1672,
  height: 941,
  cover: "assets/images/day-08/scenes/cover-scene.webp",
  result: "assets/images/day-08/scenes/result-scene.webp",
  results: {
    O: "assets/images/day-08/integrated-results/O.webp",
    S: "assets/images/day-08/integrated-results/S.webp",
    M: "assets/images/day-08/integrated-results/M.webp",
    K: "assets/images/day-08/integrated-results/K.webp",
    A: "assets/images/day-08/integrated-results/A.webp",
  },
  saladWidth: 0.4,
  anchor: { x: 0.25, y: 0.84 },
  bounds: {
    O: [94, 44, 1353, 1040],
    S: [41, 122, 1404, 1005],
    M: [64, 127, 1382, 1000],
    K: [148, 96, 1298, 1016],
    A: [66, 130, 1379, 973],
  },
  imageSize: [1448, 1086],
};

;
/* js/data/day-08.js */
"use strict";
// Принятый банк и уточнённый счётчик дня8.
window.Day08Data = {
  status: "accepted-content-key-design-v84",
  day: 8,
  id: "salad",
  contentVersion: "day08-content-v84",
  typeOrderForReview: ["O", "S", "M", "K", "A"],
  copy: {
    title: "Какой вы новогодний салат?",
    coverParagraphs: [
      "К Новому году у каждого свой подход: кто-то уже нарезал салат, кто-то собирает компанию, а кто-то в третий раз поправляет гирлянду.",
      "Ответьте на семь вопросов о праздничных привычках — узнаем, какой вы салат.",
    ],
    start: "Узнать свой салат",
    questionProgress: "{n} / 7",
    choiceHint: "Выберите то, что вам ближе.",
    selectedAccessible: "Выбрано",
    back: "Назад",
    next: "Дальше",
    finish: "Узнать результат",
    closeAccessible: "Закрыть",
    replay: "Пройти ещё раз",
    resumeTitle: "Продолжим тест?",
    resumeBody:
      "Ваши ответы сохранились, так что можно продолжить с того же вопроса.",
    resume: "Продолжить",
    restart: "Начать заново",
    restartTitle: "Начать заново?",
    restartBody: "Ответы этого прохождения сбросятся.",
    cancelRestart: "Продолжить тест",
    artLoading: "Сервируем ваш результат…",
    artError: "Картинка задержалась на кухне, а ваш результат уже здесь.",
    retryArt: "Загрузить картинку ещё раз",
    testError: "Не получилось открыть тест. Попробуйте ещё раз.",
    retryTest: "Попробовать снова",
    storageError:
      "Не получилось сохранить ответы, но в этой вкладке можно продолжать тест.",
    updatedContent: "Тест обновился, поэтому нужно начать новое прохождение.",
    orientation: "Поверните устройство горизонтально",
    questionProgressAccessible: "Вопрос {n} из 7",
  },
  results: [
    {
      code: "O",
      stateId: "D08-RESULT-O",
      title: "Домашний оливье с хрустящим огурчиком",
      traits: ["Забота", "Надёжность", "Традиции"],
      signal:
        "Выбирает знакомое и проверенное, чтобы всем было хорошо; замечает потребности близких.",
      paragraphs: [
        "С вами спокойно: вы умеете поддержать, держите слово и помните о тех, кто вам дорог.",
        "Вы бережёте любимые привычки и отношения, а заботу чаще показываете делом — без торжественной речи по этому поводу.",
      ],
      artId: "D08-ART-O",
      alt: "Оливье в керамическом салатнике, рядом деревянная ложка и тарелки для гостей",
      shortTitle: "Домашний оливье с хрустящим огурчиком",
    },
    {
      code: "S",
      stateId: "D08-RESULT-S",
      title: "Селёдка под бархатной свекольной шубой",
      traits: ["Самостоятельность", "Уверенность", "Характер"],
      signal:
        "Знает свои предпочтения, спокойно выбирает по-своему и умеет обозначить границы.",
      paragraphs: [
        "У вас есть собственное мнение и привычка с ним считаться. Вам важно оставаться собой, даже когда у окружающих другие ожидания.",
        "Обсудить ваше решение можно, но принять его вместо вас вряд ли получится.",
      ],
      artId: "D08-ART-S",
      alt: "Селёдка под шубой на блюде, со свекольным верхом и различимыми слоями на срезе",
      shortTitle: "Селёдка под бархатной свекольной шубой",
    },
    {
      code: "M",
      stateId: "D08-RESULT-M",
      title: "Нежная мимоза с золотистой крошкой",
      traits: ["Вкус", "Внимание к деталям", "Любовь к уюту"],
      signal:
        "Думает о свете, цветах и подаче; получает удовольствие от красивых и продуманных мелочей.",
      paragraphs: [
        "Вы замечаете нюансы и чувствуете, когда всё складывается в красивое целое. Вам нравится делать жизнь приятнее, даже если для этого нет особого повода.",
        "Иногда ваше «почти готово» длится дольше, чем рассчитывали остальные, потому что вам-то разница видна.",
      ],
      artId: "D08-ART-M",
      alt: "Мимоза с золотистой крошкой желтка на светлой тарелке, рядом аккуратно сложенная салфетка",
      shortTitle: "Нежная мимоза с золотистой крошкой",
    },
    {
      code: "K",
      stateId: "D08-RESULT-K",
      title: "Крабовый с кукурузой и свежим огурцом",
      traits: ["Общительность", "Лёгкость", "Совместные затеи"],
      signal:
        "В первую очередь ищет компанию: знакомит людей, предлагает общие занятия и повод встретиться.",
      paragraphs: [
        "Вам легко находить общий язык с людьми, а рядом с вами обычно можно выдохнуть и расслабиться. Вы умеете подхватить чужую затею и добавить к ней что-нибудь своё.",
        "Вы любите делиться тем, что радует, и хорошее настроение у вас довольно быстро становится общим.",
      ],
      artId: "D08-ART-K",
      alt: "Крабовый салат с кукурузой, свежим огурцом и крабовыми палочками, рядом две игровые фишки",
      shortTitle: "Крабовый с кукурузой и свежим огурцом",
    },
    {
      code: "A",
      stateId: "D08-RESULT-A",
      title: "Салат с жареной грушей, горгонзолой и лавандовым мёдом",
      fullComposition: "Салат с жареной грушей, горгонзолой и лавандовым мёдом",
      traits: ["Любопытство", "Воображение", "Любовь к экспериментам"],
      signal:
        "Пробует непривычное ради интереса и придумывает неожиданные способы провести праздник.",
      paragraphs: [
        "Вам интересно, что получится, если немного отступить от привычного. Вы легко увлекаетесь новыми идеями и готовы разбираться по ходу дела.",
        "Окружающим иногда нужно чуть больше времени, чтобы за вами поспеть. Зато фраза «а так тоже можно было?» рядом с вами звучит довольно часто.",
      ],
      artId: "D08-ART-A",
      alt: "Салат с дольками жареной груши, кусочками горгонзолы и медовой заправкой на керамической тарелке",
      shortTitle: "Салат с грушей, горгонзолой и мёдом",
    },
  ],
  questions: [
    {
      id: "D08-Q01",
      number: 1,
      question:
        "До Нового года осталось три часа, а вы ещё не решили, где его встречать. Что будете делать?",
      answers: [
        {
          id: "D08-Q01-K",
          type: "K",
          text: "Напишу друзьям, и через десять минут буду выбирать между тремя приглашениями.",
        },
        {
          id: "D08-Q01-M",
          type: "M",
          text: "Зажгу гирлянду и включу музыку, чтобы настроение появилось раньше плана.",
        },
        {
          id: "D08-Q01-O",
          type: "O",
          text: "Позову всех к себе: картошка уже варится, а ещё один стул мы как-нибудь найдём.",
        },
        {
          id: "D08-Q01-A",
          type: "A",
          text: "Предложу новогодний завтрак в полночь, потому что ужин у нас бывает каждый год.",
        },
        {
          id: "D08-Q01-S",
          type: "S",
          text: "Сначала выберу наряд, а потом решу, какой из планов ему больше подходит.",
        },
      ],
    },
    {
      id: "D08-Q02",
      number: 2,
      question:
        "В этом году ёлку доверили вам, и коробка с игрушками уже открыта. С чего начнёте?",
      answers: [
        {
          id: "D08-Q02-O",
          type: "O",
          text: "Повешу любимые старые игрушки, включая белку, у которой давно облез хвост.",
        },
        {
          id: "D08-Q02-A",
          type: "A",
          text: "Посажу на верхушку динозавра, потому что звезде тоже иногда нужен выходной.",
        },
        {
          id: "D08-Q02-M",
          type: "M",
          text: "Подберу игрушки по цветам и постараюсь не поправлять каждую ветку по три раза.",
        },
        {
          id: "D08-Q02-S",
          type: "S",
          text: "Завяжу огромный бант на пол-ёлки, потому что мне нравится именно так.",
        },
        {
          id: "D08-Q02-K",
          type: "K",
          text: "Позову всех украшать вместе, а потом будем вспоминать, кто повесил этого гуся.",
        },
      ],
    },
    {
      id: "D08-Q03",
      number: 3,
      question:
        "За столом стало тихо: погоду уже обсудили, а до курантов ещё далеко. Как оживим вечер?",
      answers: [
        {
          id: "D08-Q03-M",
          type: "M",
          text: "Выключу верхний свет и оставлю гирлянду, чтобы мы не сидели как на собрании жильцов.",
        },
        {
          id: "D08-Q03-S",
          type: "S",
          text: "Расскажу ту самую историю, которую обычно начинаю с просьбы меня не осуждать.",
        },
        {
          id: "D08-Q03-A",
          type: "A",
          text: "Предложу дать уходящему году название, как будто это фильм с очень маленьким бюджетом.",
        },
        {
          id: "D08-Q03-O",
          type: "O",
          text: "Предложу всем ещё чаю и чего-нибудь вкусного, потому что на кухне разговор сам находится.",
        },
        {
          id: "D08-Q03-K",
          type: "K",
          text: "Достану игру, в которую легко включится даже тот, кто обычно просто смотрит.",
        },
      ],
    },
    {
      id: "D08-Q04",
      number: 4,
      question:
        "Под ёлкой лежит подарок для вас. Что хотелось бы найти внутри?",
      answers: [
        {
          id: "D08-Q04-A",
          type: "A",
          text: "Хочу что-то неожиданное, чтобы спросить «спасибо, а это вообще что?».",
        },
        {
          id: "D08-Q04-O",
          type: "O",
          text: "Обрадуюсь любимому чаю с печеньем и сразу начну выбирать фильм на вечер.",
        },
        {
          id: "D08-Q04-K",
          type: "K",
          text: "Пусть это будет настолка или билеты, чтобы у нас появился повод снова собраться.",
        },
        {
          id: "D08-Q04-M",
          type: "M",
          text: "Обрадуюсь чему-нибудь красивому и продуманному, у чего даже упаковку захочется оставить.",
        },
        {
          id: "D08-Q04-S",
          type: "S",
          text: "Хочу ту самую вещь с характером, которую давно присматриваю, даже если другие её не понимают.",
        },
      ],
    },
    {
      id: "D08-Q05",
      number: 5,
      question:
        "Вы уже готовите праздничный ужин и вдруг замечаете, что важного ингредиента нет. Что будете делать?",
      answers: [
        {
          id: "D08-Q05-S",
          type: "S",
          text: "Уберу это блюдо из меню, потому что не собираюсь весь вечер спасать один салат.",
        },
        {
          id: "D08-Q05-K",
          type: "K",
          text: "Попрошу кого-нибудь докупить по дороге и заодно выясню, где все потерялись.",
        },
        {
          id: "D08-Q05-O",
          type: "O",
          text: "Вспомню другой проверенный рецепт, чтобы никто не остался без праздничного ужина.",
        },
        {
          id: "D08-Q05-A",
          type: "A",
          text: "Заменю другим ингредиентом, почему бы не состряпать что-то новенькое.",
        },
        {
          id: "D08-Q05-M",
          type: "M",
          text: "Соберу красивую закуску из того, что есть, раз уж парадные тарелки уже достали.",
        },
      ],
    },
    {
      id: "D08-Q06",
      number: 6,
      question:
        "Когда компания собирается сделать общее фото, чем вы обычно занимаетесь?",
      answers: [
        {
          id: "D08-Q06-O",
          type: "O",
          text: "Зову в кадр тех, кто весь вечер хлопотал на кухне, чтобы про них опять не забыли.",
        },
        {
          id: "D08-Q06-M",
          type: "M",
          text: "Проверяю свет и убираю пакет с заднего плана, потому что его на праздник не звали.",
        },
        {
          id: "D08-Q06-S",
          type: "S",
          text: "Поворачиваюсь к камере своей хорошей стороной и надеюсь, что остальные успеют подойти.",
        },
        {
          id: "D08-Q06-K",
          type: "K",
          text: "Собираю всех в одно селфи и пытаюсь поймать момент, когда никто не моргает.",
        },
        {
          id: "D08-Q06-A",
          type: "A",
          text: "Предлагаю ещё один кадр, будто мы рок-группа, у которой только что вышел первый альбом.",
        },
      ],
    },
    {
      id: "D08-Q07",
      number: 7,
      question:
        "Представьте, что утром 1 января никуда не нужно спешить. Как проведёте начало года?",
      answers: [
        {
          id: "D08-Q07-A",
          type: "A",
          text: "Устрою зимний пикник с термосом и вчерашним тортом, пока остальные ещё спят.",
        },
        {
          id: "D08-Q07-K",
          type: "K",
          text: "Позову друзей на прогулку, даже если с некоторыми мы разошлись всего пару часов назад.",
        },
        {
          id: "D08-Q07-M",
          type: "M",
          text: "Налью кофе в красивую чашку и посижу у ёлки, пока дома тихо и горит гирлянда.",
        },
        {
          id: "D08-Q07-S",
          type: "S",
          text: "Буду делать только то, что хочется мне, потому что у слова «надо» сегодня выходной.",
        },
        {
          id: "D08-Q07-O",
          type: "O",
          text: "Буду доедать салаты под любимый фильм, в котором все реплики уже знаю наизусть.",
        },
      ],
    },
  ],
  rules: {
    questionOrder: "fixed",
    answerOrder: "shuffle-on-new-attempt-and-persist",
    answerValue: 1,
    tieBreak: "last-answer-among-tied-leaders-in-question-order",
    timer: false,
    correctAnswers: false,
    downloads: false,
    standaloneResultCaptions: false,
    showSaladTypesInChoices: false,
    showPossibleResultsOnCover: false,
  },
  reviewState: {
    saladNames: "approved-v78-current-chat",
    questionWording: "approved-v79-plus-four-verbatim-user-corrections",
    resultBodies: "accepted-v82-user-confirmation-v83",
    serviceCopy: "draft-v81",
    standaloneCaption: false,
    coverCopy: "draft-v81",
  },
};

;
/* js/activities/day-08-rules.js */
"use strict";
// Привязки ответа не зависят от порядка карточек; ничья решается от вопроса 7 к 1.
window.Day08Rules = {
  create(bank) {
    const copyKeys = [
      "title",
      "start",
      "questionProgress",
      "questionProgressAccessible",
      "back",
      "next",
      "finish",
      "choiceHint",
      "replay",
      "resumeTitle",
      "resumeBody",
      "resume",
      "restart",
      "restartTitle",
      "restartBody",
      "cancelRestart",
      "artLoading",
      "artError",
      "retryArt",
      "testError",
      "retryTest",
      "storageError",
      "updatedContent",
    ];
    if (
      !bank?.copy ||
      copyKeys.some((k) => typeof bank.copy[k] !== "string") ||
      !Array.isArray(bank.copy.coverParagraphs) ||
      bank.copy.coverParagraphs.length !== 2 ||
      bank.copy.coverParagraphs.some((p) => typeof p !== "string")
    )
      throw new Error("Некорректные тексты");
    if (
      !bank ||
      !Array.isArray(bank.questions) ||
      bank.questions.length !== 7 ||
      !Array.isArray(bank.results) ||
      bank.results.length !== 5 ||
      typeof bank.contentVersion !== "string"
    )
      throw new Error("Некорректный банк дня 8");
    const types = new Set(bank.results.map((r) => r.code));
    if (
      types.size !== 5 ||
      bank.results.some(
        (r) =>
          typeof r.title !== "string" ||
          !Array.isArray(r.paragraphs) ||
          r.paragraphs.length !== 2,
      )
    )
      throw new Error("Некорректные результаты");
    const questions = bank.questions,
      ids = questions.map((q) => q.id),
      answerTypes = new Map();
    if (new Set(ids).size !== 7) throw new Error("Повтор вопроса");
    for (const q of questions) {
      if (
        typeof q.question !== "string" ||
        !Array.isArray(q.answers) ||
        q.answers.length !== 5 ||
        new Set(q.answers.map((a) => a.id)).size !== 5 ||
        new Set(q.answers.map((a) => a.type)).size !== 5 ||
        q.answers.some(
          (a) =>
            !types.has(a.type) ||
            typeof a.text !== "string" ||
            answerTypes.has(a.id),
        )
      )
        throw new Error("Некорректные ответы");
      q.answers.forEach((a) => answerTypes.set(a.id, a.type));
    }
    const object = (x) => x && typeof x === "object" && !Array.isArray(x);
    const validAnswers = (answers, complete = false) =>
      object(answers) &&
      Object.keys(answers).every(
        (id) =>
          ids.includes(id) &&
          questions
            .find((q) => q.id === id)
            .answers.some((a) => a.id === answers[id]),
      ) &&
      (!complete || ids.every((id) => Object.hasOwn(answers, id)));
    const validOrder = (order) =>
      Array.isArray(order) &&
      order.length === 7 &&
      order.every(
        (list, i) =>
          Array.isArray(list) &&
          list.length === 5 &&
          new Set(list).size === 5 &&
          list.every((id) => questions[i].answers.some((a) => a.id === id)),
      );
    function winner(answers) {
      if (!validAnswers(answers, true))
        throw new Error("Не все ответы выбраны");
      const count = Object.fromEntries([...types].map((t) => [t, 0]));
      const chosen = ids.map((id) => answerTypes.get(answers[id]));
      chosen.forEach((t) => count[t]++);
      const max = Math.max(...Object.values(count));
      return chosen.reverse().find((t) => count[t] === max);
    }
    function attempt(random = Math.random) {
      const order = questions.map((q) => {
        const list = q.answers.map((a) => a.id);
        for (let i = list.length - 1; i > 0; i--) {
          const j = Math.min(i, Math.floor(random() * (i + 1)));
          [list[i], list[j]] = [list[j], list[i]];
        }
        return list;
      });
      return { answers: {}, order, index: 0 };
    }
    function validAttempt(value) {
      return (
        object(value) &&
        validAnswers(value.answers) &&
        validOrder(value.order) &&
        Number.isInteger(value.index) &&
        value.index >= 0 &&
        value.index < 7 &&
        ids
          .slice(0, value.index)
          .every((id) => Object.hasOwn(value.answers, id))
      );
    }
    function validResult(value) {
      return (
        object(value) &&
        types.has(value.code) &&
        validAnswers(value.answers, true) &&
        validOrder(value.order) &&
        winner(value.answers) === value.code
      );
    }
    return {
      winner,
      attempt,
      validAnswers,
      validOrder,
      validAttempt,
      validResult,
      questions,
      types: [...types],
    };
  },
};

;
/* js/day-08-services.js */
"use strict";
// Ответы и последний итог — одна атомарная запись, отдельная от состояния комнаты.
window.AdventDay08Store = (() => {
  const key = "winter-advent.day08";
  let rules = null,
    version = "",
    value = null,
    available = true,
    readOnly = false,
    blocked = false,
    kind = "",
    acknowledged = false;
  const fresh = () => ({
    schema: 1,
    contentVersion: version,
    view: "cover",
    attempt: null,
    lastResult: null,
  });
  function validate(raw) {
    if (
      !raw ||
      raw.schema !== 1 ||
      raw.contentVersion !== version ||
      !["cover", "question", "result"].includes(raw.view)
    )
      return null;
    if (raw.attempt !== null && !rules.validAttempt(raw.attempt)) return null;
    if (raw.lastResult !== null && !rules.validResult(raw.lastResult))
      return null;
    if (
      (raw.view === "question" && !raw.attempt) ||
      (raw.view === "result" && !raw.lastResult) ||
      (raw.view === "cover" && raw.attempt)
    )
      return null;
    return structuredClone(raw);
  }
  function storageFailure() {
    available = false;
    if (kind !== "storage") acknowledged = false;
    kind = "storage";
  }
  function backup(text) {
    try {
      AdventStorage.setItem(key + ".invalid-backup", text);
      return true;
    } catch {
      available = false;
      readOnly = true;
      return false;
    }
  }
  function load() {
    if (value) return;
    if (!rules) throw new Error("Не настроено хранилище дня 8");
    let text = null;
    try {
      text = AdventStorage.getItem(key);
    } catch {
      storageFailure();
    }
    if (text !== null) {
      let raw;
      try {
        raw = JSON.parse(text);
      } catch {}
      if (raw && raw.schema === 1 && raw.contentVersion !== version) {
        blocked = true;
        kind = "updated";
        backup(text);
      } else if (raw && raw.schema > 1) {
        blocked = true;
        readOnly = true;
        kind = "updated";
        backup(text);
      } else {
        value = validate(raw);
        if (!value) {
          blocked = true;
          kind = "data";
          backup(text);
        }
      }
    }
    value ||= fresh();
  }
  function save(next) {
    load();
    const valid = validate(next);
    if (!valid) throw new Error("Некорректное состояние дня 8");
    value = valid;
    if (available && !readOnly && !blocked) {
      try {
        AdventStorage.setItem(key, JSON.stringify(value));
      } catch {
        storageFailure();
      }
    }
    return structuredClone(value);
  }
  return {
    key,
    configure(next, contentVersion) {
      rules = next;
      version = contentVersion;
      if (value && !validate(value)) {
        backup(JSON.stringify(value));
        value = fresh();
        blocked = true;
        kind = "updated";
        acknowledged = false;
      }
    },
    fresh,
    validate,
    useMemory: storageFailure,
    get() {
      load();
      return structuredClone(value);
    },
    save,
    status() {
      if (rules) load();
      return {
        available,
        readOnly,
        blocked,
        kind,
        notice: !acknowledged,
        acknowledged,
      };
    },
    acknowledge() {
      acknowledged = true;
    },
    recover() {
      load();
      blocked = false;
      value = fresh();
      kind = readOnly || !available ? "storage" : "";
      acknowledged = false;
      save(value);
      return structuredClone(value);
    },
  };
})();
// Локальные иллюстрации: реальное load/decode, отмена, повтор и ограниченный кеш пяти сцен.
window.AdventDay08Images = (() => {
  const cache = new Map();
  let retry = 0;
  function load(file, { signal, force = false } = {}) {
    if (!file) return Promise.reject(new Error("Нет пути иллюстрации"));
    if (cache.has(file) && !force) return Promise.resolve(cache.get(file));
    if (force) cache.delete(file);
    return new Promise((resolve, reject) => {
      const image = new Image();
      let done = false;
      const finish = (error) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        image.onload = image.onerror = null;
        if (error) {
          image.src = "";
          reject(error);
        } else {
          cache.set(file, image);
          while (cache.size > 5) cache.delete(cache.keys().next().value);
          resolve(image);
        }
      };
      const abort = () => finish(new DOMException("Закрыто", "AbortError"));
      const timer = setTimeout(
        () => finish(new Error("Истекло ожидание иллюстрации")),
        12000,
      );
      image.onload = async () => {
        try {
          if (image.decode) await image.decode();
          if (!image.naturalWidth) throw new Error("Пустое изображение");
          finish();
        } catch (error) {
          finish(error);
        }
      };
      image.onerror = () =>
        finish(new Error("Не получилось загрузить иллюстрацию"));
      if (signal?.aborted) {
        abort();
        return;
      }
      signal?.addEventListener("abort", abort, { once: true });
      image.src =
        file +
        (force ? (file.includes("?") ? "&" : "?") + "retry=" + ++retry : "");
    });
  }
  return {
    load,
    ready: (file) => cache.has(file),
    get: (file) => cache.get(file),
    clear: () => cache.clear(),
  };
})();

;
/* js/activities/day-08-layout.js */
"use strict";
// Принятая геометрия v102: только размещение и оптические измерения.
window.Day08Layout = {
  create(root) {
    const $ = (s) => root.querySelector(s);
    let view = "cover",
      frame = 0,
      disposed = false;
    // Одна верхняя полоса, вопрос над ответами и общий нижний ряд действий.
    function fit() {
      if (disposed) return;
      // Не загружаем иллюстрацию результата и поля за пределами текущего окна заранее.
      if (view === "cover" || view === "result") {
        const scene = $(".d8-" + view);
        for (const n of scene.querySelectorAll("[data-scene]")) {
          const file = n.dataset.scene;
          if (file.endsWith("result-scene.webp")) continue; // Заменяется личным результатом.
          if (innerHeight > innerWidth && file.includes("extension")) continue;
          const attr = n.localName === "image" ? "href" : "src";
          const url = RoomMedia.sceneFile(file);
          if (n.getAttribute(attr) !== url) n.setAttribute(attr, url);
        }
      }
      const priorFocus = root.contains(document.activeElement)
        ? document.activeElement
        : null;
      root.dataset.uiProfile =
        innerWidth <= 1200 || innerHeight <= 680 ? "mobile" : "desktop";
      const mobile = root.dataset.uiProfile === "mobile";
      for (const section of root.querySelectorAll(".d8-story")) {
        const inner = section.querySelector(".d8-story-inner"),
          title = section.querySelector("h1"),
          footer = section.querySelector(".d8-story-footer");
        let storyHeader = section.querySelector(".d8-story-header");
        if (!storyHeader) {
          storyHeader = document.createElement("header");
          storyHeader.className = "d8-story-header";
          section.append(storyHeader);
        }
        if (mobile) {
          if (storyHeader.firstElementChild !== title)
            storyHeader.prepend(title);
          if (footer.parentElement !== section) section.append(footer);
        } else {
          if (title.parentElement !== inner) inner.prepend(title);
          if (footer.parentElement !== inner) inner.append(footer);
        }
      }
      const header = $(".d8-question-header"),
        body = $(".d8-question-body");
      const progress = $(".d8-progress"),
        close = $(".d8-close-plate");
      if (progress.parentElement !== header) header.append(progress);
      let activeHeader =
        view === "question"
          ? header
          : $(view === "cover" ? ".d8-cover" : ".d8-result");
      if (mobile && view !== "question")
        activeHeader = activeHeader.querySelector(".d8-story-header");
      if (close.parentElement !== activeHeader) activeHeader.append(close);
      let task = $(".d8-task");
      if (!task) {
        task = document.createElement("div");
        task.className = "d8-task";
        body.prepend(task);
      }
      let content = $(".d8-task-content");
      if (!content) {
        content = document.createElement("div");
        content.className = "d8-task-content";
        const art = document.createElement("img");
        art.className = "d8-abstract";
        art.dataset.scene = "assets/images/day-08/design-options/abstract-salad-transparent.webp";
        art.alt = "";
        art.setAttribute("aria-hidden", "true");
        const glass = document.createElement("div");
        glass.className = "d8-glass";
        glass.append(content);
        task.append(art, glass);
      }

      if (view === "question") {
        const art = task.querySelector("img[data-scene]");
        const url = RoomMedia.sceneFile(art.dataset.scene);
        if (art.getAttribute("src") !== url) art.src = url;
      }
      const promptTarget = mobile ? header : content;
      if ($(".d8-prompt").parentElement !== promptTarget)
        promptTarget.prepend($(".d8-prompt"));
      if ($(".d8-answers").parentElement !== content)
        content.append($(".d8-answers"));
      const stuck=innerWidth<560 || innerHeight>innerWidth;
      const navTarget = mobile&&!stuck ? header : body;
      if ($(".d8-nav").parentElement !== navTarget)
        navTarget.append($(".d8-nav"));
      if (mobile&&!stuck) {
        if (
          view === "question" &&
          (header.lastElementChild !== close ||
            close.previousElementSibling !== $(".d8-nav") ||
            $(".d8-nav").previousElementSibling !== progress)
        )
          header.append(progress, $(".d8-nav"), close);
      }
      if (
        priorFocus?.isConnected &&
        document.activeElement !== priorFocus &&
        !priorFocus.closest("[hidden],[inert]")
      )
        priorFocus.focus({ preventScroll: true });
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (disposed) return;
        if(innerWidth<560||innerHeight>innerWidth)return;
        // Общая высота пяти вариантов выводится из самого длинного реального набора.
        root.style.removeProperty("--choice-min-height");
        const heights = [
          ...root.querySelectorAll(".d8-answers .ui-choice"),
        ].map((e) => e.getBoundingClientRect().height);
        if (view === "question" && !mobile)
          root.style.setProperty(
            "--choice-min-height",
            Math.max(...heights) + "px",
          );
        if (view === "question") {
          for (const group of root.querySelectorAll(".d8-choice-content")) {
            const label = group.querySelector(".d8-choice-label"),
              mark = group.querySelector(".choice-mark");
            group.append(mark, label);
          }
          AdventUIOptics.align(root);
          if (mobile) $(".d8-question").style.translate = "none";
          $(".d8-question-copy").style.translate =
            mobile && $(".d8-question-copy").getBoundingClientRect().height > 24
              ? "0 -4px"
              : "none";
        } else alignStory();
        if (view === "question") {
          // Оптические поля группы внутри собственной подложки.
          content.style.translate = "none";
          const panel = $(".d8-glass").getBoundingClientRect(),
            first = mobile
              ? $(".d8-answers").getBoundingClientRect()
              : AdventUIOptics.ink($(".d8-question-copy"));
          const last = Math.max(
            ...[...$(".d8-answers").querySelectorAll(".ui-choice")].map(
              (e) => e.getBoundingClientRect().bottom,
            ),
          );
          content.style.translate =
            "0 " + (panel.top + panel.bottom - first.top - last) / 2 + "px";
        }
      });
    }
    // Для компактного текста измеряем печатный край строки по реальной базовой линии.
    const textCanvas = document.createElement("canvas"),
      textContext = textCanvas.getContext("2d", { willReadFrequently: true });
    function compactTextInk(element, lastLine) {
      const node = element.firstChild;
      if (!node || node.nodeType !== Node.TEXT_NODE)
        return AdventUIOptics.ink(element);
      const range = document.createRange(),
        lines = new Map();
      for (let i = 0; i < node.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect(),
          key = rect.top.toFixed(2);
        if (!lines.has(key)) lines.set(key, { left: rect.left, text: "" });
        lines.get(key).text += node.textContent[i];
      }
      const line = [...lines.values()]
        .filter((l) => l.text.trim())
        .at(lastLine ? -1 : 0);
      const probe = document.createElement("span");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText =
        "display:inline-block;width:0;height:0;padding:0;margin:0;vertical-align:baseline";
      if (lastLine) element.append(probe);
      else element.prepend(probe);
      const baseline = probe.getBoundingClientRect().top;
      probe.remove();
      textCanvas.width = Math.ceil(element.getBoundingClientRect().width) + 16;
      textCanvas.height = 72;
      textContext.font = getComputedStyle(element).font;
      textContext.fillStyle = "#000";
      textContext.textBaseline = "alphabetic";
      const localBaseline = 48 + (baseline % 1);
      textContext.fillText(line.text, 8 + (line.left % 1), localBaseline);
      const pixels = textContext.getImageData(
        0,
        0,
        textCanvas.width,
        textCanvas.height,
      ).data;
      let top = 72,
        bottom = 0;
      for (let y = 0; y < 72; y++)
        for (let x = 0; x < textCanvas.width; x++)
          if (pixels[(y * textCanvas.width + x) * 4 + 3] >= 204) {
            top = Math.min(top, y);
            bottom = Math.max(bottom, y + 1);
          }
      return {
        top: baseline - localBaseline + top,
        bottom: baseline - localBaseline + bottom,
      };
    }
    // Обложка и результат используют общий профиль окна; вопрос сохраняет принятую композицию.
    function alignStory() {
      const section = $(view === "cover" ? ".d8-cover" : ".d8-result"),
        r = root.getBoundingClientRect(),
        S = window.Day08Scenes || { width: 1672, height: 941 };
      // Сцена16:9вписывается целиком; свободные края продолжают соответствующие плоскости.
      const scale = Math.min(r.width / S.width, r.height / S.height),
        sw = S.width * scale,
        sh = S.height * scale,
        sy = (r.height - sh) / 2,
        core = section.querySelector(".d8-scene-core");
      Object.assign(core.style, {
        width: sw + "px",
        height: sh + "px",
        left: "0px",
        top: sy + "px",
      });
      for (const [name, box] of Object.entries({
        right: {
          left: sw - 64,
          top: 0,
          width: r.width - sw > 0.5 ? r.width - sw + 64 : 0,
          height: r.height,
        },
        top: { left: 0, top: 0, width: r.width, height: sy },
        bottom: { left: 0, top: sy + sh, width: r.width, height: sy },
      })) {
        const e = section.querySelector(".d8-scene-" + name);
        for (const k of ["left", "top", "width", "height"])
          e.style[k] = box[k] + "px";
        e.style.display =
          box.width > 0.5 && box.height > 0.5 ? "block" : "none";
      }
      const expanded = section.querySelector(".d8-scene-expanded");
      const eh = (r.width * 1086) / 1448;
      Object.assign(expanded.style, {
        left: "0px",
        top: (r.height - eh) / 2 + "px",
        width: r.width + "px",
        height: eh + "px",
        display: sy > 0.5 ? "block" : "none",
      });
      core.dataset.extended = String(sy > 0.5);
      core.dataset.wide = String(r.width - sw > 0.5);
      section.querySelector(".d8-scene-top").style.display = "none";
      section.querySelector(".d8-scene-bottom").style.display = "none";
      const panel = section.querySelector(".d8-story-glass"),
        inner = section.querySelector(".d8-story-inner"),
        title = section.querySelector("h1"),
        button = $(view === "cover" ? "#d8-start" : "#d8-again");
      const mobile = root.dataset.uiProfile === "mobile";
      if (mobile) {
        inner.style.translate = "none";
        panel.style.translate = "none";
        section.querySelector(".d8-story-text").style.translate = "none";
        const pr = panel.getBoundingClientRect(),
          paragraphs = [...section.querySelectorAll(".d8-story-text p")],
          first = compactTextInk(paragraphs[0], false),
          last = compactTextInk(paragraphs.at(-1), true);
        inner.style.translate =
          "0 " + (pr.top + pr.bottom - first.top - last.bottom) / 2 + "px";
        const label = button.querySelector(".ui-button-label");
        label.style.translate = "none";
        const br = button.getBoundingClientRect(),
          ink = AdventUIOptics.ink(label);
        label.style.translate =
          (br.left + br.right - ink.left - ink.right) / 2 +
          "px " +
          ((br.top + br.bottom - ink.top - ink.bottom) / 2 - 1) +
          "px";
        return;
      }
      // Оптическая поправка описания: видимый зазор к действию не теснее межабзацного.
      section.querySelector(".d8-story-text").style.translate =
        view === "result" ? "0 -4px" : "none";
      inner.style.translate = "none";
      panel.style.translate = "none";
      const initialPanel = panel.getBoundingClientRect(),
        close = section
          .querySelector(".d8-close-plate")
          .getBoundingClientRect();
      const targetTop = Math.min(
        Math.max(initialPanel.top, close.bottom + 24),
        r.bottom - 24 - initialPanel.height,
      );
      panel.style.translate = "0 " + (targetTop - initialPanel.top) + "px";
      const pr = panel.getBoundingClientRect(),
        first = AdventUIOptics.ink(title),
        last = button.getBoundingClientRect();
      inner.style.translate =
        "0 " + (pr.top + pr.bottom - first.top - last.bottom) / 2 + "px";
      const label = button.querySelector(".ui-button-label");
      label.style.translate = "none";
      const br = button.getBoundingClientRect(),
        ink = AdventUIOptics.ink(label);
      label.style.translate =
        (br.left + br.right - ink.left - ink.right) / 2 +
        "px " +
        ((br.top + br.bottom - ink.top - ink.bottom) / 2 +
          Number(button.dataset.inkCorrection || 0)) +
        "px";
    }

    return {
      fit(next) {
        view = next;
        fit();
      },
      destroy() {
        disposed = true;
        cancelAnimationFrame(frame);
      },
    };
  },
};

;
/* js/activities/day-08-ui.js */
"use strict";
// Согласованные сообщения и состояние иллюстрации; переходами управляет модуль дня.
window.Day08UI = {
  create(node, C, onClose) {
    const root = () => node;
    let overlay = null,
      frame = 0;
    const controller = new AbortController();
    const button = (text, run, secondary = false) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "ui-button" + (secondary ? " secondary" : "");
      const label = document.createElement("span");
      label.className = "ui-button-label";
      label.textContent = text;
      b.append(label);
      b.addEventListener("click", run, { signal: controller.signal });
      return b;
    };
    function clear() {
      overlay?.remove();
      overlay = null;
      delete node.dataset.service;
      for (const e of node.querySelectorAll(
        ".d8-cover,.d8-question,.d8-result",
      ))
        e.inert = false;
    }
    function clearArt() {
      delete node.dataset.artState;
      node.querySelector(".d8-art-status")?.remove();
    }
    function service(type, actions) {
      clear();
      clearArt();
      node.dataset.service = type;
      for (const e of node.querySelectorAll(
        ".d8-cover,.d8-question,.d8-result",
      ))
        e.inert = true;
      overlay = document.createElement("section");
      overlay.className = "d8-service";
      const panel = document.createElement("div");
      panel.className = "d8-service-panel";
      panel.tabIndex = -1;
      const h = document.createElement("h1");
      h.className = "ui-heading";
      h.id = "d8-service-title";
      h.tabIndex = -1;
      const p = document.createElement("p");
      p.className = "ui-body";
      const footer = document.createElement("div");
      footer.className = "d8-service-actions";
      const definitions = {
        resume: [
          C.resumeTitle,
          C.resumeBody,
          [
            [C.resume, actions.resume],
            [C.restart, actions.restart, true],
          ],
        ],
        restart: [
          C.restartTitle,
          C.restartBody,
          [
            [C.restart, actions.confirm],
            [C.cancelRestart, actions.cancel, true],
          ],
        ],
        "test-error": [C.title, C.testError, [[C.retryTest, actions.retry]]],
        "storage-error": [
          C.title,
          C.storageError,
          [[C.cancelRestart, actions.continue]],
        ],
        updated: [C.title, C.updatedContent, [[C.start, actions.start]]],
      };
      const [title, body, items] = definitions[type];
      h.textContent = title;
      p.textContent = body;
      for (const [text, run, secondary] of items)
        footer.append(button(text, run, secondary));
      const close = node.querySelector("#d8-close").cloneNode(true);
      close.removeAttribute("id");
      close.classList.add("d8-service-close");
      close.addEventListener("click", onClose, { signal: controller.signal });
      panel.append(h, p, footer);
      overlay.append(panel, close);
      node.append(overlay);
      node.parentElement.setAttribute("aria-labelledby", h.id);
      node.setAttribute("aria-labelledby", h.id);
      overlay.addEventListener(
        "keydown",
        (e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            onClose();
          }
          if (e.key !== "Tab") return;
          const list = [...overlay.querySelectorAll("button")].filter(
              (b) => !b.disabled,
            ),
            at = list.indexOf(document.activeElement);
          e.preventDefault();
          e.stopPropagation();
          list[
            at < 0
              ? e.shiftKey
                ? list.length - 1
                : 0
              : (at + (e.shiftKey ? -1 : 1) + list.length) % list.length
          ].focus();
        },
        { signal: controller.signal },
      );
      fitService();
      h.focus({ preventScroll: true });
    }
    function fitService() {
      if (!overlay || !root()) return;
      const panel = overlay.querySelector(".d8-service-panel"),
        close = overlay.querySelector(".d8-service-close");
      panel.style.translate = "none";
      const pr = panel.getBoundingClientRect(),
        cr = close.getBoundingClientRect(),
        rr = root().getBoundingClientRect();
      const top = Math.max(pr.top, cr.bottom + 16);
      panel.style.translate =
        "0 " + Math.min(top - pr.top, rr.bottom - 16 - pr.bottom) + "px";
      alignPanel(panel);
    }
    function alignPanel(panel) {
      for (const child of panel.children) child.style.translate = "none";
      const first = panel.querySelector("h1,p"),
        last = panel.lastElementChild;
      const box = panel.getBoundingClientRect(),
        top = AdventUIOptics.ink(first).top,
        bottom = last.matches("p")
          ? AdventUIOptics.ink(last).bottom
          : last.getBoundingClientRect().bottom;
      const shift = (box.top + box.bottom - top - bottom) / 2;
      for (const child of panel.children)
        child.style.translate = "0 " + shift + "px";
      for (const b of panel.querySelectorAll(".ui-button")) {
        const label = b.querySelector(".ui-button-label");
        label.style.translate = "none";
        const r = b.getBoundingClientRect(),
          ink = AdventUIOptics.ink(label);
        const mobile = root().dataset.uiProfile === "mobile",
          text = b.textContent.trim();
        const xCorrection =
          mobile && [C.restart, C.retryArt].includes(text)
            ? 0.5
            : !mobile && text === C.retryArt
              ? -0.5
              : 0;
        const yCorrection = mobile ? -1 : text === C.retryArt ? 1 : 0;
        label.style.translate =
          (r.left + r.right - ink.left - ink.right) / 2 +
          xCorrection +
          "px " +
          ((r.top + r.bottom - ink.top - ink.bottom) / 2 + yCorrection) +
          "px";
      }
    }

    function art(type, retry) {
      clearArt();
      node.dataset.artState = type;
      const pane = document.createElement("div");
      pane.className = "d8-art-status";
      const p = document.createElement("p");
      p.className = "ui-body";
      p.setAttribute("role", "status");
      p.textContent = type === "art-loading" ? C.artLoading : C.artError;
      pane.append(p);
      if (type === "art-error") pane.append(button(C.retryArt, retry));
      node.querySelector(".d8-result").append(pane);
      fit();
    }
    function fit() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!node.isConnected) return;
        fitService();
        const pane = node.querySelector(".d8-art-status");
        if (pane) alignPanel(pane);
      });
    }
    return {
      service,
      clear,
      art,
      clearArt,
      fit,
      destroy() {
        controller.abort();
        cancelAnimationFrame(frame);
        clear();
        clearArt();
      },
    };
  },
};

;
/* js/activities/day-08.js */
"use strict";
// День 8: принятый интерфейс, постоянная попытка и последний завершённый результат.
(() => {
  const parent = document.getElementById("day-window"),
    app = document.getElementById("app");
  const bootstrap = {
    title: "Какой вы новогодний салат?",
    testError: "Не получилось открыть тест. Попробуйте ещё раз.",
    retryTest: "Попробовать снова",
    closeAccessible: "Закрыть",
  };
  const D = window.Day08Data;
  const C = (() => {
    try {
      Day08Rules.create(D);
      return D.copy;
    } catch {
      return {
        ...bootstrap,
        coverParagraphs: [bootstrap.title, bootstrap.testError],
        start: bootstrap.retryTest,
      };
    }
  })();
  const store = AdventDay08Store;
  let root = null,
    context = null,
    controller = null,
    layout = null,
    ui = null,
    unsubscribe = null,
    rules = null,
    state = null;
  let scormView = null;
  let view = "cover",
    result = null,
    service = null,
    paused = true,
    closing = false,
    imageController = null,
    imageRevision = 0,
    imageFile = null;
  const $ = (s) => root.querySelector(s);
  const canAct = () =>
    root &&
    !paused &&
    !closing &&
    !document.hidden &&
    !app.inert &&
    !parent.hidden;
  function stopImage() {
    imageRevision++;
    imageController?.abort();
    imageController = null;
    imageFile = null;
  }
  function preferences() {
    if (!root) return;
    const shared = context.services.state.status(),
      settings = context.services.state.get().settings;
    root.dataset.reduced = String(
      settings.motion || matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    if (!shared.storageAvailable || shared.readOnly) store.useMemory();
  }
  function label() {
    const id =
      view === "question"
        ? "d8-question-title"
        : view === "result"
          ? "d8-result-title"
          : "d8-title";
    parent.setAttribute("aria-labelledby", id);
    root.setAttribute("aria-labelledby", id);
  }
  // Каждый переход сохраняется до следующего действия; очки по кликам не накапливаются.
  function commit(next) {
    state = store.save(next);
    return state;
  }
  function render(focus = true) {
    if (!root) return;
    ui.clear();
    service = null;
    layout.fit(view);

    root.dataset.view = view;
    $(".d8-cover").hidden = view !== "cover";
    $(".d8-question").hidden = view !== "question";
    $(".d8-result").hidden = view !== "result";
    if (view === "question") {
      const attempt = state.attempt,
        q = rules.questions[attempt.index],
        selected = attempt.answers[q.id];
      $(".d8-progress").textContent = C.questionProgress.replace(
        "{n}",
        attempt.index + 1,
      );
      $(".d8-progress").setAttribute(
        "aria-label",
        C.questionProgressAccessible.replace("{n}", attempt.index + 1),
      );
      $(".d8-question-copy").textContent = q.question;
      $(".d8-answers").replaceChildren(
        ...attempt.order[attempt.index].map((id) => {
          const answer = q.answers.find((a) => a.id === id),
            b = document.createElement("button");
          b.type = "button";
          b.className = "ui-choice";
          b.dataset.answerId = id;
          b.setAttribute("role", "radio");
          b.setAttribute("aria-checked", String(selected === id));
          b.tabIndex =
            selected === id ||
            (!selected && id === attempt.order[attempt.index][0])
              ? 0
              : -1;
          const mark = document.createElement("span");
          mark.className = "choice-mark";
          mark.setAttribute("aria-hidden", "true");
          const text = document.createElement("span");
          text.className = "d8-choice-label";
          text.textContent = answer.text;
          const group = document.createElement("span");
          group.className = "d8-choice-content";
          group.append(mark, text);
          b.append(group);
          b.addEventListener("click", () => select(id));
          b.addEventListener("keydown", (event) => {
            if (
              !canAct() ||
              ![
                "ArrowDown",
                "ArrowUp",
                "ArrowLeft",
                "ArrowRight",
                "Home",
                "End",
              ].includes(event.key)
            )
              return;
            event.preventDefault();
            event.stopPropagation();
            const buttons = [...$(".d8-answers").children],
              at = buttons.indexOf(b),
              direction = ["ArrowDown", "ArrowRight"].includes(event.key)
                ? 1
                : -1,
              index =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? 4
                    : (at + direction + 5) % 5;
            select(buttons[index].dataset.answerId);
            if (!service) buttons[index].focus();
          });
          return b;
        }),
      );
      $("#d8-back").disabled = attempt.index === 0;
      $("#d8-next").disabled = !selected;
      $("#d8-next .ui-button-label").textContent =
        attempt.index === 6 ? C.finish : C.next;
    }
    if (view === "result") {
      const data = D.results.find((r) => r.code === result);
      $(".d8-result-title").textContent = data.title;
      $(".d8-result-paragraphs").replaceChildren(
        ...data.paragraphs.map((text) => {
          const p = document.createElement("p");
          p.textContent = text;
          return p;
        }),
      );
      loadResult();
    } else {
      stopImage();
      ui.clearArt();
    }
    label();
    preferences();
    if (focus)
      (view === "question"
        ? $(".d8-question-copy")
        : view === "result"
          ? $(".d8-result-title")
          : root
      ).focus({ preventScroll: true });
    // После переноса клавиатурного фокуса показываем начало новой группы.
    if (focus) {
      const panel = root;
      panel.scrollTop = 0;
      requestAnimationFrame(() => {
        if (panel.isConnected) panel.scrollTo({ top: 0, behavior: "instant" });
      });
    }
  }
  function loadResult(force = false) {
    const source = window.Day08Scenes?.results?.[result];
    const file = source && RoomMedia.sceneFile(source);
    if (file === imageFile && !force) return;
    stopImage();
    imageFile = file;
    const revision = imageRevision;
    const display = (image = AdventDay08Images.get(file)) => {
      if (!root || revision !== imageRevision || view !== "result") return;
      const loaded = image?.src || file;
      $(".d8-result .d8-scene-core").src = loaded;
      $(".d8-result .d8-scene-right image").setAttribute("href", loaded);
      ui.clearArt();
    };
    if (AdventDay08Images.ready(file) && !force) {
      display();
      return;
    }
    ui.art("art-loading");
    imageController = new AbortController();
    AdventDay08Images.load(file, {
      signal: imageController.signal,
      force,
    }).then(display, (error) => {
      if (
        error.name === "AbortError" ||
        !root ||
        revision !== imageRevision ||
        view !== "result"
      )
        return;
      ui.art("art-error", () => {
        if (canAct()) loadResult(true);
      });
    });
  }
  function showService(mode) {
    stopImage();
    view = "cover";
    render(false);
    service = mode;
    const guarded = (fn) => () => {
      if (canAct() && service === mode) fn();
    };
    ui.service(mode, {
      resume: guarded(() => present(false)),
      restart: guarded(() => showService("restart")),
      confirm: guarded(start),
      cancel: guarded(() => showService("resume")),
      continue: guarded(() => {
        store.acknowledge();
        present(false);
      }),
      start: guarded(() => {
        state = store.recover();
        start();
      }),
      retry: guarded(() => {
        if (rules) {
          state = store.recover();
          present(false);
        } else {
          const url = new URL(location.href);
          url.searchParams.set("day", "salad");
          url.searchParams.set("room", "");
          url.searchParams.delete("review");
          location.replace(url.href);
        }
      }),
    });
    ui.fit();
  }
  function notice() {
    const status = store.status();
    if (status.kind === "data" && status.blocked) {
      showService("test-error");
      return true;
    }
    if (status.kind === "updated" && status.blocked) {
      showService("updated");
      return true;
    }
    if (status.kind === "storage" && status.notice) {
      showService("storage-error");
      return true;
    }
    return false;
  }
  function present(promptResume = true, focus = true) {
    if (!rules) {
      showService("test-error");
      return;
    }
    state = store.get();
    if (notice()) return;
    if (state.attempt && promptResume) {
      showService("resume");
      return;
    }
    view = state.attempt ? "question" : state.lastResult ? "result" : "cover";
    result = state.lastResult?.code || null;
    render(focus);
  }
  function start() {
    if (!rules) return;
    commit({ ...state, view: "question", attempt: rules.attempt() });
    view = "question";
    result = null;
    render();
    notice();
  }
  function select(id) {
    if (!canAct() || view !== "question" || service) return;
    const attempt = structuredClone(state.attempt),
      q = rules.questions[attempt.index];
    if (!q.answers.some((a) => a.id === id)) return;
    attempt.answers[q.id] = id;
    commit({ ...state, attempt });
    for (const b of $(".d8-answers").children) {
      const chosen = b.dataset.answerId === id;
      b.setAttribute("aria-checked", String(chosen));
      b.tabIndex = chosen ? 0 : -1;
    }
    $("#d8-next").disabled = false;
    notice();
  }
  function next() {
    if (!canAct() || view !== "question" || service) return;
    const attempt = structuredClone(state.attempt),
      q = rules.questions[attempt.index];
    if (!attempt.answers[q.id]) return;
    if (attempt.index < 6) {
      attempt.index++;
      commit({ ...state, attempt });
      render();
    } else {
      result = rules.winner(attempt.answers);
      commit({
        ...state,
        view: "result",
        attempt: null,
        lastResult: {
          code: result,
          answers: attempt.answers,
          order: attempt.order,
        },
      });
      view = "result";
      render();
    }
    notice();
  }
  function requestClose() {
    if (!canAct()) return;
    closing = true;
    context.close();
  }
  function close() {
    if (!root) return;
    paused = true;
    stopImage();
    controller.abort();
    unsubscribe?.();
    layout.destroy();
    ui.destroy();
    root.remove();
    root = null;
    context = null;
    unsubscribe = null;
    service = null;
    delete parent.dataset.activity;
    parent.setAttribute("aria-labelledby", "day-title");
  }
  function mount(value) {
    context = value;
    paused = false;
    closing = false;
    controller = new AbortController();
    root = document
      .getElementById("day-08-template")
      .content.firstElementChild.cloneNode(true);
    parent.dataset.activity = "day08";
    parent.append(root);
    layout = Day08Layout.create(root);
    ui = Day08UI.create(root, C, requestClose);
    $("#d8-title").textContent = C.title;
    $(".d8-question-title").textContent = C.title;
    $(".d8-question-title").id = "d8-question-title";
    $(".d8-choice-hint").textContent = C.choiceHint || "";
    $("#d8-start").dataset.inkCorrection = "0";
    $("#d8-again").dataset.inkCorrection = "-1";
    $(".d8-intro").replaceChildren(
      ...C.coverParagraphs.map((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        return p;
      }),
    );
    for (const [selector, text] of [
      ["#d8-start", C.start],
      ["#d8-back", C.back],
      ["#d8-again", C.replay],
    ])
      $(selector + " .ui-button-label").textContent = text || "";
    for (const [selector, className, path] of [
      ["#d8-back", "d8-back-icon", "m15 6-6 6 6 6"],
      ["#d8-next", "d8-next-icon", "m9 6 6 6-6 6"],
    ]) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.classList.add("ui-icon", className);
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      const line = document.createElementNS(svg.namespaceURI, "path");
      line.setAttribute("d", path);
      svg.append(line);
      $(selector).append(svg);
    }
    $("#d8-start").addEventListener(
      "click",
      () => {
        if (canAct() && view === "cover" && !service) start();
      },
      { signal: controller.signal },
    );
    $("#d8-again").addEventListener(
      "click",
      () => {
        if (canAct() && view === "result" && !service) start();
      },
      { signal: controller.signal },
    );
    $("#d8-back").addEventListener(
      "click",
      () => {
        if (!canAct() || view !== "question" || service || !state.attempt.index)
          return;
        const attempt = structuredClone(state.attempt);
        attempt.index--;
        commit({ ...state, attempt });
        render();
        notice();
      },
      { signal: controller.signal },
    );
    $("#d8-next").addEventListener("click", next, {
      signal: controller.signal,
    });
    $("#d8-close").addEventListener("click", requestClose, {
      signal: controller.signal,
    });
    root.addEventListener(
      "keydown",
      (event) => {
        if (!canAct()) return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          requestClose();
        }
        if (event.key !== "Tab") return;
        const controls = [...root.querySelectorAll("button,a[href]")].filter(
          (e) =>
            !e.disabled &&
            e.tabIndex >= 0 &&
            e.getClientRects().length &&
            !e.closest("[hidden],[inert]") &&
            getComputedStyle(e).visibility !== "hidden",
        );
        if (!controls.length) return;
        const at = controls.indexOf(document.activeElement);
        event.preventDefault();
        event.stopPropagation();
        controls[
          at < 0
            ? event.shiftKey
              ? controls.length - 1
              : 0
            : (at + (event.shiftKey ? -1 : 1) + controls.length) %
              controls.length
        ].focus({ preventScroll: true });
      },
      { signal: controller.signal },
    );
    addEventListener(
      "resize",
      () => {
        layout.fit(view);
        ui.fit();
      },
      { signal: controller.signal },
    );
    unsubscribe = context.services.state.subscribe(() => {
      preferences();
      if (rules && !service) notice();
    });
    try {
      rules = Day08Rules.create(D);
      store.configure(rules, D.contentVersion);
      preferences();
      state = store.get();
    } catch {
      rules = null;
      view = "cover";
      showService("test-error");
      return;
    }
    if (!notice()) {
      if (scormView && (scormView !== "question" || state.attempt) && (scormView !== "result" || state.lastResult)) {
        view = scormView; scormView = null; result = state.lastResult?.code || null; render(false);
      } else if (context.entry === "findings" && state.lastResult) {
        view = "result";
        result = state.lastResult.code;
        render(false);
      } else present(true, false);
    }
  }
  const api = {
    scormSnapshot: () => ({ view: root ? view : scormView || state?.view || 'cover' }),
    scormRestore(value) { if (['cover','question','result'].includes(value?.view)) scormView = value.view; },
    open(value) {
      if (root) {
        context = value;
        paused = false;
        preferences();
        layout.fit(view);
        ui.fit();
        return;
      }
      mount(value);
    },
    pause() {
      paused = true;
    },
    close,
    restart() {
      if (canAct()) start();
    },
    snapshot: () => ({
      view,
      service,
      result,
      open: !!root,
      paused,
      attempt: state?.attempt ? structuredClone(state.attempt) : null,
      lastResult: state?.lastResult ? structuredClone(state.lastResult) : null,
      storage: store.status(),
      image: root?.dataset.artState || "ready",
    }),
  };
  AdventActivities.register("day-08", api);
  window.AdventDay08 = api;
})();

;
/* js/data/flower-demo.js */
"use strict";
// Принятый вариант2 и размеренная последовательность восьми отметок.
window.FlowerDemoData = {
  "points": [
    [
      78,
      437,
      -10
    ],
    [
      134,
      379,
      6
    ],
    [
      83,
      311,
      -7
    ],
    [
      125,
      244,
      7
    ],
    [
      95,
      172,
      -6
    ],
    [
      157,
      107,
      8
    ],
    [
      345,
      106,
      -6
    ],
    [
      421,
      177,
      7
    ]
  ],
  "vine": "M78 437C164 423 175 408 134 379S48 347 83 311S154 276 125 244S58 208 95 172S115 110 157 107C219 34 304 42 345 106S407 135 421 177",
  "flower": [
    147,
    102,
    264,
    378
  ],
  "stages": [
    [
      66,
      0,
      300,
      400,
      31.25
    ],
    [
      472,
      0,
      300,
      400,
      31.25
    ],
    [
      877,
      0,
      300,
      400,
      31.25
    ],
    [
      66,
      400,
      300,
      400,
      28.125
    ],
    [
      472,
      400,
      300,
      400,
      28.125
    ],
    [
      877,
      400,
      300,
      400,
      28.125
    ],
    [
      66,
      800,
      300,
      430,
      0
    ],
    [
      472,
      800,
      300,
      430,
      0
    ],
    [
      877,
      800,
      300,
      430,
      0
    ]
  ],
  "travel": [
    "M48 457C52 444 65 437 78 437",
    "M78 437C164 423 175 408 134 379",
    "M134 379C93 350 48 347 83 311",
    "M83 311C118 275 154 276 125 244",
    "M125 244C96 212 58 208 95 172",
    "M95 172C132 136 115 110 157 107",
    "M157 107C219 34 304 42 345 106",
    "M345 106C386 170 407 135 421 177"
  ],
  "returnPath": "M421 177C455 190 456 220 456 255L456 478C320 478 130 478 50 478C32 475 36 460 48 457",
  "timing": {
    "intro": 1200,
    "step": 2500,
    "move": 1400,
    "hover": 250,
    "press": 120,
    "checkDraw": 400,
    "grow": 500,
    "finalHold": 2400,
    "returnMove": 2200,
    "reset": 900
  },
  "park": [
    48,
    457
  ]
};

;
/* js/flower-demo.js */
"use strict";
// Локальная демонстрация: один управляемый цикл без изменения Excel или прогресса.
(() => {
  const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));
  const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
  let serial=0;
  function mount(host) {
    const data=FlowerDemoData,T=data.timing;
    const CYCLE=T.intro+T.step*8+T.finalHold+T.returnMove+T.reset;
    const uid='flower-demo-'+(++serial),panel=host.closest('#bonus'),app=document.getElementById('app');
    const shape='M-18-15Q-8-20 0-18Q9-22 18-16Q22-7 18 1Q22 10 16 18Q7 22-1 18Q-9 22-18 16Q-22 7-18-1Q-22-9-18-15Z';
    const mask=data.points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="28" fill="black"/>`).join('');
    const marks=data.points.map(([x,y,r],i)=>`<g class="airy-mark" data-mark="${i}" transform="translate(${x} ${y}) rotate(${r})"><path class="airy-frame" d="${shape}"/><path class="lace-detail" d="M-12-25q4-4 8 0m8 0q4-4 8 0M-12 25q4 4 8 0m8 0q4 4 8 0"/><path class="airy-check" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="m-9 0 6 7 13-15"/></g>`).join('');
    const stages=data.stages.map(([left,top,w,h,pad],i)=>`<g class="flower-stage" data-stage="${i}" opacity="${i===0?1:0}"><defs><clipPath id="${uid}-stage-${i}"><rect x="0" y="${pad}" width="${w}" height="${h}"/></clipPath></defs><g clip-path="url(#${uid}-stage-${i})"><image href="${AdventLoad.imageURL("assets/images/tracker-growth-atlas.webp")}" x="${-left}" y="${pad-top}" width="1247" height="1261"/></g></g>`).join('');
    const [fx,fy,fw,fh]=data.flower;
    host.innerHTML=`<svg class="composition-art" viewBox="0 0 500 520" role="img" aria-label="Восемь маленьких шагов: курсор отмечает привычки, а тюльпан растёт."><defs><mask id="${uid}-vine"><rect width="500" height="520" fill="white"/>${mask}</mask></defs><g class="demo-ink"><path d="${data.vine}" class="fine-vine" mask="url(#${uid}-vine)"/><path d="M91 405q-19-2-18-18q17-2 18 18M114 211q18-6 11-22q-17 4-11 22M244 61q-10-13 1-21q10 11-1 21M398 219q18 11 15 24q-17-6-15-24" class="tiny-leaf"/><svg class="flower-stage-canvas" x="${fx}" y="${fy}" width="${fw}" height="${fh}" viewBox="0 0 300 430">${stages}</svg>${marks}</g><g class="demo-cursor"><g class="demo-cursor-scale"><svg x="-2.34375" y="-1.545454545" width="25" height="34" viewBox="0 0 32 44" class="illustrated-cursor"><path d="M3 2V31L10 24L17 39L23 36L16 22H28Z"/></svg></g></g><g visibility="hidden" aria-hidden="true">${data.travel.map((d,i)=>`<path data-travel="${i}" d="${d}"/>`).join('')}<path data-return d="${data.returnPath}"/></g></svg>`;
    const svg=host.querySelector('svg'),ink=host.querySelector('.demo-ink'),cursor=host.querySelector('.demo-cursor'),cursorScale=host.querySelector('.demo-cursor-scale');
    const markNodes=[...host.querySelectorAll('.airy-mark')],checks=[...host.querySelectorAll('.airy-check')],flowers=[...host.querySelectorAll('.flower-stage')];
    const travel=[...host.querySelectorAll('[data-travel]')],back=host.querySelector('[data-return]');
    const lengths=new Map([...travel,back].map(p=>[p,p.getTotalLength()]));
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    let clock=0,raf=null,lastStamp=null,lastPaint=-Infinity,manual=false,reduced=false,destroyed=false,frames=0,lastState=null;
    let renderCostTotal=0,renderCostMax=0;
    const point=(path,t)=>path.getPointAtLength(lengths.get(path)*ease(t));
    function pose(ms) {
      const t=((ms%CYCLE)+CYCLE)%CYCLE,work=t-T.intro;
      const result={phase:'intro',done:0,from:0,to:0,mix:0,draw:0,press:1,x:data.park[0],y:data.park[1],opacity:1,cursorOpacity:1,cycle:Math.floor(ms/CYCLE),time:t};
      if(t<T.intro)return result;
      if(work<T.step*8){
        const i=Math.floor(work/T.step),u=work-i*T.step,commit=T.move+T.hover+T.press;
        const p=point(travel[i],u/T.move);
        result.x=p.x;result.y=p.y;result.from=i;result.to=i;result.done=i;result.phase='move';result.active=i;
        if(u>=T.move)result.phase='hover';
        if(u>=T.move+T.hover&&u<commit){result.phase='press';result.press=1-.06*ease((u-T.move-T.hover)/T.press);}
        if(u>=commit){result.phase='grow';result.to=i+1;result.done=i+1;result.mix=ease((u-commit)/T.grow);result.draw=ease((u-commit)/T.checkDraw);result.press=.94+.06*ease((u-commit)/130);}
        return result;
      }
      result.done=8;result.from=8;result.to=8;result.draw=1;result.x=data.points[7][0];result.y=data.points[7][1];result.phase='final';
      const after=work-T.step*8;
      if(after<T.finalHold)return result;
      if(after<T.finalHold+T.returnMove){const p=point(back,(after-T.finalHold)/T.returnMove);result.x=p.x;result.y=p.y;result.phase='return';return result;}
      const p=(after-T.finalHold-T.returnMove)/T.reset;
      result.phase='reset';result.x=data.park[0];result.y=data.park[1];result.cursorOpacity=1-ease(Math.min(p*2,1));
      if(p<.5)result.opacity=1-ease(p*2);
      else{result.opacity=ease((p-.5)*2);result.done=0;result.from=0;result.to=0;result.draw=0;result.cursorOpacity=ease((p-.5)*2);}
      return result;
    }
    function render(ms) {
      const start=performance.now();
      const s=reduced?{...pose(T.intro+8*T.step),phase:'reduced',cursorOpacity:0}:pose(ms);
      for(let i=0;i<8;i++){
        const checked=i<s.done,progress=checked?(i===s.active?s.draw:1):0;
        checks[i].style.strokeDashoffset=String(1-progress);
        checks[i].style.opacity=checked?'1':'0';
        markNodes[i].classList.toggle('is-checked',checked);
      }
      for(let i=0;i<9;i++)flowers[i].setAttribute('opacity',String(i===s.from?(s.from===s.to?1:1-s.mix):i===s.to?s.mix:0));
      ink.setAttribute('opacity',String(s.opacity));cursor.setAttribute('opacity',String(s.cursorOpacity));
      cursor.setAttribute('transform',`translate(${s.x} ${s.y})`);cursorScale.setAttribute('transform',`scale(${s.press})`);
      host.dataset.phase=s.phase;host.dataset.done=String(s.done);lastState=s;
      const cost=performance.now()-start;renderCostTotal+=cost;renderCostMax=Math.max(cost,renderCostMax);frames++;
    }
    function visible(){return !destroyed&&host.isConnected&&!panel.hidden&&!panel.closest('[hidden]')&&!document.hidden&&!app?.inert&&innerWidth>=innerHeight;}
    function stop(){if(raf!==null)cancelAnimationFrame(raf);raf=null;lastStamp=null;}
    function tick(stamp){
      raf=null;if(!visible()||manual||reduced)return;
      if(lastStamp!==null)clock+=Math.min(stamp-lastStamp,100);lastStamp=stamp;
      if(stamp-lastPaint>=1000/30){render(clock);lastPaint=stamp;}
      raf=requestAnimationFrame(tick);
    }
    function sync(){
      if(destroyed)return;
      if(!host.isConnected){destroy();return;}
      if(!visible()||manual||reduced){stop();if(reduced)render(clock);return;}
      if(raf===null){lastStamp=null;lastPaint=-Infinity;render(clock);raf=requestAnimationFrame(tick);}
    }
    function configure(){const next=media.matches||Boolean(window.AdventState?.get().settings.motion);if(next!==reduced){reduced=next;render(clock);}sync();}
    const observer=new MutationObserver(sync);observer.observe(panel,{attributes:true,attributeFilter:['hidden']});if(app)observer.observe(app,{attributes:true,attributeFilter:['inert','hidden']});
    document.addEventListener('visibilitychange',sync);addEventListener('resize',sync);addEventListener('pageshow',sync);addEventListener('pagehide',stop);media.addEventListener('change',configure);
    const unsubscribe=window.AdventState?.subscribe(configure);
    function destroy(){if(destroyed)return;destroyed=true;stop();observer.disconnect();document.removeEventListener('visibilitychange',sync);removeEventListener('resize',sync);removeEventListener('pageshow',sync);removeEventListener('pagehide',stop);media.removeEventListener('change',configure);unsubscribe?.();}
    render(clock);configure();
    return {
      snapshot:()=>({clockMs:clock,cycleMs:CYCLE,cycle:Math.floor(clock/CYCLE),running:raf!==null,visible:visible(),reduced,destroyed,frames,meanRenderMs:renderCostTotal/frames,maxRenderMs:renderCostMax,...lastState}),
      pause(){manual=true;sync();},resume(){manual=false;sync();},
      seek(ms){clock=Math.max(0,ms);lastStamp=null;render(clock);},destroy,
      trace(){return [...travel.map((p,i)=>({name:'travel-'+i,path:p})),{name:'return',path:back}].map(({name,path:p})=>{const length=lengths.get(p),points=[];for(let d=0;d<=length;d+=1){const q=p.getPointAtLength(d);points.push([q.x,q.y]);}const end=p.getPointAtLength(length);points.push([end.x,end.y]);return {name,length,points};});}
    };
  }
  window.AdventFlowerDemo={mount};
})();

;
/* js/flower-demo-bootstrap.js */
"use strict";
// Один экземпляр на окно: скрытие/поворот приостанавливают фазу, повторный вход продолжает её.
(() => {
  const host=document.getElementById('flower-demo');
  if(!host)return;
  const panel=host.closest('#bonus');
  let controller=null;
  function prepare(){
    if(!controller&&!panel.hidden){controller=AdventFlowerDemo.mount(host);window.FlowerDemoPreview=controller;}
  }
  new MutationObserver(prepare).observe(panel,{attributes:true,attributeFilter:['hidden']});
  prepare();
})();

;
/* js/app.js */
"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    systemMotion = matchMedia("(prefers-reduced-motion: reduce)"),
    query = new URLSearchParams(location.search);
  let route = {
      type: query.has("welcome")
        ? "welcome"
        : query.has("room") ||
            ["films", "salad"].includes(query.get("day")) ||
            AdventState.get().welcomeSeen
          ? "room"
          : "welcome",
    },
    trail = [],
    trailIndex = 0,
    portrait = false,
    rotationFocus = null,
    lastAppFocus = null,
    busy = false;
  // CSS-защита может скрыть интерфейс до resize: помним фокус ещё до поворота.
  document.addEventListener("focusin", (event) => {
    if (event.target.closest?.("#app")) lastAppFocus = event.target;
  });
  addEventListener("message",event=>{
    if(event.source!==parent||event.data?.channel!=="advent-viewport-v125"||
        event.data.type!=="viewer-restored"||document.activeElement!==document.body)return;
    if(lastAppFocus && !lastAppFocus.closest("[inert]") && !lastAppFocus.disabled)focus(lastAppFocus);
  });
  const effective = () => ({
    ...AdventState.get().settings,
    motion: AdventState.get().settings.motion || systemMotion.matches,
  });
  // Единый жизненный цикл комнаты, приветствия, общего снега и медиа.
  function effects() {
    const prefs = effective(),
      visible = !portrait && !document.hidden;
    AdventRoomMotion.configure(prefs);
    if (visible && ["room", "sequence"].includes(route.type))
      AdventRoomMotion.resume();
    else AdventRoomMotion.pause();
    AdventWelcomeScene.present({
      active: route.type === "welcome",
      visible,
      motion: prefs.motion,
      light: prefs.light,
      sound: prefs.sound,
    });
    const surface =
      route.type === "welcome"
        ? $("welcome")
        : route.type === "day"
          ? $("day-window")
          : route.type === "bonus"
            ? $("bonus")
            : null;
    adventSnow.setPresentation(
      prefs.motion ? "still" : prefs.light ? "light" : "normal",
    );
    adventSnow.setSceneSnow(prefs.snow);
    adventSnow.setSurface(
      surface && (prefs.snow || route.type === "welcome")
        ? route.type === "day"
          ? "day"
          : route.type === "welcome"
            ? "welcome-scene"
            : route.type
        : null,
      surface || $("welcome"),
    );
    if (!visible || prefs.motion) adventSnow.pause();
    AdventMedia.configure({
      active: visible && route.type !== "day" && route.type !== "welcome" && !(busy && route.type==="room"),
      purrActive: visible && route.type === "room",
      sound: prefs.sound,
    });
    if (!visible || route.type !== "day") AdventActivities.pause();
    else AdventActivities.resume();
  }
  function focus(node) {
    if (
      !portrait &&
      node?.isConnected &&
      node.getClientRects().length &&
      !node.closest("[hidden]")
    )
      node.focus({ preventScroll: true });
  }
  function notice() {
    const status = AdventState.status();
    // У дней1/4 предупреждение находится внутри согласованного окна задания.
    $("storage-notice").hidden =
      !status.notice ||
      (route.type === "day" &&
        ["reindeer-run", "facts", "films", "salad"].includes(route.id));
    $("storage-notice").textContent = status.notice;
  }
  // Раздельная геометрия сцены и UI. Поворот не создаёт экран заново.
  function layout() {
    const bounds = $("app").getBoundingClientRect();
    document.documentElement.dataset.profile =
      bounds.width <= 1200 || bounds.height <= 680 ? "mobile" : "desktop";
    const previous = portrait;
    portrait = false;
    if (portrait && !previous)
      rotationFocus = document.activeElement.closest?.("#app")
        ? document.activeElement
        : lastAppFocus;
    $("orientation").hidden = !portrait;
    $("app").inert = portrait;
    if (portrait && !previous) $("orientation").focus({ preventScroll: true });
    AdventRoom.fit();
    if (!portrait && previous)
      focus(
        rotationFocus?.isConnected
          ? rotationFocus
          : AdventWindows.panel() || $("room-view"),
      );
    effects();
  }
  // Tab и ввод с экранной клавиатуры показывают весь элемент в текущем окне.
  function revealControl(target){
    if(!target?.isConnected || !target.matches('button,input,select,a[href],[tabindex="0"]'))return;
    const b=target.getBoundingClientRect();
    let pane=target.parentElement;
    while(pane&&pane!==document.body){
      if(getComputedStyle(pane).overflowY==='auto'&&pane.scrollHeight>pane.clientHeight){
        const r=pane.getBoundingClientRect();
        const sticky=pane.querySelector('.d8-question-header,.d10-preview-space');
        const edge=sticky&&!sticky.contains(target)&&getComputedStyle(sticky).position==='sticky'&&sticky.compareDocumentPosition(target)&Node.DOCUMENT_POSITION_FOLLOWING
          ?Math.max(r.top,sticky.getBoundingClientRect().bottom):r.top;
        if(b.top<edge+4||b.bottom>r.bottom-4)
          pane.scrollTop+=b.top<edge+4?b.top-edge-8:b.bottom-r.bottom+8;
        return;
      }
      pane=pane.parentElement;
    }
  }
  document.addEventListener('focusin',e=>requestAnimationFrame(()=>revealControl(e.target)));
  addEventListener('resize',()=>requestAnimationFrame(()=>revealControl(document.activeElement)));
  function render(initialFocus = true) {
    document.body.classList.toggle("welcome-is-open", route.type === "welcome");
    const small = ["clue", "locked", "ready"].includes(route.type),
      room = ["room", "sequence"].includes(route.type) || small;
    $("intro-view").hidden = route.type !== "welcome";
    $("room-view").hidden = !room;
    $("room-view").inert = small || route.type === "sequence";
    $("room-view").classList.toggle("blurred", small);
    $("shade").hidden = !small;
    $("day-street").hidden = !["day", "findings", "settings", "bonus"].includes(
      route.type,
    );
    const panel = AdventWindows.show(route);
    if(initialFocus&&panel)panel.scrollTop=0;
    if (route.type === "findings")
      AdventFindings.render((day, button) => openDay(day, button, false));
    if (route.type === "day") {
      $("day-window").scrollTop=0;
      const day = AdventDays.find((d) => d.id === route.id);
      $("day-title").textContent = GIFT_STATE_ITEMS[day.gift - 1].title;
      AdventActivities.open(day, {
        day,
        root: $("activity-root"),
        services: { state: AdventState, media: AdventMedia },
        ...(day.id === "salad" ? { entry: route.entry || "room" } : {}),
        close,
      });
    } else AdventActivities.close();
    layout();
    notice();
    const initialTarget =
      panel || (route.type === "welcome" ? $("welcome") : $("room-view"));
    if (initialFocus) focus(initialTarget);
    window.AdventSCORM?.route(trail.slice(0, trailIndex + 1).map(item => item.route));
  }
  function navigate(next, trigger) {
    // Новое действие заменяет только будущую ветку; Back сам историю не удаляет.
    trail.length = trailIndex + 1;
    trail.push({ route: next, trigger });
    trailIndex = trail.length - 1;
    route = next;
    history.pushState({ advent: true, depth: trailIndex }, "", location.href);
    render();
  }
  // Возврат сохраняет исходный предмет/карточку, а не назначает фокус крестику.
  function close() {
    if (trailIndex > 0) history.back();
  }
  addEventListener("popstate", (event) => {
    if (!event.state?.advent) return;
    const oldIndex = trailIndex,
      old = trail[oldIndex],
      depth = Math.max(0, Math.min(event.state.depth, trail.length - 1));
    trailIndex = depth;
    route = trail[trailIndex].route;
    const forward = depth > oldIndex;
    render(forward);
    // При Forward открывается новое окно с фокусом контейнера.
    if (forward) return;
    let target = old?.trigger;
    // После нового запуска восстанавливаем источник по смысловому id, без хранения DOM.
    if (!target && window.AdventSCORM?.active()) {
      if (old?.route.type === 'day') {
        const day = AdventDays.find(day => day.id === old.route.id);
        target = route.type === 'findings'
          ? document.querySelector('[data-day-id="' + day?.id + '"]')
          : day && AdventRoom.button('gift-' + day.number);
      } else if (['findings','settings'].includes(old?.route.type)) target = AdventRoom.button(old.route.type === 'findings' ? 'book' : 'settings');
      else if (old?.route.type === 'welcome' && route.type === 'settings') target = document.getElementById('welcome-again');
    }
    if (!target?.isConnected && target?.dataset.dayId)
      target = document.querySelector(
        `[data-day-id="${target.dataset.dayId}"]`,
      );
    if (!target?.getClientRects().length || target?.hidden)
      target =
        AdventWindows.panel() || AdventRoom.button("chest") || $("room-view");
    focus(target);
  });
  // Первое получение: копия летит к книге, единственная находка добавляется один раз.
  // Только выбранный день. Используем время полёта подарка, не перебирая все игры.
  const warmed=new Map();
  function warmDay(number){
    const phone=innerWidth<=1200||innerHeight<=680;
    const images=[];
    if(number===10)Day10Review.warm();
    if(number===2){
      const px=(innerWidth-(phone?32:48))*devicePixelRatio;
      const width=[960,1600,2560,3840].find(v=>v>=px)||3840;
      images.push("assets/images/day-02/optimized/cover-"+(phone?"compact-":"")+width+".webp");
    }
    if(number===3)images.push(RoomMedia.sceneFile(Day03GalleryData.items[0].file));
    if(number===5)images.push(RoomMedia.sceneFile("assets/images/day-05/snowflakes-background.webp"));
    if(number===6)images.push(phone||innerWidth<=1400?RoomMedia.sceneFile("assets/images/day-06/cover-phone.jpg"):"assets/images/day-06/cover.jpg");
    if(number===7)for(const art of [...Object.values(Day07Art),...Object.values(Day07Decor)])images.push(RoomMedia.sceneFile(art.file));
    if(number===8)images.push(RoomMedia.sceneFile("assets/images/day-08/scenes/cover-scene.webp"));
    if(number===9)images.push(phone?RoomMedia.sceneFile("assets/images/day-09/cover-phone.jpg"):"assets/images/day-09/cover.jpg",RoomMedia.sceneFile("assets/images/day-09/vinyl.webp"));
    for(const file of images){
      if(!file || warmed.has(file))continue;
      const img=new Image();
      img.decoding="async";img.onerror=()=>warmed.delete(file);
      img.src=file;warmed.set(file,img);
    }
  }
  async function openDay(day, button, fromRoom = true) {
    if (busy) return;
    busy = true;
    AdventMedia.pause();
    if (day.number === 1) ReindeerGame.preload(2).catch(()=>{});
    else if (!RoomMedia.modest()) warmDay(day.number);
    const first = !AdventState.get().collectedIds.includes(day.id);
    if (fromRoom && first && !effective().motion) await AdventRoom.fly(day);
    AdventState.collect(day.id);
    busy = false;
    const next = { type: "day", id: day.id };
    if (day.id === "salad")
      next.entry =
        button?.dataset.dayId === day.id
          ? "findings"
          : fromRoom
            ? "room"
            : "direct";
    navigate(next, button);
  }
  function clue(clue, button) {
    if (busy || !AdventState.clue(clue.id)) return;
    AdventRoom.hideClue(clue);
    navigate(
      {
        type: "clue",
        clueId: clue.id,
        count: AdventState.get().foundClueIds.length,
      },
      button,
    );
  }
  function chest(button) {
    if (busy) return;
    const state = AdventState.get();
    navigate(
      {
        type: state.chestOpened
          ? "bonus"
          : state.foundClueIds.length === 5
            ? "ready"
            : "locked",
      },
      button,
    );
  }
  async function unlock() {
    if (busy || AdventState.get().foundClueIds.length !== 5) return;
    busy = true;
    const entry = trail[trailIndex];
    route = { type: "sequence" };
    entry.route = route;
    render(false);
    await AdventRoom.openChest();
    AdventState.chest();
    busy = false;
    entry.route = { type: "bonus" };
    entry.trigger = AdventRoom.button("chest");
    if (trail[trailIndex] === entry) {
      route = entry.route;
      render();
    }
  }
  AdventRoom.init({
    gift: openDay,
    clue,
    chest,
    findings: (button) => navigate({ type: "findings" }, button),
    settings: (button) => navigate({ type: "settings" }, button),
  });
  AdventWindows.init({
    close,
    chest: unlock,
    setting(name, value) {
      AdventState.setting(name, value);
      if (name === "light") RoomMedia.resize();
      AdventWindows.updateSettings();
      effects();
    },
    welcome() {
      navigate({ type: "welcome" }, $("welcome-again"));
    },
  });
  const welcomeEnterMarkup = $("enter").innerHTML;
  $("enter").addEventListener("click", async () => {
    if (effective().sound) RoomSound.unlock();
    const button = $("enter");
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    const load = type => parent.postMessage({channel:"advent-viewport-v125",type},"*");
    const delay=setTimeout(()=>load("enter-room"),160);
    try { await AdventRoomArt.prepare(); }
    catch {
      clearTimeout(delay);load("room-failed");
      button.disabled = false;
      button.removeAttribute("aria-busy");
      button.textContent = "Попробовать ещё раз";
      button.setAttribute("aria-label", "Не удалось загрузить комнату. Попробовать ещё раз");
      return;
    }
    button.disabled = false;
    button.removeAttribute("aria-busy");
    clearTimeout(delay);load("room-ready");
    button.innerHTML = welcomeEnterMarkup;
    button.removeAttribute("aria-label");
    AdventState.enter();
    route = { type: "room" };
    // Повтор приветствия не обрывает существующие переходы настроек и браузера.
    trail[trailIndex] = { route, trigger: null };
    history.replaceState(
      { advent: true, depth: trailIndex },
      "",
      location.href,
    );
    render();
  });
  addEventListener("message", e=>{
    if(e.source===parent&&e.data?.channel==="advent-viewport-v125"&&e.data.type==="room-retry"&&route.type==="welcome") $("enter").click();
  });
  // Escape, Tab и Shift+Tab принадлежат текущему окну.
  document.addEventListener("keydown", (event) => {
    if (portrait) return;
    if (event.key === "Escape" && AdventWindows.panel()) {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "Tab" && AdventWindows.panel()) {
      const controls = AdventWindows.controls(),
        index = controls.indexOf(document.activeElement);
      if (!controls.length) return;
      event.preventDefault();
      const next =
        index < 0
          ? event.shiftKey
            ? controls.length - 1
            : 0
          : (index + (event.shiftKey ? -1 : 1) + controls.length) %
            controls.length;
      controls[next].focus({ preventScroll: true });
    }
  });
  // После запрета автозвука браузером повторяем запуск при действии пользователя.
  document.addEventListener(
    "click",
    (event) => {
      // Пластинка сама отличает повтор запуска от команды остановки.
      if (
        event.isTrusted &&
        !event.target.closest?.('[data-room-action="record"]')
      )
        AdventMedia.unlock();
    },
    true,
  );
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        event.isTrusted &&
        !event.repeat &&
        ["Enter", " "].includes(event.key) &&
        !event.target.closest?.('[data-room-action="record"]')
      )
        AdventMedia.unlock();
    },
    true,
  );
  AdventState.subscribe(notice);
  addEventListener("advent:scorm-status", notice);
  addEventListener("advent:audio-error", (event) => {
    $("announcer").textContent =
      event.detail.kind === "music"
        ? "Не получилось включить музыку. Попробуйте нажать на пластинку ещё раз."
        : "Не получилось воспроизвести мурлыканье. Попробуйте нажать на кота ещё раз.";
  });
  systemMotion.addEventListener("change", () => {
    AdventWindows.updateSettings();
    effects();
  });
  addEventListener("resize", layout);
  visualViewport?.addEventListener("resize", layout);
  document.addEventListener("visibilitychange", effects);
  trail = [{ route, trigger: null }];
  trailIndex = 0;
  history.replaceState({ advent: true, depth: 0 }, "", location.href);
  // Восстановление цепочки экранов сохраняет работу крестика и браузерного Back.
  const savedRoutes = window.AdventSCORM?.routes();
  if (savedRoutes?.length) {
    trail = savedRoutes.map(route => ({ route, trigger: null }));
    trailIndex = 0;
    history.replaceState({ advent: true, depth: 0 }, "", location.href);
    for (let depth = 1; depth < trail.length; depth++)
      history.pushState({ advent: true, depth }, "", location.href);
    trailIndex = trail.length - 1;
    route = trail[trailIndex].route;
  }
  render();
  if(query.has("review") && query.has("previewDay")){
    const requested=AdventDays.find(day=>day.number===Number(query.get("previewDay")));
    if(requested)openDay(requested,$("room-view"),false);
  }
  // Прямая ссылка дня6 использует ту же оболочку, находку и сохранённую попытку.
  if (query.get("day") === "films") {
    openDay(
      AdventDays.find((day) => day.id === "films"),
      $("room-view"),
      false,
    );
  }
  if (query.get("day") === "salad") {
    openDay(
      AdventDays.find((day) => day.id === "salad"),
      $("room-view"),
      false,
    );
  }
  window.AdventApp = {
    snapshot: () => ({
      route: structuredClone(route),
      portrait,
      busy,
      depth: trailIndex,
      state: AdventState.get(),
      motion: AdventRoomMotion.snapshot(),
      snow: adventSnow.snapshot(),
    }),
    close,
  };
  // Приветствие не ждёт сцену; прямой вход в комнату показывает её только целиком готовой.
  window.AdventInitialReady = route.type !== "welcome" ? AdventRoomArt.prepare() : Promise.resolve();
  window.AdventInitialReady.then(() => AdventMedia.allowMusic()).catch(() => {});
  const cacheReady = () => parent.postMessage({channel: "advent-viewport-v125", type: "cache-ready"}, "*");
  if (route.type === "welcome") setTimeout(() => AdventRoomArt.prepare(0).then(cacheReady).catch(() => {}), 300);
  else window.AdventInitialReady.then(cacheReady).catch(() => {});
  // Первый жест по окошку начинает подготовку дня1 до второго нажатия на подарок.
  for (const type of ["pointerdown", "keydown"])
    $("room-controls").addEventListener(type, event => {
      if (RoomMedia.modest() || (type === "keydown" && !["Enter", " "].includes(event.key))) return;
      if (["door-1", "gift-1"].includes(event.target.closest("[data-room-action]")?.dataset.roomAction))
        ReindeerGame.preload(1).catch(() => {});
    });
})();
