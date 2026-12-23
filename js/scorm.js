"use strict";
// SCORM 1.2 поверх прежнего приложения: оформление и правила дней не меняются.
(() => {
  // Предпросмотр не меняет находки пользователя в основной копии.
  const localPrefix = new URLSearchParams(location.search).has("review") ? "advent138.review." : "advent138.";
  const keys = ["winter-advent.state", "winter-advent.day04", "winter-advent.day06", "winter-advent.day08", "winter-advent.day09", "winter-advent.reindeer-run.rules-3"];
  const started = performance.now(), memory = new Map();
  let api = null, initialized = false, finished = false, blocked = false;
  let restored = null, currentRoutes = [], attached = false, error = "", timer = null;
  let completed = false, lastData = "", lastStatus = "", commitCount = 0, maxLength = 0;
  // Проверяем родителей, затем окно запуска; чужой origin не вызывает падения.
  function search(start) {
    let win = start;
    for (let i = 0; win && i < 100; i++) {
      try { if (win.API && typeof win.API.LMSInitialize === "function") return win.API; }
      catch { return null; }
      try { if (win.parent === win) break; win = win.parent; } catch { break; }
    }
    return null;
  }
  api = search(window);
  if (!api) { try { api = search(window.opener); } catch {} }
  if (!api) { try { api = search(window.top.opener); } catch {} }
  function call(method, ...args) {
    try { return api[method](...args); } catch { return "false"; }
  }
  const truth = result => String(result).toLowerCase() === "true";
  const get = name => {
    const value = call("LMSGetValue", name);
    return value === "false" || value == null ? "" : String(value);
  };
  function fail(message) {
    error = message;
    window.dispatchEvent(new Event("advent:scorm-status"));
    console.warn("SCORM 1.2:", message);
  }
  if (api) {
    initialized = truth(call("LMSInitialize", ""));
    if (initialized) {
      const data = get("cmi.suspend_data");
      lastStatus = get("cmi.core.lesson_status");
      completed = ["completed", "passed"].includes(lastStatus);
      if (data) {
        try {
          restored = AdventSCORMCodec.decode(data);
          restored.s.forEach((value, index) => { if (value != null && keys[index]) memory.set(keys[index], JSON.stringify(value)); });
        } catch {
          blocked = true;
          fail("Не получилось восстановить сохранение на площадке. Прежняя запись не перезаписывается.");
        }
      }
    } else fail("Площадка не подключила сохранение SCORM. Прогресс этого запуска может не сохраниться.");
  }
  // В LMS хранилище принадлежит этой попытке, а не общему браузерному origin.
  // Вне LMS сохраняется прежняя работа через file:// и localStorage.
  window.AdventStorage = api ? {
    getItem: key => memory.get(key) ?? null,
    setItem(key, value) { memory.set(key, String(value)); schedule(); },
    removeItem(key) { memory.delete(key); schedule(); },
  } : {
    getItem: key => localStorage.getItem(localPrefix + key),
    setItem: (key, value) => localStorage.setItem(localPrefix + key, value),
    removeItem: key => localStorage.removeItem(localPrefix + key),
  };
  function cleanRoute(route) {
    if (!route || typeof route !== "object") return null;
    if (["welcome", "room", "settings", "findings", "locked", "ready", "bonus"].includes(route.type)) return { type: route.type };
    if (route.type === "sequence") return { type: "ready" };
    if (route.type === "day" && window.AdventDays?.some(day => day.id === route.id))
      return { type: "day", id: route.id, ...(route.entry ? { entry: route.entry } : {}) };
    if (route.type === "clue" && window.ChestReviewData?.clues.some(clue => clue.id === route.clueId))
      return { type: "clue", clueId: route.clueId, count: Math.max(1, Math.min(5, Number(route.count) || 1)) };
    return null;
  }
  function routes() {
    const list = (restored?.b || []).map(cleanRoute).filter(Boolean);
    if (!list.length) return null;
    if (list[0].type !== "room" && list[0].type !== "welcome") list.unshift({ type: "room" });
    return list;
  }
  function snapshot() {
    const stores = keys.map(key => {
      try { return JSON.parse(memory.get(key) || "null"); } catch { return null; }
    });
    return { v: 1, s: stores, b: currentRoutes, a: window.AdventActivities?.scormSnapshot() || {} };
  }
  function sessionTime() {
    const ticks = Math.min(3599999999, Math.floor((performance.now() - started) / 10));
    return String(Math.floor(ticks / 360000)).padStart(4, "0") + ":" +
      String(Math.floor(ticks / 6000) % 60).padStart(2, "0") + ":" +
      String(Math.floor(ticks / 100) % 60).padStart(2, "0") + "." + String(ticks % 100).padStart(2, "0");
  }
  function flush(force = false) {
    clearTimeout(timer); timer = null;
    if (!initialized || finished || blocked || !attached) return false;
    const state = snapshot();
    const found = new Set(state.s[0]?.collectedIds || []);
    completed ||= window.AdventDays?.length === 10 && AdventDays.every(day => found.has(day.id));
    const status = completed ? "completed" : "incomplete";
    let data;
    try {
      data = AdventSCORMCodec.encode(state); maxLength = Math.max(maxLength, data.length);
      if (data.length > 4096) throw Error("Слишком большое сохранение");
    } catch {
      fail("Не получилось подготовить сохранение SCORM. Предыдущая запись на площадке сохранена.");
      return false;
    }
    if (!force && data === lastData && status === lastStatus && !error) return true;
    const route = currentRoutes.at(-1) || { type: "room" };
    const values = {
      "cmi.suspend_data": data,
      "cmi.core.lesson_location": route.type === "day" ? "day/" + route.id : route.type,
      "cmi.core.lesson_status": status,
      "cmi.core.exit": "suspend",
      "cmi.core.session_time": sessionTime(),
    };
    let okay = true;
    for (const [name, value] of Object.entries(values)) if (!truth(call("LMSSetValue", name, value))) okay = false;
    if (!truth(call("LMSCommit", ""))) okay = false;
    if (!okay) {
      fail("Площадка не подтвердила сохранение прогресса. Попробуйте оставить окно открытым до восстановления связи.");
      return false;
    }
    lastData = data; lastStatus = status; commitCount++;
    if (error) { error = ""; window.dispatchEvent(new Event("advent:scorm-status")); }
    return true;
  }
  function schedule() {
    if (initialized && attached && !finished) { clearTimeout(timer); timer = setTimeout(() => flush(), 180); }
  }
  function pauseAndSave() {
    if (!initialized || finished) return;
    window.AdventActivities?.pause();
    flush(true);
  }
  function finish() {
    if (!initialized || finished) return;
    window.AdventActivities?.pause();
    // При отказе Commit не закрываем API: следующий lifecycle-вызов может повторить запись.
    if (flush(true)) finished = truth(call("LMSFinish", ""));
  }
  window.AdventSCORM = {
    active: () => initialized,
    notice: () => error,
    routes,
    activity: key => restored?.a?.[key],
    route(value) {
      currentRoutes = value.map(cleanRoute).filter(Boolean).slice(-8);
      attached = true; schedule();
    },
    changed: schedule,
    flush, finish,
    status: () => ({ initialized, finished, blocked, completed, error, commitCount, maxLength, dataLength: lastData.length }),
  };
  if (initialized) {
    document.addEventListener("click", schedule);
    document.addEventListener("input", schedule);
    document.addEventListener("change", schedule);
    document.addEventListener("keydown", schedule);
    document.addEventListener("visibilitychange", () => { if (document.hidden) pauseAndSave(); else schedule(); });
    addEventListener("beforeunload", finish);
    addEventListener("pagehide", event => { if (event.persisted) pauseAndSave(); else finish(); });
    addEventListener("pageshow", event => {
      if (event.persisted && finished) {
        initialized = truth(call("LMSInitialize", ""));
        finished = !initialized;
        if (initialized) flush(true);
      }
    });
    setInterval(() => flush(), 5000);
  }
})();
