"use strict";
// Синхронное DEFLATE-сжатие UTF-8: сохранение работает и при закрытии вкладки.
window.AdventSCORMCodec = (() => {
  const encodeText = new TextEncoder(), decodeText = new TextDecoder("utf-8", { fatal: true });
  function checksum(text) {
    let hash = 2166136261;
    for (const byte of encodeText.encode(text)) hash = Math.imul(hash ^ byte, 16777619);
    return (hash >>> 0).toString(36);
  }
  function encode(value) {
    const text = JSON.stringify(value);
    const bytes = fflate.deflateSync(encodeText.encode(text), { level: 9 });
    return "WA2." + checksum(text) + "." + btoa(String.fromCharCode(...bytes));
  }
  function decode(data) {
    const parts = data.split(".");
    if (parts.length !== 3 || !["WA1", "WA2"].includes(parts[0]) || data.length > 4096) throw Error("Неизвестное сохранение SCORM");
    if (parts[0] === "WA2") {
      const bytes = fflate.inflateSync(Uint8Array.from(atob(parts[2]), char => char.charCodeAt(0)));
      if (bytes.length > 131072) throw Error("Превышен объём сохранения");
      const text = decodeText.decode(bytes);
      if (checksum(text) !== parts[1]) throw Error("Нарушена целостность сохранения SCORM");
      const value = JSON.parse(text);
      if (value?.v !== 1 || !Array.isArray(value.s)) throw Error("Неизвестная версия сохранения");
      return value;
    }
    // Совместимость с пробными сохранениями этой версии до приёмки упаковки.
    const input = atob(parts[2]);
    let dict = [], next = 257, previous = "", bits = 0, count = 0, output = "";
    for (const char of input) {
      bits = (bits << 8) | char.charCodeAt(0); count += 8;
      if (count < 12) continue;
      count -= 12; const code = (bits >>> count) & 4095; bits &= (1 << count) - 1;
      if (code === 256) { dict = []; next = 257; previous = ""; continue; }
      const entry = code < 256 ? String.fromCharCode(code) : dict[code] ?? (code === next && previous ? previous + previous[0] : null);
      if (entry === null) throw Error("Повреждённое сохранение SCORM");
      output += entry;
      if (output.length > 131072) throw Error("Превышен объём сохранения");
      if (previous && next < 4096) dict[next++] = previous + entry[0];
      previous = entry;
    }
    const text = decodeText.decode(Uint8Array.from(output, c => c.charCodeAt(0)));
    if (checksum(text) !== parts[1]) throw Error("Нарушена целостность сохранения SCORM");
    const value = JSON.parse(text);
    if (value?.v !== 1 || !Array.isArray(value.s)) throw Error("Неизвестная версия сохранения");
    return value;
  }
  return { encode, decode };
})();
