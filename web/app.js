/* aGoldenCapture: the app's page (Windows and Linux).
 * Windows: the app around it (window.native.cap) takes the screenshots and recordings; this page shows them, edits
 * them. */
"use strict";
const DESK = !!(window.native && window.native.cap);
const cap = (name, args) => DESK ? window.native.cap(name, args || {}) : Promise.reject(new Error("Needs Windows."));      // on the phone: refused, never thrown (12-19: a start-up call stopped the phone page since 12-17)
// Everything on this computer: nothing is uploaded and there's no sign-in; Record GIF and the video / GIF editor work
// here (desktop/media-engine.js, Settings → Tools); ✨ Claude only with your own key, when switched on.
const LOCAL = !!(window.APPCFG && APPCFG.local && DESK && window.native.media);
const KIND = { image: "Pictures", video: "Videos", gif: "GIFs", text: "Text", draft: "Drafts" };
const ACTIONS = [
  ["region", "⛶", "Region", "Drag an area, or click a window"], ["fixed", "⬚", "Set region", "The same area every time, no dragging"], ["window", "🗔", "Active window", "The window you're using"], ["full", "🖥️", "Full screen", "The monitor the mouse is on"], ["scroll", "📃", "Scrolling capture", "Scrolls an area by itself into one tall picture"],
  ["record", "⏺", "Record video", "MP4 of an area or the screen"], ["gif", "🎞️", "Record GIF", "Made on this computer"], ["color", "🎨", "Pick a colour", "Copies its code"],
  ["ocr", "🔤", "Text from screen", "Copies the text in an area"], ["qr", "▣", "Read a QR code", "Copies what it says"],
];
let ST = null, tab = "cap", hist = { kind: "", items: [], total: 0, sort: "date", dir: "desc" }, ups = { kind: "", items: [], total: 0, sort: "date", dir: "desc" }, latest = [], editing = null;

const ago = (t) => { const s = (Date.now() - t) / 1000; if (s < 90) return "just now"; if (s < 3600) return Math.floor(s / 60) + " min ago"; if (s < 86400) return Math.floor(s / 3600) + " h ago"; if (s < 86400 * 7) return Math.floor(s / 86400) + " d ago"; return new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); };
let toastT; function toast(m, bad, ms) { const t = $("toast"); t.hidden = false; t.textContent = m; t.className = "show" + (bad ? " bad" : ""); clearTimeout(toastT); toastT = setTimeout(() => (t.className = ""), ms || (bad ? 6000 : 3200)); }
const plain = (e) => String((e && e.message) || e).replace(/^Error invoking remote method '[^']+': (Error: )?/, "");
async function copyText(text) {
  try { if (DESK) await cap("copyText", { text }); else if (window.AndroidNative && window.AndroidNative.copyText) window.AndroidNative.copyText(text); else await navigator.clipboard.writeText(text); return true; } catch (e) { return false; }
}

/* "Made with" line (owner 12-06): pictures and texts made to share can carry a small line saying which app made them, with
   its public page. Chosen before sharing with the "Add a 'Made with' link" tick box beside the share buttons (remembered).
   Your copy: ticked at first; public copies: not ticked (MADE_DEFAULT false). */
const MADE = { app: "aGoldenCapture", link: "github.com/SirGoldenTaco/agoldencapture-public" }, MADE_DEFAULT = false;
const madeOn = () => { try { const v = localStorage.getItem("agMadeWith"); return v == null ? MADE_DEFAULT : v === "1"; } catch (e) { return MADE_DEFAULT; } };
const madeSet = (on) => { try { localStorage.setItem("agMadeWith", on ? "1" : "0"); } catch (e) {}
  for (const id of ["sMadeWith"]) { const i = document.getElementById(id); if (i) i.checked = on; }
  const bx = document.querySelector("#agMadeBox input"); if (bx) bx.checked = on; };      // Settings → Sharing and the tick box stay the same
const madeLine = () => "Made with " + MADE.app + " · " + MADE.link;
/* the line on a small plate in the bottom-right corner of a picture, in the app's own look */
async function madeStamp(blob, type) {
  if (!madeOn() || !blob || (blob.type && !/^image\/(png|jpeg|webp)$/.test(blob.type))) return blob;   // pictures only (an animated GIF or a video is left as it is)
  const bm = await createImageBitmap(blob), c = document.createElement("canvas"); c.width = bm.width; c.height = bm.height;
  const g = c.getContext("2d"); g.drawImage(bm, 0, 0);
  // In the app's own look (owner 12-09): a dark plate with a gold edge, the app's icon, its name in white and gold as in the
  // top bar, then the link, dimmer.
  const m = /^a(Golden)(.*)$/.exec(MADE.app), GOLD = "#e3b341", F = "system-ui,'Segoe UI',Roboto,sans-serif";
  const parts = (fs) => [["Made with ", "500 " + fs + "px " + F, "rgba(255,255,255,.78)"]].concat(m ? [["a", "800 " + fs + "px " + F, "#fff"], [m[1], "800 " + fs + "px " + F, GOLD], [m[2], "800 " + fs + "px " + F, "#fff"]] : [[MADE.app, "800 " + fs + "px " + F, "#fff"]], [["  ·  ", "500 " + fs + "px " + F, "rgba(227,179,65,.75)"], [MADE.link, "500 " + Math.round(fs * 0.92) + "px " + F, "rgba(255,255,255,.72)"]]);
  let fs = Math.max(10, Math.round(Math.min(c.width, c.height) * 0.024)), P, w;
  const set = () => { P = parts(fs); w = 0; for (const p of P) { g.font = p[1]; p[3] = g.measureText(p[0]).width; w += p[3]; } };
  set(); while (w + fs * 4 > c.width && fs > 7) { fs--; set(); }
  // the app's icon from the top bar when the page has one; else a small gold-edged tile
  let ic = null; try { const el = document.querySelector("#agname img, #agname svg"); if (el) { const src = el.tagName === "IMG" ? el.src : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(el)); const im = new Image(); im.src = src; await im.decode(); ic = im; } } catch (e) { ic = null; }
  const pad = Math.round(fs * 0.55), isz = Math.round(fs * 1.35), gap = Math.round(fs * 0.45), h = isz + pad * 2, W = pad + isz + gap + w + pad * 1.4, mrg = Math.round(fs * 0.7);
  const x = c.width - W - mrg, y = c.height - h - mrg, r = Math.round(h * 0.28);
  const rr = (X, Y, Wd, Ht, R) => { g.beginPath(); g.moveTo(X + R, Y); g.arcTo(X + Wd, Y, X + Wd, Y + Ht, R); g.arcTo(X + Wd, Y + Ht, X, Y + Ht, R); g.arcTo(X, Y + Ht, X, Y, R); g.arcTo(X, Y, X + Wd, Y, R); g.closePath(); };
  rr(x, y, W, h, r); g.fillStyle = "rgba(12,13,16,.86)"; g.fill(); g.lineWidth = Math.max(1, fs / 12); g.strokeStyle = "rgba(227,179,65,.85)"; g.stroke();
  const ix = x + pad, iy = y + pad;
  if (ic) { try { g.drawImage(ic, ix, iy, isz, isz); } catch (e) { ic = null; } }
  if (!ic) { rr(ix, iy, isz, isz, isz * 0.24); g.fillStyle = "#1a150c"; g.fill(); g.lineWidth = Math.max(1, fs / 10); g.strokeStyle = GOLD; g.stroke(); g.fillStyle = GOLD; g.font = "800 " + Math.round(isz * 0.62) + "px " + F; g.textBaseline = "middle"; g.textAlign = "center"; g.fillText("a", ix + isz / 2, iy + isz / 2 + 1); g.textAlign = "left"; }
  let tx = ix + isz + gap; g.textBaseline = "middle"; g.textAlign = "left";
  for (const p of P) { g.font = p[1]; g.fillStyle = p[2]; g.fillText(p[0], tx, y + h / 2 + 1); tx += p[3]; }
  const out = type || blob.type || "image/png";
  return await new Promise((r2) => c.toBlob((b) => r2(b || blob), out, 0.92));
}
/* the tick box, put after a row of share buttons */
function madeBox(after) {
  if (!after) return; const old = document.getElementById("agMadeBox"); if (old) old.remove();
  const l = document.createElement("label"); l.id = "agMadeBox"; l.title = "Adds \"" + madeLine() + "\" to what you save, copy or share";
  l.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--dim,#9aa1ad);cursor:pointer;user-select:none;margin:0 4px";
  l.innerHTML = '<input type="checkbox" style="accent-color:#e3b341;width:15px;height:15px;margin:0"> Add a "Made with" link';
  const i = l.querySelector("input"); i.checked = madeOn(); i.onchange = () => madeSet(i.checked);
  after.insertAdjacentElement("afterend", l);
}
/** Record GIF: the recording becomes a GIF on this computer. */
const makeGif = (it, opt) => makeGifHere(it, opt);
/** Before something that needs a tool starts: is it on this computer? If not, the pop-up (Go to Settings → Tools / Not
    now) and nothing starts. */
async function needs(feature, key, name) {
  let list = []; try { list = await window.native.tools(); } catch (e) { return true; }      // can't tell: the work says it itself
  const t = (list || []).find((x) => x.key === key);
  if (!t || t.path) return true;
  if (window.agNeedTool) await window.agNeedTool(feature, name || t.name || key, key); else toast(feature + " needs " + (name || key) + ": Settings → Tools.", true, 9000);
  return false;
}
/** On this computer: the recording becomes a GIF here (ffmpeg, and gifski when it's there). */
async function makeGifHere(it, opt) {
  if (!(await needs("Making the GIF", "ffmpeg", "ffmpeg"))) { toast("The recording is kept as a video.", false, 6000); return; }
  const off = window.native.onMediaProgress((pct, msg) => toast((msg || "Making the GIF…") + " " + pct + "%", false, 600000));
  try {
    toast("Making the GIF…", false, 600000);
    const r = await window.native.media({ type: "gif", id: it.id, name: it.name.replace(/^GIF-source/, "GIF"), fps: opt.fps, width: opt.width, removeId: it.id });
    if (!r || !r.ok) throw new Error((r && r.error) || "no answer");
    toast("GIF ready (" + fmtSize(r.item.size) + "). It's in your captures.", false, 7000);
    cap("notify", { title: "GIF ready", body: r.item.name, id: r.item.id });
 refresh();
  } catch (e) { toast("The GIF couldn't be made: " + plain(e) + " The recording is kept as a video.", true, 10000); }
  finally { off(); }
}

/* ------------------------------------------------------------------ video / GIF editor */
// Parts: cut the clip into parts (Split), remove the ones you don't want and put the rest in any order; they're
// stitched together in that order. Each part's start and end can be dragged. Then crop (free or a fixed shape), size, speed, reverse, sound, and MP4 or GIF out. The preview plays
// here; the edited copy is made on this computer (Settings → Tools) and added to your captures beside the
// original, which is never changed.
const V = { it: null, url: "", parts: [{ a: 0, b: 0 }], sel: 0, pi: 0, dur: 0, crop: null, asp: "0", fmt: "mp4" };
// V.a / V.b: the start and end of the selected part (the gold handles on the timeline)
Object.defineProperty(V, "a", { get: () => V.parts[V.sel].a, set: (x) => { V.parts[V.sel].a = x; } });
Object.defineProperty(V, "b", { get: () => V.parts[V.sel].b, set: (x) => { V.parts[V.sel].b = x; } });
const vWhole = () => { V.parts = [{ a: 0, b: V.dur }]; V.sel = 0; V.pi = 0; };
/** the part the time t is in: the selected one first, then the others in order (-1 in a cut-out gap) */
function partAt(t) {
  const p = V.parts[V.sel]; if (p && t >= p.a - 0.01 && t <= p.b + 0.01) return V.sel;
  return V.parts.findIndex((x) => t >= x.a - 0.01 && t <= x.b + 0.01);
}
const vTotal = () => V.parts.reduce((s, p) => s + Math.max(0, p.b - p.a), 0);
/* A GIF can't be played by a video element, so this small player shows it frame by frame on a canvas and behaves like one:
   currentTime, play(), pause(), playbackRate, and the same events. Trimming and the play head then work the same way. */
class GifPlayer extends EventTarget {
  constructor() { super(); Object.assign(this, { dec: null, starts: [], dur: 0, t: 0, paused: true, playbackRate: 1, raf: 0, last: 0, busy: false, want: -1, shown: -1 }); }
  get cv() { return $("vImg"); }
  get videoWidth() { return this.cv.width; } get videoHeight() { return this.cv.height; } get clientWidth() { return this.cv.clientWidth; }
  get currentTime() { return this.t; }
  set currentTime(v) { this.t = Math.max(0, Math.min(this.dur, v)); this.show(); this.dispatchEvent(new Event("timeupdate")); }
  frameAt(t) { let lo = 0, hi = this.starts.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (this.starts[m] <= t) lo = m; else hi = m - 1; } return lo; }
  async show() {
    if (!this.dec) return;
    this.want = this.frameAt(this.t); if (this.busy) return; this.busy = true;
    while (this.want !== this.shown) {
      const k = this.want;
      try { const r = await this.dec.decode({ frameIndex: k }); this.cv.getContext("2d").drawImage(r.image, 0, 0); r.image.close(); this.shown = k; } catch (e) { break; }
    }
    this.busy = false;
  }
  async open(blob) {
    this.close();
    const dec = new ImageDecoder({ data: blob.stream(), type: "image/gif" }); await dec.tracks.ready; await dec.completed;
    const n = dec.tracks.selectedTrack.frameCount; let t = 0; const starts = [];
    for (let i = 0; i < n; i++) { const r = await dec.decode({ frameIndex: i }); if (!i) { this.cv.width = r.image.displayWidth; this.cv.height = r.image.displayHeight; } starts.push(t); t += (r.image.duration || 100000) / 1e6; r.image.close(); }
    this.dec = dec; this.starts = starts; this.dur = t || 1; this.t = 0; this.shown = -1; await this.show();
  }
  play() {
    if (!this.paused) return Promise.resolve();
    this.paused = false; this.last = performance.now();
    const tick = (now) => {
      if (this.paused) return;
      this.t += ((now - this.last) / 1000) * this.playbackRate; this.last = now;
      if (this.t >= this.dur) this.t = 0;
      this.show(); this.dispatchEvent(new Event("timeupdate")); this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick); this.dispatchEvent(new Event("play")); return Promise.resolve();
  }
  pause() { if (this.paused) return; this.paused = true; cancelAnimationFrame(this.raf); this.dispatchEvent(new Event("pause")); }
  close() { this.pause(); try { if (this.dec) this.dec.close(); } catch (e) { } this.dec = null; this.starts = []; this.shown = -1; }
}
const GP = new GifPlayer();
const isGif = () => !!(V.it && V.it.kind === "gif");
const vv = () => (isGif() ? GP : $("vVid"));
/* the picture shown (the video, or the GIF's canvas): its own size and its size on screen */
const vMedia = () => (isGif() ? $("vImg") : $("vVid"));
const vW0 = () => vv().videoWidth, vH0 = () => vv().videoHeight;
const tfmt = (s) => { s = Math.max(0, s || 0); return Math.floor(s / 60) + ":" + (s % 60).toFixed(1).padStart(4, "0"); };
async function openVideoEditor(id, draft) {
  if (DESK && !EDWIN && !(ST && ST.settings && ST.settings.editorWindow === false)) { try { await cap("editWindow", { id, draft: draft ? draft.id : undefined }); } catch (e) { toast(plain(e), true); } return; }
  V.draftId = null;
  try {
    const it = (await cap("item", { id })).item; if (!it) throw new Error("That file is gone.");
    toast("Opening…", false, 60000);
    const blob = await (await fetch("cap://local/" + id)).blob();
    $("toast").className = "";                          // "Opening…" goes away (the box itself must stay usable: every later message uses it)
    if (V.url) URL.revokeObjectURL(V.url);
    V.it = it; V.url = URL.createObjectURL(blob); V.crop = null; V.asp = "0";
    V.fmt = it.kind === "gif" ? "gif" : "mp4";
    $("vEdit").hidden = false; document.body.style.overflow = "hidden";
    const v = vv(), im = $("vImg");
    $("vVid").hidden = isGif(); im.hidden = !isGif();
    if (isGif()) {
      try { await GP.open(blob); } catch (e) { throw new Error("That GIF couldn't be read."); }
      V.dur = GP.dur; vWhole();
      $("vMute").checked = false; $("vRev").checked = false; $("vSpd").value = "1"; $("vW").value = "0";
      vDraw(); vLayout(); V.base = vSig(); if (draft) vApplyDraft(draft); return;
    }
    v.src = V.url; v.loop = false; v.muted = false;
    await new Promise((res, rej) => { v.onloadedmetadata = res; v.onerror = () => rej(new Error("That video couldn't be read.")); });
    // a recording made by the browser engine can report an endless length until it's been read through once
    if (!isFinite(v.duration)) { v.currentTime = 1e9; await new Promise((r) => (v.ontimeupdate = () => { v.ontimeupdate = null; r(); })); v.currentTime = 0; }
    V.dur = v.duration || 0; vWhole();
    $("vMute").checked = false; $("vRev").checked = false; $("vSpd").value = "1"; $("vW").value = "0";
    vDraw(); vLayout(); V.base = vSig(); if (draft) vApplyDraft(draft);
  } catch (e) { toast(plain(e), true); if (EDWIN) setTimeout(() => window.close(), 4000); }
}
const vSig = () => JSON.stringify([V.parts.map((p) => [+p.a.toFixed(2), +p.b.toFixed(2)]), V.crop, V.fmt, $("vW").value, $("vSpd").value, $("vFps").value, $("vQ").value, $("vRev").checked, $("vMute").checked]);
const vDirty = () => !!(V.it && V.base && vSig() !== V.base);
function vClose(force) {
  if (force !== true && vDirty()) { leaveAsk("this " + (isGif() ? "GIF" : "video")).then(async (r) => { if (r === "draft") { try { await saveVideoDraft(); } catch (e) { toast("The draft couldn't be saved: " + plain(e), true); return; } } if (r) vClose(true); }); return; }
  const v = $("vVid"); v.pause(); v.removeAttribute("src"); v.load(); GP.close();
  if (V.url) URL.revokeObjectURL(V.url); V.url = ""; V.it = null;
  if (EDWIN) { window.close(); return; }
  $("vEdit").hidden = true; document.body.style.overflow = "";
}
function vLayout() {                          // the crop frame sits over the picture, in its on-screen size
  const m = vMedia(), c = $("vCrop");
  if (!V.crop || !vW0()) { c.hidden = true; return; }
  const k = m.clientWidth / vW0();
  c.hidden = false; c.style.left = V.crop.x * k + "px"; c.style.top = V.crop.y * k + "px"; c.style.width = V.crop.w * k + "px"; c.style.height = V.crop.h * k + "px";
}
function vDraw() {
  const v = vv(), d = V.dur || 1, pct = (t) => (100 * t) / d + "%";
  $("vSel").style.left = pct(V.a); $("vSel").style.width = (100 * (V.b - V.a)) / d + "%";
  $("vA").style.left = pct(V.a); $("vB").style.left = pct(V.b); $("vHead").style.left = pct(v.currentTime || 0);
  // every part on the timeline (numbered in the order they're stitched) and as buttons below it
  const many = V.parts.length > 1, sig = JSON.stringify([V.parts, V.sel, V.dur]);
  if ($("vParts").dataset.sig !== sig) {
    $("vParts").dataset.sig = sig; $("vParts").textContent = ""; $("vChips").textContent = "";
    V.parts.forEach((p, i) => {
      const blk = el("div", "vp" + (i === V.sel ? " on" : ""), many ? String(i + 1) : ""); blk.dataset.i = i;
      blk.style.left = pct(p.a); blk.style.width = (100 * (p.b - p.a)) / d + "%"; $("vParts").appendChild(blk);
      const c = el("button", "ghost small" + (i === V.sel ? " on" : ""), (many ? i + 1 + " · " : "") + tfmt(p.a) + " – " + tfmt(p.b)); c.type = "button";
      c.title = "Select this part"; c.onclick = () => { V.sel = i; V.pi = i; vv().currentTime = p.a; vDraw(); }; $("vChips").appendChild(c);
    });
    $("vDel").disabled = !many; $("vLeft").disabled = V.sel === 0; $("vRight").disabled = V.sel === V.parts.length - 1;
    $("vPartHint").textContent = many ? V.parts.length + " parts, stitched in this order" : "One part (the whole clip, or what's between the handles)";
  }
  $("vTime").textContent = tfmt(v.currentTime); $("vLen").textContent = tfmt(V.dur);
  $("vEdit").className = "f" + V.fmt + (isGif() ? " isgif" : "");
  for (const b of $("vFmt").children) b.classList.toggle("on", b.dataset.f === V.fmt);
  for (const b of $("vAsp").children) b.classList.toggle("on", b.dataset.a === V.asp);
  const spd = +$("vSpd").value, len = vTotal() / spd, w = V.crop ? V.crop.w : vW0(), h = V.crop ? V.crop.h : vH0(), ow = +$("vW").value;
  const outW = ow && ow < w ? ow : w, outH = Math.round((outW * h) / Math.max(1, w));
  $("vInfo").textContent = (V.it ? V.it.name + " · " : "") + (vW0() ? vW0() + " × " + vH0() : "");
  $("vOut").textContent = "Result: " + (outW ? outW + " × " + outH + " · " : "") + tfmt(len) + " · " + V.fmt.toUpperCase();
  $("vPlay").textContent = v.paused ? "▶" : "❚❚";
}
function vSetCrop(asp) {
  const W = vW0(), H = vH0(); V.asp = asp;
  if (asp === "0" || !W) { V.crop = null; }
  else {
    const r = asp === "free" ? W / H : +asp;
    let w = W * 0.8, h = w / r; if (h > H * 0.8) { h = H * 0.8; w = h * r; }
    V.crop = { x: Math.round((W - w) / 2), y: Math.round((H - h) / 2), w: Math.round(w), h: Math.round(h) };
  }
  vLayout(); vDraw();
}
// dragging the crop frame or one of its handles (in the video's own pixels)
(function () {
  let d = null;
  $("vCrop").addEventListener("pointerdown", (e) => {
    e.preventDefault(); $("vCrop").setPointerCapture(e.pointerId);
    d = { h: e.target.dataset.h || "move", x: e.clientX, y: e.clientY, c: Object.assign({}, V.crop), k: vW0() / vMedia().clientWidth };
  });
  $("vCrop").addEventListener("pointermove", (e) => {
    if (!d) return;
    const W = vW0(), H = vH0(), dx = (e.clientX - d.x) * d.k, dy = (e.clientY - d.y) * d.k, c = Object.assign({}, d.c), MIN = 16;
    if (d.h === "move") { c.x = Math.max(0, Math.min(W - c.w, d.c.x + dx)); c.y = Math.max(0, Math.min(H - c.h, d.c.y + dy)); }
    else {
      let x1 = c.x, y1 = c.y, x2 = c.x + c.w, y2 = c.y + c.h;
      if (d.h.includes("w")) x1 = Math.max(0, Math.min(x2 - MIN, d.c.x + dx));
      if (d.h.includes("e")) x2 = Math.min(W, Math.max(x1 + MIN, d.c.x + d.c.w + dx));
      if (d.h.includes("n")) y1 = Math.max(0, Math.min(y2 - MIN, d.c.y + dy));
      if (d.h.includes("s")) y2 = Math.min(H, Math.max(y1 + MIN, d.c.y + d.c.h + dy));
      if (V.asp !== "free") {                  // keep the chosen shape: the width leads, the height follows
        const r = +V.asp; let w = x2 - x1, h = w / r;
        if (d.h === "n" || d.h === "s") { h = y2 - y1; w = h * r; }
        if (d.h.includes("n")) y1 = y2 - h; else y2 = y1 + h;
        if (d.h.includes("w")) x1 = x2 - w; else x2 = x1 + w;
        if (x1 < 0 || y1 < 0 || x2 > W || y2 > H) return;
      }
      c.x = x1; c.y = y1; c.w = x2 - x1; c.h = y2 - y1;
    }
    V.crop = { x: Math.round(c.x), y: Math.round(c.y), w: Math.round(c.w), h: Math.round(c.h) }; vLayout(); vDraw();
  });
  $("vCrop").addEventListener("pointerup", () => { d = null; });
})();
// the timeline: click to jump, drag the two gold handles to trim
(function () {
  let drag = null;
  const at = (e) => { const r = $("vTrack").getBoundingClientRect(); return Math.max(0, Math.min(V.dur, ((e.clientX - r.left) / r.width) * V.dur)); };
  $("vTrack").addEventListener("pointerdown", (e) => {
    e.preventDefault(); $("vTrack").setPointerCapture(e.pointerId);
    drag = e.target.id === "vA" ? "a" : e.target.id === "vB" ? "b" : "seek";
    const t = at(e);
    if (drag === "seek") {
      if (e.target.classList.contains("vp")) V.sel = +e.target.dataset.i;      // clicking a part selects it
      vv().currentTime = t; const i = partAt(t); if (i >= 0) V.pi = i;
    }
    vDraw();
  });
  $("vTrack").addEventListener("pointermove", (e) => {
    if (!drag) return; const t = at(e);
    if (drag === "a") { V.a = Math.min(t, V.b - 0.1); vv().currentTime = V.a; }      // the picture shows the frame at the handle
    else if (drag === "b") { V.b = Math.max(t, V.a + 0.1); vv().currentTime = V.b; }
    else vv().currentTime = t;
    vDraw();
  });
  $("vTrack").addEventListener("pointerup", () => { drag = null; });
})();
/* playback plays the parts in their order, jumping over what's cut out, and loops back to the first part */
function vStep() {
  const v = vv(); if (v.paused || !V.parts.length) return;
  const p = V.parts[V.pi] || V.parts[0];
  if (v.currentTime >= p.b - 0.02 || v.currentTime < p.a - 0.2) { V.pi = (V.pi + 1) % V.parts.length; v.currentTime = V.parts[V.pi].a; }
}
for (const P of [$("vVid"), GP]) P.addEventListener("timeupdate", () => { vStep(); vDraw(); });
function vLoop() { if (vv().paused || $("vEdit").hidden) return; vStep(); $("vHead").style.left = (100 * (vv().currentTime || 0)) / (V.dur || 1) + "%"; requestAnimationFrame(vLoop); }
for (const P of [$("vVid"), GP]) { P.addEventListener("play", () => { vDraw(); requestAnimationFrame(vLoop); }); P.addEventListener("pause", vDraw); }
addEventListener("resize", () => { if (!$("vEdit").hidden) vLayout(); });
$("vPlay").onclick = () => { const v = vv(); if (v.paused) { const i = partAt(v.currentTime); if (i >= 0 && v.currentTime < V.parts[i].b - 0.05) V.pi = i; else { V.pi = i >= 0 ? (i + 1) % V.parts.length : V.sel; v.currentTime = V.parts[V.pi].a; } v.playbackRate = +$("vSpd").value; v.play().catch(() => {}); } else v.pause(); };
$("vSetA").onclick = () => { V.a = Math.min(vv().currentTime, V.b - 0.1); vDraw(); };
$("vSetB").onclick = () => { V.b = Math.max(vv().currentTime, V.a + 0.1); vDraw(); };
$("vAll").onclick = () => { vWhole(); vDraw(); };
/* parts: split at the play head, remove one, move it earlier or later in the stitched result, add one back */
$("vSplit").onclick = () => {
  const t = vv().currentTime, i = partAt(t);
  if (i < 0) { toast("The play head is in a part that's cut out. Move it onto a part to split it."); return; }
  const p = V.parts[i];
  if (t <= p.a + 0.1 || t >= p.b - 0.1) { toast("Move the play head a bit further inside the part to split it there."); return; }
  V.parts.splice(i, 1, { a: p.a, b: t }, { a: t, b: p.b }); V.sel = i + 1; V.pi = i + 1; vDraw();
};
$("vDel").onclick = () => {
  if (V.parts.length < 2) { toast("That's the only part left. Split it first, then remove the parts you don't want."); return; }
  V.parts.splice(V.sel, 1); V.sel = Math.min(V.sel, V.parts.length - 1); V.pi = V.sel; vv().currentTime = V.a; vDraw();
};
const vMove = (k) => { const j = V.sel + k; if (j < 0 || j >= V.parts.length) return; const p = V.parts.splice(V.sel, 1)[0]; V.parts.splice(j, 0, p); V.sel = j; V.pi = j; vDraw(); };
$("vLeft").onclick = () => vMove(-1); $("vRight").onclick = () => vMove(1);
$("vAdd").onclick = () => {
  if (V.parts.length >= 50) { toast("Up to 50 parts."); return; }
  let a = vv().currentTime, b = Math.min(V.dur, a + 3); if (b - a < 0.5) a = Math.max(0, b - 3);
  V.parts.splice(V.sel + 1, 0, { a, b }); V.sel++; V.pi = V.sel; vDraw();
};
$("vClose").onclick = () => vClose();
for (const b of $("vAsp").children) b.onclick = () => vSetCrop(b.dataset.a);
for (const b of $("vFmt").children) b.onclick = () => { V.fmt = b.dataset.f; vDraw(); };
for (const id of ["vW", "vSpd", "vFps", "vQ"]) $(id).onchange = () => { if (id === "vSpd") vv().playbackRate = +$("vSpd").value; vDraw(); };
$("vVid").addEventListener("loadeddata", vLayout);
addEventListener("keydown", (e) => {
  if ($("vEdit").hidden || /INPUT|SELECT|TEXTAREA/.test((e.target && e.target.tagName) || "")) return;
  if (e.key === " ") { e.preventDefault(); $("vPlay").click(); }
  else if (e.key === "i" || e.key === "I") $("vSetA").click();
  else if (e.key === "o" || e.key === "O") $("vSetB").click();
  else if (e.key === "s" || e.key === "S") $("vSplit").click();
  else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); $("vDel").click(); }
  else if (e.key === "[") $("vLeft").click();
  else if (e.key === "]") $("vRight").click();
  else if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); const v = vv(); v.pause(); v.currentTime = Math.max(0, Math.min(V.dur, v.currentTime + (e.key === "ArrowLeft" ? -1 : 1) / 30)); vDraw(); }
  else if (e.key === "Escape") vClose();
  else return;
});
/** What the edit should be: the parts, crop, size, speed and the rest. */
function vBody() {
  const many = V.parts.length > 1, one = V.parts[0], q = $("vQ").value, whole = !many && one.a <= 0.05 && one.b >= V.dur - 0.05;
  return { type: "edit", name: V.it.name, format: V.fmt,
    from: whole || many ? 0 : +one.a.toFixed(2), to: whole || many ? 0 : +one.b.toFixed(2),
    parts: many ? V.parts.map((p) => ({ from: +p.a.toFixed(3), to: +p.b.toFixed(3) })) : undefined, crop: V.crop, width: +$("vW").value, speed: +$("vSpd").value,
    reverse: $("vRev").checked, mute: $("vMute").checked, fps: V.fmt === "gif" ? +$("vFps").value : 0,
    crf: { small: 28, balanced: 22, high: 18 }[q], gifQuality: { small: 70, balanced: 88, high: 100 }[q] };
}
/** On this computer: the edited copy is made here and kept in your captures. */
async function vMakeHere() {
  if (!(await needs(V.fmt === "gif" ? "Saving the GIF" : "Saving the video", "ffmpeg", "ffmpeg"))) return;
  const b = $("vSave"); b.disabled = true;
  const off = window.native.onMediaProgress((pct, msg) => toast((msg || "Working…") + " " + pct + "%", false, 600000));
  try {
    toast("Working…", false, 600000);
    const r = await window.native.media(Object.assign(vBody(), { id: V.it.id }));
    if (!r || !r.ok) throw new Error((r && r.error) || "no answer");
    toast("Saved: " + r.item.name + " (" + fmtSize(r.item.size) + "). It's in your captures.", false, 7000);

    V.base = vSig();
    if (V.draftId) { Drafts.del(V.draftId).catch(() => {}); V.draftId = null; }
    if (!EDWIN) refresh(); else cap("notifyRefresh").catch(() => {});
  } catch (e) { toast("The edit couldn't be made: " + plain(e), true, 12000); }
  finally { off(); b.disabled = false; }
}
$("vSave").onclick = () => vMakeHere();

/* ------------------------------------------------------------------ cards */
/* A video's preview picture: the page takes one frame of it (a second in, or a quarter of a short one), shows it and
 * hands it to the app, which keeps it (thumbs\<id>.jpg) so History has it next time. One video at a time; a video that
 * can't be read keeps 🎬 for this session. Works without ffmpeg. */
const VT = { q: [], busy: false, failed: new Set(), done: new Map() };
function vidThumb(it, holder) {
  if (!DESK || it.kind !== "video" || it.thumb || it.gone || VT.failed.has(it.id)) return;
  const show = (url) => { const ch = holder.querySelector(".big"); const im = el("img"); im.alt = ""; im.src = url; if (ch) ch.replaceWith(im); else { holder.textContent = ""; holder.appendChild(im); } };
  if (VT.done.has(it.id)) return show(VT.done.get(it.id));
  VT.q.push({ id: it.id, show }); vtNext();
}
function vtNext() {
  if (VT.busy || !VT.q.length) return;
  const job = VT.q.shift(); if (VT.done.has(job.id)) { job.show(VT.done.get(job.id)); return vtNext(); }
  VT.busy = true;
  const v = document.createElement("video"); v.muted = true; v.preload = "auto"; v.crossOrigin = "anonymous";
  let over = false;
  const end = (url) => { if (over) return; over = true; clearTimeout(t); v.removeAttribute("src"); v.load(); VT.busy = false;
    if (url) { VT.done.set(job.id, url); job.show(url); cap("saveThumb", { id: job.id, dataUrl: url }).catch(() => {}); } else VT.failed.add(job.id);
    setTimeout(vtNext, 30); };
  const t = setTimeout(() => end(""), 10000);
  v.onloadedmetadata = () => { const d = v.duration; v.currentTime = isFinite(d) && d > 0 ? Math.min(1, d / 4) : 0.5; };
  v.onseeked = () => { try { const w = v.videoWidth, h = v.videoHeight; if (!w || !h) return end(""); const k = Math.min(1, 320 / w, 200 / h), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); c.getContext("2d").drawImage(v, 0, 0, c.width, c.height); end(c.toDataURL("image/jpeg", 0.8)); } catch { end(""); } };
  v.onerror = () => end("");
  v.src = "cap://local/" + job.id;
}
function card(it, where) {
  const c = el("div", "it");
  const pv = el("div", "pv");
  if (it.kind === "image" || it.kind === "gif") {
    const src = where === "up" ? it.link : it.thumb ? "data:image/jpeg;base64," + it.thumb : it.kind === "gif" && DESK && !it.gone ? "cap://local/" + it.id : "";
    if (src) { const im = el("img"); im.loading = "lazy"; im.src = src; im.onerror = () => { im.remove(); pv.appendChild(el("span", "big", "🖼️")); }; pv.appendChild(im); } else pv.appendChild(el("span", "big", it.gone ? "❌" : "🖼️"));
  } else if (it.kind === "video" && it.thumb && where !== "up") { const im = el("img"); im.loading = "lazy"; im.alt = ""; im.src = "data:image/jpeg;base64," + it.thumb; pv.appendChild(im); }
  else { pv.appendChild(el("span", "big", it.kind === "video" ? "🎬" : "📄")); if (where !== "up") vidThumb(it, pv); }
  pv.appendChild(el("span", "tag", it.kind === "video" && it.secs ? Math.floor(it.secs / 60) + ":" + String(it.secs % 60).padStart(2, "0") : (KIND[it.kind] || "").replace(/s$/, "")));
  if (where !== "up" && it.link) pv.appendChild(el("span", "tag link", "link"));
  if (it.temp && !it.gone) pv.appendChild(el("span", "tag link", "not saved"));
  c.appendChild(pv);
  const b = el("div", "b");
  b.appendChild(el("div", "n", it.name)); b.firstChild.title = it.name;
  b.appendChild(el("div", "m", ago(it.at) + " · " + fmtSize(it.size) + (it.w ? " · " + it.w + "×" + it.h : "") + (where === "up" && it.views ? " · " + it.views + " view" + (it.views > 1 ? "s" : "") : "") + (it.gone ? " · file missing" : "")));
  const acts = el("div", "acts");
  const btn = (label, fn, cls) => { const x = el("button", cls || "ghost", label); x.type = "button"; x.onclick = async () => { x.disabled = true; try { await fn(); } catch (e) { toast(plain(e), true); if (e.signin) show("up"); } finally { x.disabled = false; } }; acts.appendChild(x); return x; };
  // quick delete: one tap on the ✕ in the corner of the picture
  const quick = (fn) => { const x = el("button", "qdel", "✕"); x.type = "button"; x.title = "Delete"; x.onclick = async (e) => { e.stopPropagation(); x.disabled = true; c.style.opacity = ".35"; try { await fn(); } catch (err) { c.style.opacity = ""; x.disabled = false; toast(plain(err), true); } }; pv.appendChild(x); };
  {
    quick(async () => { await cap("remove", { id: it.id, file: true }); toast(it.gone ? "Removed from the history." : "Moved to the Recycle Bin."); refresh(); });
    pv.onclick = () => (it.gone ? cap("open", { id: it.id }) : it.kind === "image" ? openEditor(it.id) : openViewer(it, "cap://local/" + it.id, true));
    if (it.temp && !it.gone) btn("Save", async () => { await cap("keep", { id: it.id }); toast("Saved in your captures folder."); refresh(); }, "");      // not kept yet: deleted when the app closes unless saved
    if (it.kind === "image" && !it.gone) btn("Edit", () => openEditor(it.id), "");
    if ((it.kind === "video" || it.kind === "gif") && !it.gone) btn("Edit", () => openVideoEditor(it.id), "");
    if (it.kind === "image" && !it.gone) { btn("Copy", async () => { await cap("copyImage", { id: it.id }); toast("Picture copied."); }); btn("Pin", () => cap("pin", { id: it.id })); }
    if (!it.gone) btn("Folder", () => cap("show", { id: it.id }));
    let armed = 0;
    const d = btn("Delete", async () => { if (Date.now() - armed > 4000) { armed = Date.now(); d.textContent = "Sure?"; setTimeout(() => (d.textContent = "Delete"), 4000); return; } await cap("remove", { id: it.id, file: true }); toast("Moved to the Recycle Bin."); refresh(); });
  }
  b.appendChild(acts); c.appendChild(b);
  return c;
}
/* Sort row: what to sort by, and a button that flips between descending and ascending. Remembered per list. */
const SORTS = { date: "Date", size: "Size", name: "Name", views: "Views" };
function sortLoad(state, id) { try { const v = JSON.parse(localStorage.getItem("agc-sort-" + id) || "{}"); if (SORTS[v.sort]) state.sort = v.sort; if (v.dir === "asc" || v.dir === "desc") state.dir = v.dir; } catch (e) {} }
function sortRow(box, state, keys, id, onPick) {
  let row = box.parentNode.querySelector('.chips.sort[data-for="' + id + '"]');
  if (!row) { row = el("div", "chips sort"); row.dataset.for = id; box.parentNode.insertBefore(row, box.nextSibling); }
  row.textContent = "";
  row.appendChild(el("span", "lbl", "Sort by"));
  const save = () => { try { localStorage.setItem("agc-sort-" + id, JSON.stringify({ sort: state.sort, dir: state.dir })); } catch (e) {} onPick(); };
  for (const k of keys) { const b = el("button", state.sort === k ? "on" : "", SORTS[k]); b.type = "button"; b.onclick = () => { state.sort = k; save(); }; row.appendChild(b); }
  const d = el("button", "on dir", state.dir === "asc" ? "↑ Ascending" : "↓ Descending"); d.type = "button";
  d.title = state.sort === "date" ? (state.dir === "asc" ? "Oldest first" : "Newest first") : state.sort === "name" ? (state.dir === "asc" ? "A to Z" : "Z to A") : (state.dir === "asc" ? "Smallest first" : "Largest first");
  d.onclick = () => { state.dir = state.dir === "asc" ? "desc" : "asc"; save(); }; row.appendChild(d);
}
sortLoad(hist, "hist"); sortLoad(ups, "up");
function sortLocal(items, state) {
  const key = { date: (it) => it.at, size: (it) => it.size || 0, views: (it) => it.views || 0, name: (it) => String(it.name || "").toLowerCase() }[state.sort];
  return items.slice().sort((a, b) => { const x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : b.at - a.at) * (state.dir === "asc" ? 1 : -1); });
}
function chips(box, state, kinds, onPick) {
  box.textContent = "";
  for (const [k, label] of [["", "All"]].concat(kinds.map((x) => [x, KIND[x]]))) { const b = el("button", state.kind === k ? "on" : "", label); b.type = "button"; b.onclick = () => { state.kind = k; onPick(); }; box.appendChild(b); }
}

/* ------------------------------------------------------------------ this computer's history (Windows) */
async function loadHist(more) {
  if (!DESK) return;
  if (hist.kind === "draft") {                     // History → Drafts: the edits kept for later, newest first
    let list = await draftList();
    if (hist.sort === "name") list.sort((a, b) => String(a.name).localeCompare(String(b.name)) * (hist.dir === "asc" ? 1 : -1));
    else if (hist.dir === "asc") list.reverse();
    hist.items = []; hist.total = 0; drawHist(list); return;
  }
  const q = $("histQ").value.trim();
  const r = await cap("history", { offset: more ? hist.items.length : 0, kind: hist.kind, sort: hist.sort, dir: hist.dir, q });
  $("histQn").textContent = q ? r.total + " found" : "";
  hist.items = more ? hist.items.concat(r.items) : r.items; hist.total = r.total;
  drawHist();
}
/* History's search: names, and the words Windows read in each screenshot (Settings → History) */
{ let t = 0; $("histQ").addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { if (hist.kind === "draft") hist.kind = ""; loadHist().catch(() => {}); }, 250); }); }
function drawHist(drafts) {
  chips($("histKinds"), hist, ["image", "video", "gif", "draft"], () => loadHist());
  sortRow($("histKinds"), hist, drafts ? ["date", "name"] : ["date", "size", "name"], "hist", () => loadHist());
  const box = $("hist"); box.textContent = "";
  if (drafts) {
    if (!drafts.length) { const e = el("div", "empty", "No drafts. When you leave an edit, choose Save as draft to keep it here."); e.style.gridColumn = "1/-1"; box.appendChild(e); }
    for (const d of drafts) box.appendChild(draftCard(d));
    $("histMore").hidden = true; return;
  }
  if (!hist.items.length) { const e = el("div", "empty", $("histQ").value.trim() ? "Nothing matches. Pictures are searched by their name and the words in them." : "Nothing here yet."); e.style.gridColumn = "1/-1"; box.appendChild(e); }
  if (document.body.classList.contains("cpL")) histTable(box);      // computer look D: a table and a big preview
  else for (const it of hist.items) box.appendChild(card(it, "hist"));
  $("histMore").hidden = hist.items.length >= hist.total;
}
async function loadLatest() {
  const box = $("latest");
  if (DESK) latest = (await cap("history", { offset: 0 })).items.slice(0, document.body.classList.contains("cpL") ? 12 : 8);      // two rows (owner 12-10)
  box.textContent = "";
  if (!latest.length) { const e = el("div", "empty", DESK ? "Nothing captured yet. Try a hotkey or a button above." : "Pictures you edit show up here."); e.style.gridColumn = "1/-1"; box.appendChild(e); return; }
  for (const it of latest) box.appendChild(card(it, DESK ? "hist" : "up"));
  if (DESK) fitLatest();
}
/* the second row of Latest only when the window has room for it whole (owner 12-10); otherwise one row, no page scroll */
function fitLatest() {
  const box = $("latest"), cards = [...box.children].filter((c) => !c.classList.contains("empty")); if (!cards.length) return;
  cards.forEach((c) => (c.hidden = false));
  const cols = getComputedStyle(box).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
  const k = box.offsetWidth ? box.getBoundingClientRect().width / box.offsetWidth || 1 : 1, h = cards[0].getBoundingClientRect().height / k, gap = parseFloat(getComputedStyle(box).rowGap) || 10;
  const room = (innerHeight / k) - (box.getBoundingClientRect().top / k) - 16, rows = Math.max(1, Math.min(2, Math.floor((room + gap) / (h + gap))));
  cards.forEach((c, i) => (c.hidden = i >= rows * cols));
}
addEventListener("resize", () => { if (DESK) fitLatest(); });
function refresh() { loadLatest().catch(() => {}); loadDrafts().catch(() => {}); if (tab === "hist") loadHist().catch(() => {}); }

/* ------------------------------------------------------------------ the editor */
function loadImage(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("That picture couldn't be opened.")); im.src = src; }); }
function drawTools() {
  const box = $("edTools"); box.textContent = "";
  for (const [id, name, icon] of Editor.TOOLS) { const b = el("button", "tool" + (Editor.tool === id ? " on" : "")); b.type = "button"; b.title = name; b.appendChild(document.createTextNode(icon)); b.appendChild(el("span", null, name)); b.onclick = () => { Editor.setTool(id); drawTools(); }; box.appendChild(b); }
  if (Editor.tool === "crop") {       // while cropping: the frame's own buttons instead of colours and sizes
    box.appendChild(el("span", "sep"));
    const ok = el("button", "", "✓ Apply crop"); ok.type = "button"; ok.id = "cropOk"; ok.title = "Enter, or double tap inside the frame"; ok.onclick = () => { if (!Editor.cropApply()) toast("Drag a corner or a side of the frame first."); }; box.appendChild(ok);
    const rs = el("button", "tool", "Whole picture"); rs.type = "button"; rs.onclick = () => Editor.cropReset(); box.appendChild(rs);
    const no = el("button", "tool", "Cancel"); no.type = "button"; no.onclick = () => { Editor.setTool("move"); drawTools(); edChanged(); }; box.appendChild(no);
    return;
  }
  const sel = Editor.sel(), D = Editor.defs(), T = sel ? sel.type : Editor.tool, curColor = sel ? sel.color : Editor.color, curSize = sel ? sel.size : Editor.size;
  box.appendChild(el("span", "sep"));
  for (const c of Editor.COLORS) { const s = el("button", "sw" + (curColor === c ? " on" : "")); s.type = "button"; s.style.background = c; s.title = c; s.onclick = () => { Editor.setColor(c); drawTools(); }; box.appendChild(s); }
  const pick = el("input"); pick.type = "color"; pick.value = /^#[0-9a-f]{6}$/i.test(curColor) ? curColor : Editor.color; pick.title = "Another colour"; pick.style.cssText = "width:30px;height:30px;padding:0;border:0;background:none;cursor:pointer"; pick.oninput = () => Editor.setColor(pick.value); pick.onchange = drawTools; box.appendChild(pick);
  box.appendChild(el("span", "sep"));
  for (const [v, label] of [[1, "S"], [2, "M"], [4, "L"], [7, "XL"]]) { const b = el("button", "tool" + (curSize === v ? " on" : ""), label); b.type = "button"; b.title = "Thickness / text size"; b.onclick = () => { Editor.setSize(v); drawTools(); }; box.appendChild(b); }
  // options of the selected shape (or of the next one drawn with this tool): each button steps to its next choice
  const opt = (label, title, on, fn) => { const b = el("button", "tool" + (on ? " on" : ""), label); b.type = "button"; b.title = title; b.onclick = () => { fn(); drawTools(); }; return b; };
  const step = (list, cur) => list[(list.indexOf(cur) + 1) % list.length];
  const extra = [];
  if (T === "arrow" || (sel && T === "line")) { const h = sel ? sel.heads : D.heads; extra.push(opt({ none: "Ends —", end: "Ends →", both: "Ends ↔", start: "Ends ←" }[h], "Arrow heads: at the end, both ends, the start, or none", h !== (T === "arrow" ? "end" : "none"), () => Editor.setProp("heads", step(["end", "both", "start", "none"], h)))); }
  if (T === "arrow" || T === "line" || T === "rect" || T === "ellipse") { const d = (sel ? sel.dash : D.dash) || 0; extra.push(opt(["Solid", "Dashes", "Dots"][d], "Line style: solid, dashes or dots", d > 0, () => Editor.setProp("dash", (d + 1) % 3))); }
  if (T === "rect" || T === "ellipse") { const f = (sel ? sel.fill : D.fill) || 0; extra.push(opt(["No fill", "Filled", "Tinted"][f], "Inside: empty, filled, or a see-through tint", f > 0, () => Editor.setProp("fill", (f + 1) % 3))); }
  if (T === "text") { const bg = sel ? !!sel.bg : D.bg; extra.push(opt("Plate", "A plate behind the text so it reads on any picture", bg, () => Editor.setProp("bg", !bg))); if (sel) extra.push(opt("Edit text", "Type in this text again (or double click it)", false, () => Editor.editText())); }
  if (T !== "blur" && T !== "pixel" && T !== "move" && T !== "crop") { const a = (sel ? sel.alpha : D.alpha) || 1; extra.push(opt(Math.round(a * 100) + "%", "How solid it is: 100%, 75%, 50% or 25%", a < 1, () => Editor.setProp("alpha", step([1, 0.75, 0.5, 0.25], a)))); }
  if (sel && sel.bent) extra.push(opt("Straighten", "Take the bend out of this line", false, () => Editor.setProp("straight", 1)));
  if (extra.length) { box.appendChild(el("span", "sep")); for (const b of extra) box.appendChild(b); }
}
/* ---- the layers list: every shape is a layer; the top one is first, the picture itself is last ---- */
let lySig = "", toolSig = "", lyDrag = -1;
const LY_ICON = { arrow: "↗", line: "╱", rect: "▭", ellipse: "◯", pen: "✎", marker: "▮", text: "T", step: "①", blur: "░", pixel: "▦" };
function layersShown() { try { return localStorage.getItem("agc-layers") === "1"; } catch (e) { return false; } }
function layersShow(on, keep) { if (!keep) { try { localStorage.setItem("agc-layers", on ? "1" : "0"); } catch (e) {} } $("edLayers").hidden = !on; $("edLay").classList.toggle("on", on); $("sEdLayers").checked = on; lySig = ""; drawLayers(); dispatchEvent(new Event("resize")); }
function drawLayers() {
  if ($("edLayers").hidden) return;
  const list = Editor.layers(), sig = JSON.stringify(list); if (sig === lySig) return; lySig = sig;
  const box = $("lyList"), keep = box.scrollTop; box.textContent = "";
  if (!list.length) box.appendChild(el("div", "none", "Nothing drawn yet. Every arrow, box, text or blur you add shows up here as its own layer."));
  for (const L of list.slice().reverse()) {
    const r = el("div", "ly" + (L.picked ? " on" : "") + (L.hidden ? " off" : "")); r.draggable = true; r.title = "Click to select · double click the name to rename · drag to reorder";
    const eye = el("button", null, L.hidden ? "◌" : "◉"); eye.type = "button"; eye.title = L.hidden ? "Hidden: show it again" : "Hide this layer (it is left out of the saved picture too)"; eye.onclick = (e) => { e.stopPropagation(); Editor.hide(L.i); };
    const dot = el("span", "dot"); dot.style.background = L.type === "blur" || L.type === "pixel" ? "repeating-conic-gradient(#888 0 25%,#333 0 50%) 0 0/6px 6px" : L.color;
    const nm = el("span", "nm", (LY_ICON[L.type] || "") + "  " + L.name);
    const lock = el("button", null, L.locked ? "🔒" : "🔓"); lock.type = "button"; lock.style.opacity = L.locked ? "1" : ".35"; lock.title = L.locked ? "Locked: it can't be moved or changed. Click to unlock." : "Lock it so it can't be moved or changed by accident"; lock.onclick = (e) => { e.stopPropagation(); Editor.lock(L.i); };
    nm.ondblclick = (e) => {
      e.stopPropagation(); const inp = el("input"); inp.type = "text"; inp.value = L.name; inp.maxLength = 40; r.draggable = false; nm.replaceWith(inp); inp.focus(); inp.select();
      let done = false; const fin = (ok) => { if (done) return; done = true; lySig = ""; if (ok) Editor.rename(L.i, inp.value); drawLayers(); };
      inp.onkeydown = (k) => { k.stopPropagation(); if (k.key === "Enter") fin(true); else if (k.key === "Escape") fin(false); }; inp.onblur = () => fin(true); inp.onclick = (k) => k.stopPropagation();
    };
    r.onclick = () => { if (!L.picked) Editor.pick(L.i); };
    r.ondragstart = (e) => { lyDrag = L.i; try { e.dataTransfer.setData("text/plain", String(L.i)); e.dataTransfer.effectAllowed = "move"; } catch (x) {} };
    r.ondragover = (e) => { if (lyDrag < 0) return; e.preventDefault(); r.classList.add("over"); }; r.ondragleave = () => r.classList.remove("over");
    r.ondrop = (e) => { e.preventDefault(); r.classList.remove("over"); const from = lyDrag; lyDrag = -1; if (from >= 0 && from !== L.i) Editor.order(from, L.i); };
    r.ondragend = () => { lyDrag = -1; };
    r.appendChild(eye); r.appendChild(dot); r.appendChild(nm); r.appendChild(lock); box.appendChild(r);
  }
  const b = el("div", "ly base"); b.appendChild(el("span", "nm", "▣  The picture")); box.appendChild(b);
  box.scrollTop = keep;
  const p = list.findIndex((x) => x.picked), has = p >= 0;
  $("lyTop").disabled = $("lyUp").disabled = !has || p === list.length - 1; $("lyDown").disabled = $("lyBottom").disabled = !has || p === 0; $("lyDup").disabled = $("lyDel").disabled = !has;
  $("lyAll").disabled = !list.length; $("lyAll").textContent = list.length && list.every((x) => x.hidden) ? "◌" : "◉";
}
function edChanged() {
  drawLayers();
  { const sg = JSON.stringify([Editor.sel(), Editor.tool]); if (sg !== toolSig) { toolSig = sg; if (!$("editor").hidden) drawTools(); } }      // the options row follows what is selected
  if (Editor.isDirty()) draftSoon(); else if (draftBase) draftClear();      // saved: the safety copy isn't needed any more
  $("edUndo").disabled = !Editor.canUndo(); $("edRedo").disabled = !Editor.canRedo(); $("edDel").disabled = false; $("edDel").title = Editor.hasPick() ? "Remove the selected shape (Delete)" : "Delete this picture";
  const s = Editor.size2d(), cs = Editor.cropSize(); $("edInfo").textContent = s.w + " × " + s.h + (cs && (cs.w !== s.w || cs.h !== s.h) ? " → " + cs.w + " × " + cs.h : "") + (Editor.isDirty() ? " · edited" : "");
}
/** id: a capture on this computer (Windows). Or pass a picture directly ({image, name}). */
// Windows: the editor opens in its own window (Settings → "Open the editor in its own window"); that window is this same
// page with ?editor=<id>, showing only the editor.
const EDWIN = DESK ? new URLSearchParams(location.search).get("editor") : null;
/* The viewer: a video, GIF, picture or text capture shown inside the app, not in another window.
   Back (or Esc) returns to the list. */
function openViewer(it, src, local) {
  const kind = it.kind || (/\.(mp4|webm|mov)(\?|$)/i.test(src) ? "video" : /\.gif(\?|$)/i.test(src) ? "gif" : /\.(png|jpe?g|webp)(\?|$)/i.test(src) ? "image" : "");
  if (!kind) { if (local) cap("open", { id: it.id }); else location.href = src; return; }      // nothing the app can show itself
  const body = $("vwBody"), btns = $("vwBtns"); body.textContent = ""; btns.textContent = "";
  $("vwName").textContent = it.name || "";
  const b = (label, fn, cls) => { const x = el("button", cls || "ghost", label); x.type = "button"; x.onclick = async () => { try { await fn(); } catch (e) { toast(plain(e), true); } }; btns.appendChild(x); };
  if (kind === "video") { const v = el("video"); v.controls = true; v.autoplay = true; v.src = src; body.appendChild(v); }
  else if (kind === "text") { const pre = el("pre"); body.appendChild(pre); fetch(src).then((r) => r.text()).then((t) => { pre.textContent = t; }).catch(() => { pre.textContent = "That text couldn't be read."; }); }
  else { const im = el("img"); im.src = src; im.alt = it.name || ""; body.appendChild(im); }
  if (local) {
    if (kind === "video" || kind === "gif") b("Edit", () => { closeViewer(); return openVideoEditor(it.id); });
    if (kind === "image") b("Edit", () => { closeViewer(); return openEditor(it.id); });
    if (DESK) b("Show in folder", () => cap("showInFolder", { id: it.id }));
  }
  $("viewer").hidden = false; document.body.style.overflow = "hidden";
}
function closeViewer() { const v = $("vwBody").querySelector("video"); if (v) { v.pause(); v.removeAttribute("src"); v.load(); } $("vwBody").textContent = ""; $("viewer").hidden = true; if ($("editor").hidden && $("vEdit").hidden) document.body.style.overflow = ""; }
$("vwClose").onclick = closeViewer;
addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("viewer").hidden) { e.preventDefault(); e.stopPropagation(); closeViewer(); } }, true);

async function openEditor(id, direct, check) {
  if (DESK && !EDWIN && id && !direct && !(ST && ST.settings && ST.settings.editorWindow === false)) { try { await cap("editWindow", { id }); } catch (e) { toast(plain(e), true); } return; }
  try {
    let image, name;
    if (direct) { image = direct.image; name = direct.name; }
    else { const r = await cap("read", { id }); if (!r.dataUrl) throw new Error("That file is gone."); image = await loadImage(r.dataUrl); name = r.item.name; }
    editing = { id: direct ? (direct.capId || null) : id, name: name || "capture.png", link: "", draftId: direct && direct.draftId || null };
    $("editor").hidden = false; document.body.style.overflow = "hidden";
    edZoom.reset();
    Editor.open($("edCanvas"), image, edChanged);
    if (direct && direct.objs) { Editor.load(direct.objs); Editor.saved(); edChanged(); }      // a draft: its shapes back on top
    $("edPin").hidden = !DESK; layersShow(layersShown(), true); drawTools();
    if (DESK && !EDWIN) cap("showWindow");
    if (check) { editing.checked = true; setTimeout(() => edHide(true).catch(() => {}), 300); }      // came from an upload that found personal info
  } catch (e) { toast(plain(e), true); }
}
/* ---- editor zoom: the mouse wheel on a computer, two fingers on a phone. Zooming back out all the way re-centres the picture. ---- */
const edZoom = (function () {
  const st = $("edStage"), cv = $("edCanvas"); let z = 1, tx = 0, ty = 0, tip = 0;
  const centre = () => { const r = st.getBoundingClientRect(); return { x: r.left + cv.offsetLeft - st.offsetLeft + cv.offsetWidth / 2 + (st.clientLeft || 0), y: r.top + cv.offsetTop - st.offsetTop + cv.offsetHeight / 2 + (st.clientTop || 0) }; };
  function apply() {
    if (z <= 1.01) { z = 1; tx = ty = 0; cv.style.transform = ""; return; }
    const lx = Math.max(0, (z * cv.offsetWidth - st.clientWidth) / 2) + 60, ly = Math.max(0, (z * cv.offsetHeight - st.clientHeight) / 2) + 60;
    tx = Math.max(-lx, Math.min(lx, tx)); ty = Math.max(-ly, Math.min(ly, ty));
    cv.style.transformOrigin = "50% 50%"; cv.style.transform = "translate(" + tx + "px," + ty + "px) scale(" + z + ")";
  }
  /** zoom to nz keeping the picture point that was under (fx, fy) at zoom z0 / offset t0 under (px, py) */
  function zoomAt(nz, px, py, fx, fy, z0, t0) {
    const c = centre(), qx = (fx - c.x - t0.x) / z0, qy = (fy - c.y - t0.y) / z0;
    z = Math.max(1, Math.min(16, nz)); tx = px - c.x - z * qx; ty = py - c.y - z * qy; apply();
    if (Date.now() - tip > 700) { tip = Date.now(); $("edInfo").title = Math.round(z * 100) + "%"; }
  }
  st.addEventListener("wheel", (e) => {
    if (e.ctrlKey || $("editor").hidden) return;                 // Ctrl + wheel stays the app's text size
    e.preventDefault();
    zoomAt(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY, e.clientX, e.clientY, z, { x: tx, y: ty });
  }, { passive: false });
  // middle mouse button: drag the zoomed picture around
  let pan = null;
  st.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse" && e.button === 1 && z > 1) { e.preventDefault(); pan = { x: e.clientX - tx, y: e.clientY - ty }; try { st.setPointerCapture(e.pointerId); } catch (x) {} } });
  st.addEventListener("pointermove", (e) => { if (pan && e.pointerType === "mouse") { tx = e.clientX - pan.x; ty = e.clientY - pan.y; apply(); } });
  st.addEventListener("pointerup", (e) => { if (e.pointerType === "mouse") pan = null; });
  // two fingers: pinch to zoom, move both to slide the picture. The drawing the first finger started is dropped.
  const fingers = new Map(); let pinch = null, swallow = false;
  const two = () => { const [a, b] = [...fingers.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  st.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 2) { Editor.cancelDrag(); swallow = true; const t = two(); pinch = { d: t.d, x: t.x, y: t.y, z, t: { x: tx, y: ty } }; }
    if (swallow) e.stopPropagation();
  }, true);
  st.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch" || !fingers.has(e.pointerId)) return;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && fingers.size === 2) { const t = two(); zoomAt(pinch.z * t.d / pinch.d, t.x, t.y, pinch.x, pinch.y, pinch.z, pinch.t); }
    if (swallow) e.stopPropagation();
  }, true);
  const up = (e) => {
    if (e.pointerType !== "touch") return;
    fingers.delete(e.pointerId); if (fingers.size < 2) pinch = null;
    if (swallow) e.stopPropagation();
    if (!fingers.size) swallow = false;
  };
  st.addEventListener("pointerup", up, true); st.addEventListener("pointercancel", up, true);
  addEventListener("resize", apply);
  return { reset() { z = 1; tx = ty = 0; fingers.clear(); pinch = null; swallow = false; apply(); }, get zoom() { return z; } };
})();
/* "Your edits will be lost": asked before leaving an editor with unsaved changes (Close, Back, Esc, the window's X). */
function leaveAsk(what) {
  return new Promise((res) => {
    let m = document.getElementById("leaveAsk");
    if (!m) {
      m = document.createElement("div"); m.id = "leaveAsk";
      m.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px";
      m.innerHTML = '<div style="background:var(--card,#1c1f25);border:1px solid #e3b341;border-radius:14px;max-width:420px;width:100%;padding:18px 18px 14px;color:var(--text,#eceef2);font:15px/1.45 system-ui,sans-serif">' +
        '<b style="font-size:17px;color:#e3b341">Leave this edit?</b><p class="la-t" style="margin:8px 0 16px;opacity:.85"></p>' +
        '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap"><button type="button" class="la-no ghost">Keep editing</button><button type="button" class="la-yes ghost" style="color:#ff7b72">Leave without saving</button>' +
        '<button type="button" class="la-draft" style="background:#e3b341;color:#17120b;border:0;border-radius:9px;padding:8px 14px;font-weight:700;cursor:pointer">Save as draft</button></div></div>';
      document.body.appendChild(m);
    }
    m.querySelector(".la-t").textContent = "Your edits to " + (what || "this") + " aren't saved. Keep them as a draft to finish later (Capture tab → Drafts), or leave without them.";
    m.hidden = false; m.style.display = "flex";
    const done = (v) => { m.style.display = "none"; document.removeEventListener("keydown", key, true); res(v); };
    const key = (e) => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(false); } else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); done("draft"); } };
    document.addEventListener("keydown", key, true);
    m.querySelector(".la-no").onclick = () => done(false); m.querySelector(".la-yes").onclick = () => done("leave"); m.querySelector(".la-draft").onclick = () => done("draft");
    m.onclick = (e) => { if (e.target === m) done(false); };
    setTimeout(() => m.querySelector(".la-draft").focus(), 30);
  });
}
function closeEditor(force) {
  $("prettyPop").hidden = true;
  if (!force && Editor.isDirty()) { leaveAsk("this picture").then(async (r) => { if (r === "draft") { try { await saveImageDraft(); } catch (e) { toast("The draft couldn't be saved: " + plain(e), true); return; } } if (r) closeEditor(true); }); return; }
  if (EDWIN) { editing = null; draftClear(); window.close(); return; }
  $("editor").hidden = true; document.body.style.overflow = ""; editing = null; draftClear(); refresh();
}
/* The phone's Back button: in the editor it goes back to the main screen (twice in a row when there are unsaved edits). */
window.__agcBack = () => { if ($("editor").hidden) return false; closeEditor(false); return true; };

/* ---- the draft: every change is written to a temporary copy, so an edit survives the app or the phone closing ---- */
const Draft = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open("agc-draft", 1); r.onupgradeneeded = () => r.result.createObjectStore("d"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = (mode, fn) => db().then((d) => new Promise((res, rej) => { const t = d.transaction("d", mode), q = fn(t.objectStore("d")); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
  return { put: (k, v) => tx("readwrite", (s) => s.put(v, k)), get: (k) => tx("readonly", (s) => s.get(k)), clear: () => tx("readwrite", (s) => s.clear()) };
})();
let draftTimer = 0, draftBase = null, draftBusy = false, draftAgain = false;
function draftSoon() { if (!editing || !Editor.isDirty()) return; clearTimeout(draftTimer); draftTimer = setTimeout(draftSave, 600); }
async function draftSave() {
  if (!editing || $("editor").hidden) return;
  if (draftBusy) { draftAgain = true; return; }
  draftBusy = true;
  try {
    const st = Editor.state();
    if (st.base !== draftBase) {            // the picture itself is only written again when it changed (opened, cropped, undone)
      const blob = await new Promise((res) => st.base.toBlob(res, "image/png"));
      if (!blob) throw new Error("no picture");
      await Draft.put("base", blob); draftBase = st.base;
    }
    await Draft.put("meta", { name: editing.name, id: editing.id || null, objs: st.objs, at: Date.now() });
  } catch (e) { /* storage full or unavailable: editing goes on without the safety copy */ }
  draftBusy = false;
  if (draftAgain) { draftAgain = false; draftSoon(); }
}
function draftClear() { clearTimeout(draftTimer); draftBase = null; Draft.clear().catch(() => {}); }
async function draftRestore() {
  try {
    const meta = await Draft.get("meta"), blob = await Draft.get("base");
    if (!meta || !blob || !$("editor").hidden) return;
    if (Date.now() - meta.at > 14 * 86400000) { draftClear(); return; }
    const url = URL.createObjectURL(blob), image = await loadImage(url); URL.revokeObjectURL(url);
    editing = { id: DESK ? meta.id : null, name: meta.name || "capture.png", link: "" };
    $("editor").hidden = false; document.body.style.overflow = "hidden";
    Editor.open($("edCanvas"), image, edChanged); Editor.load(meta.objs);
    draftBase = Editor.state().base;
    $("edPin").hidden = !DESK; layersShow(layersShown(), true); drawTools();
    toast("Your unfinished edit is back. Save it, or press Back twice to drop it.", false, 7000);
  } catch (e) {}
}
/* ---- Drafts: edits you chose to keep for later ("Save as draft" when leaving). Kept on this device, listed on the
   Capture tab. A picture's draft keeps the picture and the shapes on it; a video's draft keeps its parts, crop and
   settings (the recording itself stays in your captures). Saving the edit for real removes its draft. ---- */
const Drafts = (() => {
  let dbp = null;
  const db = () => dbp || (dbp = new Promise((res, rej) => { const r = indexedDB.open("agc-drafts", 1); r.onupgradeneeded = () => r.result.createObjectStore("d"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
  const tx = (mode, fn) => db().then((d) => new Promise((res, rej) => { const t = d.transaction("d", mode), q = fn(t.objectStore("d")); t.oncomplete = () => res(q && q.result); t.onerror = () => rej(t.error); }));
  return { put: (k, v) => tx("readwrite", (s) => s.put(v, k)), get: (k) => tx("readonly", (s) => s.get(k)), del: (k) => tx("readwrite", (s) => s.delete(k)), all: () => tx("readonly", (s) => s.getAll()) };
})();
const newDraftId = () => "d" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function thumbOf(src, w0, h0) {                  // a small JPEG of a picture, canvas or video frame for the Drafts list
  const k = Math.min(1, 360 / Math.max(1, w0, h0)), c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w0 * k)); c.height = Math.max(1, Math.round(h0 * k));
  try { c.getContext("2d").drawImage(src, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", 0.8); } catch (e) { return ""; }
}
async function saveImageDraft() {
  if (!editing) return;
  const st = Editor.state(), base = await new Promise((res) => st.base.toBlob(res, "image/png"));
  if (!base) throw new Error("the picture couldn't be read");
  const im = await loadImage(Editor.dataUrl()), id = editing.draftId || newDraftId();
  await Drafts.put(id, { id, kind: "image", name: editing.name, capId: editing.id || null, at: Date.now(), thumb: thumbOf(im, im.width, im.height), objs: st.objs, base });
  editing.draftId = id; Editor.saved();
  toast("Saved as a draft. Find it on the Capture tab under Drafts.", false, 5000);
  if (EDWIN) cap("notifyRefresh").catch(() => {});
}
async function saveVideoDraft() {
  if (!V.it) return;
  const m = vMedia(), id = V.draftId || newDraftId();
  const v = { parts: V.parts.map((p) => ({ a: p.a, b: p.b })), crop: V.crop, asp: V.asp, fmt: V.fmt, w: $("vW").value, spd: $("vSpd").value, fps: $("vFps").value, q: $("vQ").value, rev: $("vRev").checked, mute: $("vMute").checked };
  await Drafts.put(id, { id, kind: "video", name: V.it.name, capId: V.it.id, at: Date.now(), thumb: thumbOf(m, vW0(), vH0()), v });
  V.draftId = id; V.base = vSig();
  toast("Saved as a draft. Find it on the Capture tab under Drafts.", false, 5000);
  if (EDWIN) cap("notifyRefresh").catch(() => {});
}
function vApplyDraft(d) {
  const v = d.v || {};
  if (Array.isArray(v.parts) && v.parts.length) V.parts = v.parts.map((p) => ({ a: Math.max(0, Math.min(V.dur, +p.a || 0)), b: Math.max(0, Math.min(V.dur, +p.b || 0)) })).filter((p) => p.b - p.a >= 0.05);
  if (!V.parts.length) vWhole();
  V.sel = 0; V.pi = 0; V.crop = v.crop || null; V.asp = v.asp || "0"; if (v.fmt === "gif" || v.fmt === "mp4") V.fmt = v.fmt;
  for (const [k, id] of [["w", "vW"], ["spd", "vSpd"], ["fps", "vFps"], ["q", "vQ"]]) if (v[k] != null) $(id).value = v[k];
  $("vRev").checked = !!v.rev; $("vMute").checked = !!v.mute; vv().currentTime = V.parts[0].a;
  V.draftId = d.id; vLayout(); vDraw(); V.base = vSig();
}
async function resumeDraft(d) {
  if (d.kind === "video") {
    if (!DESK) throw new Error("Video drafts open in aGoldenCapture on Windows.");
    const r = await cap("item", { id: d.capId }).catch(() => ({}));
    if (!r.item || r.item.gone) throw new Error("The recording this draft was made from is gone, so the draft can't be opened.");
    return openVideoEditor(d.capId, d);
  }
  if (DESK && !EDWIN && d.capId && !(ST && ST.settings && ST.settings.editorWindow === false)) {
    const r = await cap("item", { id: d.capId }).catch(() => ({}));
    if (r.item) return cap("editWindow", { id: d.capId, draft: d.id });
  }
  const url = URL.createObjectURL(d.base); let image; try { image = await loadImage(url); } finally { URL.revokeObjectURL(url); }
  return openEditor(null, { image, name: d.name, capId: d.capId, draftId: d.id, objs: d.objs });
}
async function draftList() {
  let list = []; try { list = await Drafts.all(); } catch (e) {}
  return (list || []).filter((d) => DESK || d.kind !== "video").sort((a, b) => b.at - a.at);
}
async function loadDrafts() {
  const box = $("drafts"); if (!box) return;
  const list = await draftList();
  $("draftsBox").hidden = !list.length; box.textContent = "";
  for (const d of list) box.appendChild(draftCard(d));
  if (tab === "hist" && hist.kind === "draft") loadHist().catch(() => {});
}
function draftCard(d) {
  {
    const c = el("div", "it"), pv = el("div", "pv");
    if (d.thumb) { const im = el("img"); im.src = d.thumb; im.alt = ""; pv.appendChild(im); } else pv.appendChild(el("span", "big", d.kind === "video" ? "🎬" : "🖼️"));
    pv.appendChild(el("span", "tag link", "draft"));
    const open = async () => { try { await resumeDraft(d); } catch (e) { toast(plain(e), true, 8000); } };
    pv.onclick = open; c.appendChild(pv);
    const b = el("div", "b"); b.appendChild(el("div", "n", d.name)); b.firstChild.title = d.name;
    b.appendChild(el("div", "m", (d.kind === "video" ? (d.v && d.v.parts && d.v.parts.length > 1 ? d.v.parts.length + " parts · " : "") + "video edit" : "picture edit") + " · saved " + ago(d.at)));
    const acts = el("div", "acts");
    const go = el("button", "", "Continue editing"); go.type = "button"; go.onclick = open; acts.appendChild(go);
    let armed = 0; const del = el("button", "ghost", "Delete"); del.type = "button";
    del.onclick = async () => { if (Date.now() - armed > 4000) { armed = Date.now(); del.textContent = "Sure?"; setTimeout(() => (del.textContent = "Delete"), 4000); return; } await Drafts.del(d.id).catch(() => {}); toast("Draft deleted."); loadDrafts(); };
    acts.appendChild(del); b.appendChild(acts); c.appendChild(b); return c;
  }
}
/* the editor window's X on Windows: the app asks there, and "Save as draft" lands here */
window.__agcSaveDraft = async () => { try { if (editing && !$("editor").hidden) await saveImageDraft(); else if (V.it) await saveVideoDraft(); return true; } catch (e) { return false; } };
const pngName = (n) => String(n || "capture").replace(/\.[a-z0-9]+$/i, "") + ".png";
async function edSave(quiet) {
  if (editing && editing.draftId) { Drafts.del(editing.draftId).catch(() => {}); editing.draftId = null; }     // saved for real: its draft goes
  if (DESK) { const r = await cap("saveEdited", { id: editing.id, dataUrl: Editor.dataUrl() }); editing.id = r.item.id; editing.name = r.item.name; editing.link = ""; Editor.saved(); edChanged(); if (r.note) toast(r.note, false, 9000); else if (!quiet) toast("Saved."); return r.item; }
  if (window.AndroidNative && window.AndroidNative.saveData) {
    const r = await callAndroid("saveData", [Editor.dataUrl().split(",")[1], pngName(editing.name), "image/png"], 60000);
    if (!r || !r.ok) throw new Error((r && r.error) || "Couldn't save it."); Editor.saved(); edChanged(); if (!quiet) toast("Saved to Pictures/aGoldenCapture."); return r;
  }
  const a = el("a"); a.href = Editor.dataUrl(); a.download = pngName(editing.name); a.click(); Editor.saved(); edChanged();
}
/** "Save as…": pick the folder and the name. Windows: the usual save window. Phone: Android's own file picker. */
async function edSaveAs() {
  const name = pngName(editing.name);
  if (DESK) { const r = await cap("saveEditedAs", { dataUrl: Editor.dataUrl(), name }); if (r.cancelled) return; if (r.item) { editing.id = r.item.id; editing.name = r.item.name; editing.link = ""; if (editing.draftId) { Drafts.del(editing.draftId).catch(() => {}); editing.draftId = null; } } Editor.saved(); edChanged(); toast("Saved to " + r.file + (r.item ? ". A copy is in History." : ""), false, 6000); return; }
  if (window.AndroidNative && window.AndroidNative.saveDataAs) {
    const r = await callAndroid("saveDataAs", [Editor.dataUrl().split(",")[1], name, "image/png"], 600000);
    if (!r || r.cancelled) return; if (!r.ok) throw new Error(r.error || "Couldn't save it."); Editor.saved(); edChanged(); toast("Saved" + (r.name ? " as " + r.name : "") + "."); return;
  }
  if (window.showSaveFilePicker) {
    let h; try { h = await window.showSaveFilePicker({ suggestedName: name, types: [{ description: "PNG picture", accept: { "image/png": [".png"] } }] }); } catch (e) { return; }
    const w = await h.createWritable(); await w.write(await (await fetch(Editor.dataUrl())).blob()); await w.close(); Editor.saved(); edChanged(); toast("Saved."); return;
  }
  return edSave(false);
}
/* Hide personal info: Claude finds what could identify someone in the picture and it's blurred, each blur its own layer. */
/* Hide personal info (owner 12-10: it must hide everything it needs to, exactly). On Windows the words and where they are come
   from Windows' own text recognition (no internet), so each blur sits exactly on its text, even part of a long word:
   - rules that need no AI hide what's personal whatever the AI says: e-mail addresses, the account name in a user folder
     (C:\Users\<name>, /home/<name>), Windows account numbers (S-1-5-21-…), IP and MAC addresses, phone and card numbers, keys;
   - the AI gets the picture and the words read, and names the other personal text (names, street addresses, order numbers…)
     as written; that text is found in the words and blurred where it is. It gives boxes only for what isn't text (faces,
     signatures, handwriting) or text Windows couldn't read.
   Elsewhere (phone, no text recognition) the AI's boxes are used, as before. */
const HIDE_RULES = [
  ["email address", /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g],
  // also as Windows misreads it (owner 12-20): "C:Wsers\agoId", "psers\", a line that starts at "sers\", a name with a space in it (up to the next backslash)
  ["account name", /(?<=(?:(?:^|[^a-z])(?:lJ|[a-z])?\s?sers|[\\/]home)[\\/])(?!(?:Public|Default|All Users|Default User)(?:[\\/\s"]|$))[^\\/\s"'<>|:]+(?:(?: [^\\/\s"'<>|:]+)+(?=[\\/]))?/gi],
  ["Windows account number", /S-1-5-21(?:-\s?\d+){2,4}/g],
  ["IP address", /(?<![\w.])(?!127\.0\.0\.1\b|0\.0\.0\.0\b)(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)(?![\w.]*\d)/g],
  ["IP address", /(?<![\w:])(?:[0-9a-f]{1,4}:){5,7}[0-9a-f]{1,4}(?![\w:])/gi],
  ["MAC address", /(?<![\w:-])(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}(?![\w:-])/gi],
  ["phone number", /(?<![\w-])(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}(?![\w-])/g],
  ["key", /(?:sk-ant-[\w-]{10,}|sk-[\w-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_\w{20,}|xox[abpr]-[\w-]{10,}|AKIA[0-9A-Z]{16}|AIza[\w-]{30,}|eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{5,})/g],
  ["card number", /(?<!\d)(?:\d[ -]?){12,18}\d(?!\d)/g],
];
const luhn = (t) => { const d = t.replace(/\D/g, ""); let s = 0; for (let i = 0; i < d.length; i++) { let n = +d[d.length - 1 - i]; if (i % 2) { n *= 2; if (n > 9) n -= 9; } s += n; } return d.length >= 13 && s % 10 === 0; };
/** The words grouped into lines, each line's text with where each word starts in it. */
function hideLines(words) {
  const by = new Map(); for (const w of words) { if (!by.has(w.l)) by.set(w.l, []); by.get(w.l).push(w); }
  return [...by.values()].map((ws) => { ws.sort((a, b) => a.x - b.x); let text = ""; const at = []; for (const w of ws) { if (text) text += " "; at.push(text.length); text += w.t; } return { ws, at, text }; });
}
const measure = (() => { let g = null; return (t) => { if (!g) { g = document.createElement("canvas").getContext("2d"); g.font = "16px 'Segoe UI', system-ui, sans-serif"; } return g.measureText(t).width; }; })();
/** Boxes (picture pixels) over characters a..b of a line: a part of a word is placed by the width of the letters before it. */
function hideSpan(L, a, b, what) {
  const out = [];
  L.ws.forEach((w, i) => {
    const s = L.at[i], e = s + w.t.length; if (e <= a || s >= b) return;
    const from = Math.max(a, s) - s, to = Math.min(b, e) - s, full = measure(w.t) || 1;
    const x1 = from ? w.x + w.w * measure(w.t.slice(0, from)) / full : w.x, x2 = to < w.t.length ? w.x + w.w * measure(w.t.slice(0, to)) / full : w.x + w.w;
    const ch = w.w / Math.max(1, w.t.length) * 0.6;                     // a little over: never a letter left showing at either end
    out.push({ px: true, x: Math.max(w.x, x1 - (from ? ch : 0)), y: w.y, w: Math.min(w.x + w.w, x2 + (to < w.t.length ? ch : 0)) - Math.max(w.x, x1 - (from ? ch : 0)), h: w.h, what });
  });
  // one box per run of words on the line (the gaps between them hidden too)
  if (out.length < 2) return out;
  const x = Math.min(...out.map((o) => o.x)), r = Math.max(...out.map((o) => o.x + o.w)), y = Math.min(...out.map((o) => o.y)), bt = Math.max(...out.map((o) => o.y + o.h));
  return [{ px: true, x, y, w: r - x, h: bt - y, what }];
}
function hideByRules(lines) {
  const out = [];
  for (const L of lines) for (const [what, re] of HIDE_RULES) for (const m of L.text.matchAll(re)) {
    if (what === "card number" && !luhn(m[0])) continue;
    out.push(...hideSpan(L, m.index, m.index + m[0].length, what));
  }
  return out;
}
/** Text the AI named, found in the lines (letter case and spaces don't matter). */
function hideTexts(lines, texts) {
  const out = [], norm = (t) => String(t || "").toLowerCase();
  for (const it of texts || []) {
    const q = norm(it.text).trim(); if (q.length < 2) continue;
    for (const L of lines) { const t = norm(L.text); let i = t.indexOf(q); while (i >= 0) { out.push(...hideSpan(L, i, i + q.length, it.what)); i = t.indexOf(q, i + q.length); } }
  }
  return out;
}
const hideSame = (a, b) => b.px && Math.abs(a.x - b.x) < 3 && Math.abs(a.y - b.y) < 3 && Math.abs(a.w - b.w) < 3 && Math.abs(a.h - b.h) < 3;
/** Only the rules, no AI: the words Windows reads, checked for emails, account names, IP addresses, keys, numbers. */
/* what was found, for messages: kinds only, never the words themselves (they'd be on screen in plain text, owner 12-17),
   and several of your own words said once ("email address, words from your list") */
const kindsOf = (list) => { const n = new Map(); for (const b of list) { const w = String(b.what || ""); if (w) n.set(w, (n.get(w) || 0) + 1); }
  return [...n].map(([w, c]) => (w === "a word from your list" && c > 1 ? "words from your list" : w)).join(", "); };
async function edHideRules() {
  let words = null; try { words = (await cap("ocrWords", { dataUrl: Editor.dataUrl() })).words; } catch (e) {}
  if (!words) { toast("Windows' text recognition didn't answer, so nothing could be checked.", true); return null; }
  const boxes = []; for (const b of hideByRules(hideLines(words))) if (!boxes.some((o) => hideSame(o, b))) boxes.push(b);
  const n = boxes.length ? Editor.cover(boxes) : 0, kinds = kindsOf(boxes);
  if ($("edFound")) $("edFound").textContent = n ? "Found and blurred: " + kinds : "Nothing personal found.";
  toast(n ? "Blurred " + n + " thing" + (n > 1 ? "s" : "") + " (" + kinds + "). Each blur is a layer: remove any you don't want." + (AGC.on() ? "" : " Names, addresses and faces need AI: Settings → AI/Internet.") : "Nothing personal found by the rules.", false, 7000);
  return n;
}
async function edHide(beforeShare) {
  if (!AGC.ready()) { if (DESK) return edHideRules(); toast(AGC.on() ? "Finish setting up AI first: Settings → AI/Internet." : "AI is off: Settings → AI/Internet.", true); return null; }
  toast(AGC.name() + " is looking for personal info…", false, 60000);
  let words = null; try { if (DESK) words = (await cap("ocrWords", { dataUrl: Editor.dataUrl() })).words; } catch (e) {}
  const lines = words && words.length ? hideLines(words) : null, found = lines ? hideByRules(lines) : [];
  const box = { type: "object", properties: { x: { type: "number" }, y: { type: "number" }, w: { type: "number" }, h: { type: "number" }, what: { type: "string", description: "What it is, in 2-4 words (e.g. email address, full name, face)" } }, required: ["x", "y", "w", "h", "what"] };
  const props = { boxes: { type: "array", description: (lines ? "Only what isn't in the text list: faces, photos of people, signatures, handwriting, and personal text that the list misread or missed. " : "Every area to hide. ") + "Coordinates in thousandths of the picture's width (x, w) and height (y, h), 0 to 1000.", items: box } };
  if (lines) props.texts = { type: "array", description: "Each piece of personal text to hide, copied exactly as it is written in the text list (only the personal part, not the whole line).", items: { type: "object", properties: { text: { type: "string" }, what: { type: "string", description: "What it is, in 2-4 words" } }, required: ["text", "what"] } };
  const ask = "This screenshot is about to be shared publicly. Find everything that could identify or expose a real person or their computer: full names (not usernames that are clearly public handles unless they look like a real name), account names in folder paths, email addresses, street addresses, phone numbers, account, card or order numbers, Windows account numbers (S-1-5-21-…), IP or MAC addresses, passwords or keys, license plates, faces in photos, signatures, and private messages' content if names are visible next to them. Program names, app names, file names that say nothing about the person, versions and dates are not personal.";
  const list = lines ? "\n\nThe text Windows read in the picture, one line each:\n" + lines.map((L) => L.text).join("\n").slice(0, 30000) : "";
  const req = { model: "claude-sonnet-5-5", max_tokens: 3000, tool_choice: { type: "auto" }, system: "Answer only by calling the hide tool, with nothing else.",
    tools: [{ name: "hide", description: "Report what in the picture to blur.", input_schema: { type: "object", properties: props, required: lines ? ["texts", "boxes"] : ["boxes"] } }],
    messages: [{ role: "user", content: [
      { type: "image", source: { type: "base64", media_type: "image/jpeg", data: Editor.lookJpeg(1568) } },
      { type: "text", text: ask + (lines ? " Give personal text in \"texts\", copied from the list below; give \"boxes\" only for what isn't in the list." : " Give tight boxes around each item (each line of text separately).") + " If there's nothing, return empty lists." + list } ] }] };
  let r; try { r = await claude(req); }
  catch (e) { const m = e.body && e.body.error && (e.body.error.message || e.body.error); if (!found.length) { toast(typeof m === "string" ? m : plain(e), true); return null; } r = null; }
  const tool = ((r && r.content) || []).find((c) => c.type === "tool_use"), inp = (tool && tool.input) || {};
  const all = found.concat(lines ? hideTexts(lines, inp.texts) : [], inp.boxes || []), boxes = [];
  for (const b of all) if (!boxes.some((o) => hideSame(o, b))) boxes.push(b);
  const n = Editor.cover(boxes);
  if ($("edFound")) $("edFound").textContent = n ? "Found and blurred: " + [...new Set(boxes.map((b) => String(b.what || "").toLowerCase()).filter(Boolean))].slice(0, 6).join(", ") : "Nothing personal found.";
  const kinds = [...new Set(boxes.map((b) => String(b.what || "").toLowerCase()).filter(Boolean))].slice(0, 5).join(", ");
  toast(n ? "Blurred " + n + " thing" + (n > 1 ? "s" : "") + (kinds ? " (" + kinds + ")" : "") + ". Each blur is a layer: remove any you don't want." + (r ? "" : " (Only the rules ran: the AI didn't answer.)") : "Nothing personal found to hide.", false, 7000);
  return n;
}
const guard = (fn) => async (e) => { const b = e && e.currentTarget; if (b) b.disabled = true; try { await fn(); } catch (x) { toast(plain(x), true); } finally { if (b) b.disabled = false; edChanged(); } };
/* ✨ Make it pretty (owner 12-10): the choices are remembered for next time */
{ const P = Object.assign({ bg: "g1", pad: 8, rad: 12, shadow: false, frame: "none" }, store.get("pretty", {}) || {});
  const show = () => { $("ppPad").value = P.pad; $("ppRad").value = P.rad; $("ppShadow").checked = P.shadow; $("ppFrame").value = P.frame;
    $("ppBg").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.bg === P.bg)); };
  $("ppBg").onclick = (e) => { const b = e.target.closest("button"); if (b) { P.bg = b.dataset.bg; show(); } };
  $("edPretty").onclick = () => { show(); $("prettyPop").hidden = !$("prettyPop").hidden; fitPop($("prettyPop")); };
  $("ppNo").onclick = () => { $("prettyPop").hidden = true; };
  $("ppGo").onclick = () => { P.pad = +$("ppPad").value; P.rad = +$("ppRad").value; P.shadow = $("ppShadow").checked; P.frame = $("ppFrame").value; store.set("pretty", P);
    Editor.pretty({ pad: P.pad / 100, bg: P.bg, radius: P.rad, shadow: P.shadow, frame: P.frame }); $("prettyPop").hidden = true; edChanged(); };
}
/* Pop-ups fit the window at any text size (the page's zoom makes "vh" bigger than the window) */
function fitPop(p) { const z = parseFloat(getComputedStyle(document.documentElement).zoom) || 1, H = innerHeight / z, W = innerWidth / z;
  p.style.maxHeight = Math.max(160, H - 40) + "px"; p.style.maxWidth = Math.max(200, W - 40) + "px"; const q = p.querySelector(".lp-qr svg"); if (q) q.style.width = Math.max(90, Math.min(180, H * 0.3)) + "px"; }
$("edClose").onclick = () => closeEditor(false);
$("edUndo").onclick = () => Editor.undo(); $("edRedo").onclick = () => Editor.redo(); // The bin: removes the selected shape; with nothing selected it deletes the picture itself (second tap confirms).
let delArmed = 0;
$("edDel").onclick = guard(async () => {
  if (Editor.hasPick()) { Editor.remove(); return; }
  if (!editing) return;
  const canFile = DESK ? !!editing.id : !!(editing.uri && window.AndroidNative && window.AndroidNative.capDelete);
  if (Date.now() - delArmed > 4000) { delArmed = Date.now(); toast(canFile ? "Tap the bin again to delete this picture." : "Tap the bin again to throw this picture away (it isn't saved anywhere)."); return; }
  delArmed = 0;
  if (DESK && editing.id) { await cap("remove", { id: editing.id, file: true }); toast("Moved to the Recycle Bin."); }
  else if (canFile) { const r = await callAndroid("capDelete", [editing.uri], 15000); toast(r && r.ok ? "Deleted." : "The picture couldn't be deleted from the phone.", !(r && r.ok)); }
  else toast("Thrown away.");
  closeEditor(true);
});
$("edSave").onclick = guard(() => edSave(false));
$("edSaveAs").onclick = guard(() => edSaveAs());
$("edHide").onclick = guard(() => edHide(false));
/* Claude: with your own Claude API key (only to Anthropic), when Settings → Claude is on */
async function claude(req) {
  return AGC.ask("agoldencapture", req);          // Settings → AI/Internet: who answers
}
const aiOn = () => AGC.on();
function aiButtons() { $("edAi").hidden = !aiOn(); $("edHide").hidden = !aiOn(); }

/* ✨ Claude (editor): reads the picture and copies its text, translates it, explains what's in it, or names the capture
   (the name it's saved under). With your own Claude API key. */
const AI_DO = [
  ["text", "Copy the text", "Copy every piece of text in this screenshot, exactly as written, in reading order, keeping line breaks. Reply with only the text."],
  ["en", "Translate to English", "Translate all the text in this screenshot into natural English, in reading order, keeping line breaks. Reply with only the translation."],
  ["fr", "Traduire en français", "Traduis tout le texte de cette capture d'écran en français naturel du Québec, dans l'ordre de lecture, en gardant les retours de ligne. Réponds seulement avec la traduction."],
  ["explain", "Explain it", "Explain what this screenshot shows, in plain words, in 2 to 5 short sentences. If it shows an error or a problem, say what it means and what to try."],
  ["name", "Name it", "Give this screenshot a short file name (2 to 6 words, no file extension, no date) that says what it shows. Reply with only the name."],
];
async function edAi(kind) {
  if (!AGC.ready()) { toast(AGC.on() ? "Finish setting up AI first: Settings → AI/Internet." : "AI is off: Settings → AI/Internet.", true); return; }
  const it = AI_DO.find((x) => x[0] === kind);
  toast("✨ " + AGC.name() + " is reading the picture…", false, 60000);
  const req = { model: kind === "explain" ? "claude-sonnet-5-5" : "claude-haiku-5-5", max_tokens: 2500,
    messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: "image/jpeg", data: Editor.lookJpeg(1568) } }, { type: "text", text: it[2] }] }] };
  let r; try { r = await claude(req); }
  catch (e) { const m = e.body && e.body.error && (e.body.error.message || e.body.error); toast(typeof m === "string" ? m : plain(e), true); return; }
  const text = ((r && r.content) || []).filter((c) => c.type === "text").map((c) => c.text).join("").trim();
  if (!text) { toast("The AI sent nothing back.", true); return; }
  if (kind === "name") { editing.name = text.replace(/[\\/:*?"<>|\r\n]+/g, " ").replace(/\.(png|jpe?g)$/i, "").trim().slice(0, 80); edChanged(); toast("Named “" + editing.name + "”. It's saved under this name."); return; }
  if (kind === "text") { await copyText(text); toast("Copied the text (" + text.length + " characters)."); return; }
  aiShow(it[1], text);
}
function aiShow(title, text) {
  const o = el("div", "edok"); o.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px";
  const c = el("div", "card"); c.style.cssText = "max-width:720px;width:100%;max-height:85vh;display:flex;flex-direction:column;gap:10px";
  c.appendChild(el("div", "sec", "✨ " + title)); const t = el("div"); t.style.cssText = "white-space:pre-wrap;overflow:auto;line-height:1.5"; t.textContent = text; c.appendChild(t);
  const a = el("div", "acts"), cp = el("button", "", "Copy"), x = el("button", "ghost", "Close"); cp.type = x.type = "button";
  cp.onclick = async () => { await copyText(text); toast("Copied."); }; x.onclick = () => o.remove(); a.appendChild(cp); a.appendChild(x); c.appendChild(a);
  o.appendChild(c); o.onclick = (e) => { if (e.target === o) o.remove(); }; document.body.appendChild(o);
}
$("edAi").onclick = (e) => {
  const old = document.getElementById("aiMenu"); if (old) { old.remove(); return; }
  const m = el("div", "edok"); m.id = "aiMenu"; const r = e.currentTarget.getBoundingClientRect();
  m.style.cssText = "position:fixed;z-index:9998;left:" + Math.max(8, r.left) + "px;top:" + (r.bottom + 4) + "px;background:var(--card,#16181d);border:1px solid var(--line,#333);border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:4px;min-width:200px";
  for (const [k, label] of AI_DO) { const b = el("button", "ghost", label); b.type = "button"; b.style.textAlign = "left"; b.onclick = () => { m.remove(); guard(() => edAi(k))(); }; m.appendChild(b); }
  document.body.appendChild(m); setTimeout(() => document.addEventListener("click", function off(ev) { if (!m.contains(ev.target)) { m.remove(); document.removeEventListener("click", off); } }), 0);
};
$("edSave").className = "";      // Save is the main (gold) button
$("edLay").onclick = () => layersShow($("edLayers").hidden); $("lyClose").onclick = () => layersShow(false);
$("sEdLayers").checked = layersShown(); $("sEdLayers").onchange = () => layersShow($("sEdLayers").checked);
$("lyTop").onclick = () => Editor.raise("top"); $("lyUp").onclick = () => Editor.raise(1); $("lyDown").onclick = () => Editor.raise(-1); $("lyBottom").onclick = () => Editor.raise("bottom");
$("lyDup").onclick = () => Editor.duplicate(); $("lyDel").onclick = () => Editor.remove();
$("lyAll").onclick = () => { const l = Editor.layers(); Editor.hideAll(!(l.length && l.every((x) => x.hidden))); };
madeBox($("edCopy"));
{ const sm = $("sMadeWith"); if (sm) { sm.checked = madeOn(); sm.onchange = () => madeSet(sm.checked); } }
/* Settings → AI/Internet (owner 12-08): who answers ✨, the Internet switch, and what each one stops in this app */
try {
  AGC.mount($("agcBox"));
  AGC.aiUses(["✨ AI in the editor: copy the text in a picture, translate it, explain it, name it", "Hide personal info (blurs names, emails, numbers and faces it finds)", "Before sharing, hide personal info"]);
  AGC.netUses(["✨ AI through Claude, OpenRouter, Other service", "Getting tools (ffmpeg, gifski) with Get it"]);
  $("edHide").setAttribute("data-agai", ""); { const hs = $("hideShare"); if (hs) hs.closest("label").setAttribute("data-agai", ""); }
  window.addEventListener("agclaude-change", () => { try { aiButtons(); } catch (e) {} });
  aiButtons();
} catch (e) {}
$("edCopy").onclick = guard(async () => {
  const pic = await madeStamp(await Editor.blob(), "image/png");
  if (DESK) await cap("copyImage", { dataUrl: await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(pic); }) });
  else await navigator.clipboard.write([new ClipboardItem({ "image/png": pic })]);
  toast("Picture copied.");
});
$("edPin").onclick = guard(() => cap("pin", { dataUrl: Editor.dataUrl() }));
addEventListener("keydown", (e) => {
  if ($("editor").hidden || Editor.typing()) return;
  const k = e.key.toLowerCase(), mod = e.ctrlKey || e.metaKey;
  if (mod && k === "z") { e.preventDefault(); e.shiftKey ? Editor.redo() : Editor.undo(); }
  else if (mod && k === "y") { e.preventDefault(); Editor.redo(); }
  else if (mod && k === "s") { e.preventDefault(); $(e.shiftKey ? "edSaveAs" : "edSave").click(); }
  else if (mod && k === "c") { e.preventDefault(); $("edCopy").click(); }
  else if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== "color") return;      // typing a layer's name
  else if (mod && k === "d") { e.preventDefault(); Editor.duplicate(); }
  else if (mod && (k === "]" || k === "}")) { e.preventDefault(); Editor.raise(e.shiftKey ? "top" : 1); }
  else if (mod && (k === "[" || k === "{")) { e.preventDefault(); Editor.raise(e.shiftKey ? "bottom" : -1); }
  else if (!mod && k === "l" && !e.altKey) { e.preventDefault(); layersShow($("edLayers").hidden); }
  else if (k.startsWith("arrow") && Editor.hasPick()) { const n = e.shiftKey ? 10 : 1; if (Editor.nudge(k === "arrowleft" ? -n : k === "arrowright" ? n : 0, k === "arrowup" ? -n : k === "arrowdown" ? n : 0)) e.preventDefault(); }
  else if (k === "delete" || k === "backspace") { if (Editor.remove()) e.preventDefault(); }
  else if (k === "enter" && Editor.cropping()) { e.preventDefault(); Editor.cropApply(); }
  else if (k === "escape" && Editor.cropping()) { e.preventDefault(); Editor.setTool("move"); drawTools(); edChanged(); }
  else if (k === "escape" && Editor.hasPick()) { e.preventDefault(); Editor.pick(-1); }      // first Esc lets go of the selected shape
  else if (k === "escape") { e.preventDefault(); closeEditor(false); }
});
// paste a picture anywhere to open it in the editor
addEventListener("paste", async (e) => {
  const f = [...((e.clipboardData && e.clipboardData.files) || [])].find((x) => x.type.startsWith("image/"));
  if (!f || !$("editor").hidden) return;
  e.preventDefault(); openFile(f);
});
async function openFile(f) {
  try {
    const url = URL.createObjectURL(f), image = await loadImage(url);
    if (DESK) { const c = document.createElement("canvas"); c.width = image.naturalWidth; c.height = image.naturalHeight; c.getContext("2d").drawImage(image, 0, 0); const r = await cap("importImage", { dataUrl: c.toDataURL("image/png") }); URL.revokeObjectURL(url); return openEditor(r.item.id); }
    await openEditor(null, { image, name: f.name });
    if (editing) editing.uri = /^content:\/\/media\//.test(f.srcUri || "") ? f.srcUri : "";      // a picture in the phone's gallery: the bin can delete it
  } catch (e) { toast(plain(e), true); }
}

/* ------------------------------------------------------------------ settings (Windows) */
const KEYNAMES = { region: "Capture a region", fixed: "Capture the set region", window: "Capture the active window", full: "Capture the full screen", scroll: "Scrolling capture (press again to start, then to stop)", record: "Record a video (press again to stop)", pause: "Pause or resume the recording", gif: "Record a GIF (press again to stop)", color: "Pick a colour", ocr: "Text from the screen", qr: "Read a QR code" };
function accel(e) {
  const k = e.key; if (["Control", "Shift", "Alt", "Meta"].includes(k)) return null;
  const mods = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift", e.metaKey && "Super"].filter(Boolean);
  let key = k.length === 1 ? k.toUpperCase() : { PrintScreen: "PrintScreen", " ": "Space", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Escape: "Esc", Enter: "Return" }[k] || k;
  if (e.code && /^Digit\d$/.test(e.code)) key = e.code.slice(5); if (e.code && /^Numpad\d$/.test(e.code)) key = "num" + e.code.slice(6);
  if (!/^(F\d{1,2}|PrintScreen|Insert|Home|End|PageUp|PageDown|Pause|ScrollLock)$/.test(key) && !mods.length) return "";      // a plain letter would hijack typing
  return mods.concat(key).join("+");
}
function drawSettings() {
  if (!DESK || !ST) return;
  const s = ST.settings;
  document.querySelectorAll("#setDesk input[type=checkbox][data-k]").forEach((c) => { c.checked = !!(c.dataset.g ? s[c.dataset.g][c.dataset.k] : s[c.dataset.k]); });
  { const box = $("afterBy"), by = s.afterBy || {}; box.textContent = "";
    for (const [m, label] of [["region", "Region"], ["window", "Window"], ["full", "Full screen"], ["fixed", "Set region"], ["scroll", "Scrolling capture"]]) {
      if (ST && ST.platform === "linux" && (m === "window" || m === "scroll")) continue;
      const d = el("div"), l = el("label", "f", label), sel = document.createElement("select"); l.htmlFor = "ab_" + m; sel.id = "ab_" + m;
      for (const [v, t] of [["", "Same as above"], ["edit", "Open it in the editor"], ["copy", "Only copy it"], ["save", "Only save it"]]) { const o = document.createElement("option"); o.value = v; o.textContent = t; sel.appendChild(o); }
      sel.value = by[m] || ""; sel.onchange = () => setOne({ afterBy: { [m]: sel.value } }); d.append(l, sel); box.appendChild(d);
    } }
  (window.drawExt = () => cap("extInfo").then((x) => { const k = $("extInfo"); k.textContent = ""; const f = el("code", null, x.folder); f.style.cssText = "user-select:all;word-break:break-all"; k.append(el("div", null, "Folder: "), el("div", x.port ? "ok" : "bad", x.port ? "The app is ready for it (this computer only)." : !x.on ? "Off: nothing listens. Turn it on above." : "Not ready: restart aGoldenCapture.")); k.firstChild.appendChild(f); }).catch(() => {}))();
  cap("textInfo").then((t) => { $("textInfo").textContent = !t.can ? "Needs Windows." : !t.on ? "" : t.total ? "Read " + t.read + " of " + t.total + " screenshots" + (t.read < t.total ? " (the rest, one by one in the background)" : "") + "." : "No screenshots yet."; }).catch(() => {});
  fillScreens();
  $("sDelay").value = String(s.delay); $("sFps").value = String(s.recFps); $("sGifFps").value = String(s.gifFps); $("sGifW").value = String(s.gifWidth);
  $("sFolder").textContent = ST.folder + (ST.folderCustom ? "" : ST.folderOld ? " (older default, still in use)" : " (default)"); $("sDefault").hidden = !ST.folderCustom && !ST.folderOld; $("sDefault").textContent = ST.folderOld ? "Move to the aGolden folder" : "Use the default";
  qualBlock($("qualDesk"), s, false, async (p) => { await setOne(p); drawSettings(); });
  sortBlock($("sortDesk"), Object.assign({ date: "month", app: false, type: false }, s.sort), false, async (p) => { await setOne({ sort: p }); drawSettings(); });
  const fx = s.fixed;
  $("fixedInfo").textContent = fx ? fx.width + " × " + fx.height + " pixels, " + fx.x + " from the left and " + fx.y + " from the top of its screen." : "Not set yet. The first press of its hotkey also asks for it.";
  $("fixedSet").textContent = fx ? "Change the region…" : "Set the region…"; $("fixedClear").hidden = !fx;
  // Take over the Print screen key (Windows only)
  if (ST.platform === "windows") {
    $("prtBox").hidden = false; $("sPrt").checked = !!s.prtTake; $("prtRow").hidden = !s.prtTake;
    const sel = $("sPrtAct"); if (!sel.options.length) for (const k of PRT_ACTS) { const o = el("option", null, KEYNAMES[k].replace(/ \(.*\)$/, "")); o.value = k; sel.appendChild(o); }
    sel.value = s.prtAction || "region";
    const n = $("prtNote"); n.hidden = !(s.prtTake && (ST.snip || ST.hotkeyFail.prt));
    n.textContent = ST.hotkeyFail.prt ? "Another program holds the Print screen key (ShareX, Lightshot…). Close it, then turn this off and on again." : "Windows still opens its own tool: sign out of Windows and back in once (or restart).";
  }
  $("keysFixRow").hidden = ST.platform === "android";      // the phone has no capture keys
  const box = $("keys"); box.textContent = "";
  for (const k of Object.keys(KEYNAMES).filter((x) => !WIN_ONLY().includes(x))) {
    box.appendChild(el("span", null, KEYNAMES[k]));
    const i = el("input"); i.type = "text"; i.readOnly = true; i.value = s.hotkeys[k] || ""; i.placeholder = "none";
    const take = async (e) => { e.preventDefault(); let a = e.key === "Backspace" || e.key === "Delete" ? "" : accel(e); if (a === null) return; if (a === "" && e.key !== "Backspace" && e.key !== "Delete") { toast("Add Ctrl, Alt or Shift (or use a key like PrintScreen or F9)."); return; }
      const r = await cap("settings", { hotkeys: { [k]: a } }); ST.settings = r.settings; ST.hotkeyFail = r.hotkeyFail; drawSettings(); drawActions(); i.blur(); };
    i.onkeydown = take;
    i.onkeyup = (e) => { if (e.key === "PrintScreen") take(e); };      // Windows only tells a page about PrintScreen when the key comes back up
    i.onfocus = () => { i.placeholder = "press the keys…"; }; i.onblur = () => { i.placeholder = "none"; };
    box.appendChild(i);
    if (s.prtTake && ST.platform === "windows" && /^printscreen$/i.test(s.hotkeys[k] || "")) i.title = "Waits while “Take over the Print screen key” is on (Print screen does what you picked there)";
    const x = el("button", "ghost small", "Clear"); x.type = "button"; x.onclick = async () => { const r = await cap("settings", { hotkeys: { [k]: "" } }); ST.settings = r.settings; ST.hotkeyFail = r.hotkeyFail; drawSettings(); drawActions(); }; box.appendChild(x);
    if (!s.prtTake && !ST.hotkeyFail[k] && ST.snip && !box.querySelector(".snipNote") && /PrintScreen/.test(s.hotkeys[k] || "")) {
      // registered fine, yet Windows opens its own Snipping Tool on Print screen
      const d = el("div", "bad snipNote", "Windows is set to open its own Snipping Tool with the Print screen key, so that tool appears instead of aGoldenCapture. ");
      const b = el("button", "ghost small", "Give the key to aGoldenCapture"); b.type = "button"; b.style.marginLeft = "6px";
      b.onclick = async () => { b.disabled = true; try { const r = await cap("freePrintScreen"); ST.hotkeyFail = r.hotkeyFail; ST.snip = r.snip; drawSettings(); drawActions(); toast("Done. If Print screen still opens Windows' tool, sign out of Windows and back in (or restart).", false, 9000); } catch (e) { toast(plain(e), true); } };
      d.appendChild(b); box.appendChild(d);
    }
    if (ST.hotkeyFail[k]) {
      const prt = /PrintScreen/.test(s.hotkeys[k]);
      const d = el("div", "bad", s.hotkeys[k] + " is taken by Windows or another program. " + (prt ? "Windows keeps the Print screen key for its own Snipping Tool (Settings > Accessibility > Keyboard > \"Use the Print screen key to open screen capture\"). Another capture program that's still running (ShareX, Lightshot…) can hold it too. " : "Pick other keys."));
      if (prt) { const b = el("button", "ghost small", "Turn that Windows setting off and try again"); b.type = "button"; b.style.marginLeft = "6px";
        b.onclick = async () => { b.disabled = true; try { const r = await cap("freePrintScreen"); ST.hotkeyFail = r.hotkeyFail; drawSettings(); drawActions();
          toast(Object.keys(r.hotkeyFail).length ? "The setting is off, but Windows still holds the key. Sign out of Windows and back in (or restart), then open aGoldenCapture again." : "Done. The Print screen hotkeys work now.", Object.keys(r.hotkeyFail).length > 0, 9000); } catch (e) { toast(plain(e), true); } };
        d.appendChild(b); }
      box.appendChild(d);
    }
  }
}
if (DESK) {
  $("fixedSet").onclick = async () => { try { const r = await cap("setFixed"); ST.settings = r.settings; drawSettings(); toast(r.set ? "Region set." : "Nothing was changed."); } catch (e) { toast(plain(e), true); } };
  $("fixedClear").onclick = async () => { try { const r = await cap("clearFixed"); ST.settings = r.settings; drawSettings(); } catch (e) { toast(plain(e), true); } };
}
const PRT_ACTS = ["region", "full", "window", "fixed", "scroll", "record", "gif", "ocr"];
if (DESK) {
  $("sPrt").onchange = async () => { const c = $("sPrt"); c.disabled = true; await setOne({ prtTake: c.checked }); c.disabled = false; try { ST = Object.assign(ST, await cap("state")); } catch (e) {} drawSettings(); drawActions();
    toast(c.checked ? "Print screen is aGoldenCapture's now." : "Print screen is back to Windows' setting."); };
  $("keysFix").onclick = async () => { const b = $("keysFix"); b.disabled = true;
    try { const r = await cap("resetKeys"); ST.hotkeyFail = r.hotkeyFail || {}; drawSettings(); drawActions();
      const bad = Object.keys(ST.hotkeyFail).length;
      toast(r.recording ? "A recording is in progress: stop it first, then press this again." : bad ? "Done, but " + (bad === 1 ? "one key is" : bad + " keys are") + " still held by Windows or another program (see the note next to it)." : "Done. The capture keys are ready again.", !!(r.recording || bad), 8000); }
    catch (e) { toast(plain(e), true); } b.disabled = false; };
  $("prtOpen").onclick = async () => { try { const r = await cap("openSnipSetting"); if (!r.ok) toast("Windows didn't open its Settings page" + (r.error ? ": " + r.error : "."), true); } catch (e) { toast(plain(e), true); } };
  $("sPrtAct").onchange = async () => { await setOne({ prtAction: $("sPrtAct").value }); drawSettings(); };
}
async function setOne(patch) { try { const r = await cap("settings", patch); ST.settings = r.settings; ST.hotkeyFail = r.hotkeyFail; } catch (e) { toast(plain(e), true); } }
document.querySelectorAll("#setDesk input[type=checkbox][data-k]").forEach((c) => (c.onchange = () => { setOne(c.dataset.g ? { [c.dataset.g]: { [c.dataset.k]: c.checked } } : { [c.dataset.k]: c.checked }); if (c.dataset.k === "extOn" && window.drawExt) setTimeout(window.drawExt, 500); }));
if ($("extOpen")) $("extOpen").onclick = () => cap("openExtFolder").catch((e) => toast(plain(e), true));
$("sDelay").onchange = () => setOne({ delay: +$("sDelay").value });
// which screen Full screen takes (shown with two screens or more; the tray offers each one too)
async function fillScreens() { if (!DESK) return; try { const r = await cap("screens"); const sel = $("sFull"); sel.textContent = "";
  for (const [v, t] of [["mouse", "The screen the mouse is on"]].concat(r.list.map((x) => [x.id, x.label]), [["all", "All screens in one picture"]])) { const o = document.createElement("option"); o.value = v; o.textContent = t; sel.appendChild(o); }
  sel.value = r.pick === "all" || r.list.some((x) => x.id === r.pick) ? r.pick : "mouse"; $("sFullRow").hidden = r.list.length < 2; $("sFullRow").style.display = r.list.length < 2 ? "none" : "flex"; } catch {} }
$("sFull").onchange = () => setOne({ fullScreen: $("sFull").value }); $("sFps").onchange = () => setOne({ recFps: +$("sFps").value });
$("sGifFps").onchange = () => setOne({ gifFps: +$("sGifFps").value }); $("sGifW").onchange = () => setOne({ gifWidth: +$("sGifW").value });
// the start setup shows Settings' cards (Hotkeys, Files…) one by one: they're drawn for each of its screens
window.addEventListener("ag-setup-screen", async () => { try { if (DESK && !ST) ST = await cap("state"); drawSettings(); } catch (e) { } });
$("sPick").onclick = async () => { const r = await cap("pickFolder"); ST.folder = r.folder; ST.folderCustom = !!r.custom; ST.folderOld = !!r.old; drawSettings(); };
$("sDefault").onclick = async () => { const r = await cap("defaultFolder"); ST.folder = r.folder; ST.folderCustom = false; ST.folderOld = !!r.old; drawSettings(); };
$("sOpen").onclick = () => cap("openFolder");

/* ------------------------------------------------------------------ the Capture tab */
/* ------------------------------------------------------------------ phone: catching screenshots, root capture, full page */
const PHONE = !!(window.AndroidNative && window.AndroidNative.capGet);
/* phone + tablet round (owner 12-19, mock-up pick B): the width classes for the pictures' columns (cpP phone, cpT tablet,
   cpN a small phone at big text); text size zooms the page, so the width is read in the page's own pixels */
function cpFit() { if (DESK) return; const w = innerWidth / (parseFloat(getComputedStyle(document.documentElement).zoom) || 1), c = document.body.classList; c.toggle("cpP", w < 600); c.toggle("cpT", w >= 600); c.toggle("cpN", w < 330); }
cpFit(); addEventListener("resize", cpFit); setTimeout(cpFit, 500);
/* "Sort into folders": buttons for the date folders (no long drop-down), switches for the program and the kind */
function sortBlock(box, cur, phone, set) {
  box.textContent = "";
  const t = el("div", "dim", "Sort into folders"); t.style.cssText = "margin:12px 0 6px;font-weight:700;color:inherit"; box.appendChild(t);
  const row = el("div", "seg"); row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px";
  for (const [v, n] of [["none", "No date folders"], ["year", "By year"], ["month", "By month"], ["day", "By day"]]) {
    const b = el("button", "ghost small" + (cur.date === v ? " on" : ""), n); b.type = "button";
    if (cur.date === v) { b.style.background = "var(--gold, #e3b341)"; b.style.color = "#17120b"; b.style.borderColor = "transparent"; }
    b.onclick = () => set({ date: v }); row.appendChild(b);
  }
  box.appendChild(row);
  const sw = (k, label, note) => { const l = el("label", "toggle"), c = el("input"); c.type = "checkbox"; c.checked = !!cur[k]; c.onchange = () => set({ [k]: c.checked }); l.appendChild(c); l.appendChild(document.createTextNode(" " + label + " ")); if (note) l.appendChild(el("span", "dim", note)); box.appendChild(l); };
  sw("app", "A folder for each program", phone ? "(the app that was on screen; needs root)" : "(the one in front when you captured)");
  if (!phone) sw("type", "Separate folders for screenshots, videos and GIFs", "");
  const ex = el("div", "dim small"), parts = [phone ? "Screenshots" : "aGoldenCapture"];
  if (!phone && cur.type) parts.push("Screenshots"); if (cur.app) parts.push(phone ? "Chrome" : "Brave Browser");
  const d = new Date(), z = (n) => String(n).padStart(2, "0");
  if (cur.date === "year") parts.push(d.getFullYear()); else if (cur.date === "month") parts.push(d.getFullYear() + "-" + z(d.getMonth() + 1)); else if (cur.date === "day") parts.push(d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()));
  ex.textContent = "Example: " + parts.join(phone ? "/" : "\\") + (phone ? "/" : "\\") + "Capture.png"; ex.style.marginTop = "4px"; box.appendChild(ex);
}
/* Quality presets: one tap sets the video sharpness, frame rates and GIF size together. Changing one of those by hand shows "Custom". */
const QUAL = [
  ["small", "Small files", "30 fps video, light bitrate · GIF 15 fps, 480 px", { recQuality: "small", recFps: 30, gifFps: 15, gifWidth: 480 }],
  ["balanced", "Balanced", "30 fps, normal bitrate · GIF 20 fps, 720 px", { recQuality: "balanced", recFps: 30, gifFps: 20, gifWidth: 720 }],
  ["high", "High", "60 fps, high bitrate · GIF 25 fps, 960 px", { recQuality: "high", recFps: 60, gifFps: 25, gifWidth: 960 }],
  ["best", "Best", "60 fps, very high bitrate · GIF 30 fps, full size", { recQuality: "best", recFps: 60, gifFps: 30, gifWidth: 0 }],
];
function qualBlock(box, cur, phone, set) {
  box.textContent = "";
  const t = el("div", "dim", "Quality"); t.style.cssText = "margin:10px 0 6px;font-weight:700;color:inherit"; box.appendChild(t);
  const row = el("div"); row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px";
  const match = (q) => phone ? cur.recQuality === q[0] : Object.entries(q[3]).every(([k, v]) => cur[k] === v);
  const on = QUAL.find(match);
  for (const q of QUAL) {
    const b = el("button", "ghost small", q[1]); b.type = "button"; b.title = phone ? q[1] : q[2];
    if (q === on) { b.style.background = "var(--gold, #e3b341)"; b.style.color = "#17120b"; b.style.borderColor = "transparent"; }
    b.onclick = () => set(phone ? { recQuality: q[0] } : q[3]); row.appendChild(b);
  }
  box.appendChild(row);
  const d = el("div", "dim small", on ? (phone ? { small: "Screen recordings at 4 Mb/s: small files.", balanced: "Screen recordings at 12 Mb/s.", high: "Screen recordings at 20 Mb/s: sharper, bigger files.", best: "Screen recordings at 40 Mb/s: sharpest, biggest files." }[on[0]] : on[2]) : "Custom: set by hand below.");
  d.style.marginTop = "4px"; box.appendChild(d);
}
function drawPhone() {}

addEventListener("agphone", () => drawActions());      // the new Android look: line icons
const WIN_ONLY = () => (ST && ST.platform === "linux" ? ["window", "ocr", "scroll"] : []);
function drawActions() {
  const box = $("capActs"); box.textContent = "";
  const add = (icon, name, hintText, key, fn) => { const b = el("button", "act"); b.type = "button"; b.dataset.k = name; const ic = el("i", null, icon); if (window.agPhone && agPhone.on) { ic.innerHTML = agPhone.icon(icon); ic.style.color = "var(--dim)"; } b.appendChild(ic); const t = el("span"); t.appendChild(document.createTextNode(name)); const sm = el("small", null, hintText); if (key) { sm.appendChild(document.createTextNode(" ")); sm.appendChild(el("kbd", null, key)); } t.appendChild(sm); b.appendChild(t); b.onclick = fn; box.appendChild(b); };
  if (DESK) {
    for (const [mode, icon, name, hintText] of ACTIONS.filter((a) => !WIN_ONLY().includes(a[0]))) add(icon, name, hintText, ST && ST.settings.hotkeys[mode] && !ST.hotkeyFail[mode] ? ST.settings.hotkeys[mode] : "", () => cap("capture", { mode }).catch((e) => toast(plain(e), true)));
    add("📜", "Full page", "A whole web page: the browser extension's button", "Alt+Shift+P", () => { show("set"); setTimeout(() => { const c = $("extCard"); if (c) { c.scrollIntoView({ block: "center" }); c.classList.add("flashOnce"); setTimeout(() => c.classList.remove("flashOnce"), 1600); } }, 200); });
    add("📋", "From the clipboard", "Edit a copied picture", "", async () => { const r = await cap("fromClipboard"); if (r.item) openEditor(r.item.id); else toast("There's no picture on the clipboard."); });
  }
  if (PHONE) {
    add("📜", "Full page capture", "Starts in 4 seconds: switch to the page you want. Needs root", "", async () => { const r = await callAndroid("capSet", ["long", ""], 8000); toast(r && r.ok ? "Switch to the page now. It will scroll by itself in 4 seconds." : "Couldn't start it.", !(r && r.ok), 5000); });
  }
  if (PHONE) {
    add("🎥", "Record the screen", "Starts in 4 seconds. Stop it from the notification. Picture only, no sound. Needs root", "", async () => { const r = await callAndroid("capSet", ["rec", ""], 8000); toast(r && r.ok ? "Recording starts in 4 seconds. Pull down the notifications to stop it." : "Couldn't start it.", !(r && r.ok), 5000); });
  }
  add("📂", "Open a picture", DESK ? "Edit a file from this PC" : "Edit it, then save it", "", () => $("pickFile").click());
  $("capHint").textContent = DESK ? "aGoldenCapture keeps running in the tray when you close this window, so the hotkeys always work. Right-click the tray icon for the same actions." : "";
}
$("pickFile").onchange = () => { const f = $("pickFile").files[0]; $("pickFile").value = ""; if (f) openFile(f); };

/* ------------------------------------------------------------------ this computer on its own (LOCAL): Settings → Claude and Tools */
function localStart() {
  aiButtons(); $("toolAgain").onclick = loadTools; loadTools();
}
async function loadTools() { try { drawToolList(await window.native.tools()); } catch (e) { $("toolList").textContent = plain(e); } }
function drawToolList(list) {
  const box = $("toolList"); box.textContent = "";
  for (const t of list || []) {
    const row = el("div"); row.dataset.tool = t.key; row.style.cssText = "padding:8px 0;border-bottom:1px solid var(--line)";
    const head = el("div"); head.append(el("b", null, t.name), document.createTextNode(" · " + t.for));
    const where = { chosen: "Your choice: ", own: "Got with Get it: ", installed: "Found: ", path: "Found (PATH): " }[t.how] || "Found: ";
    const st = el("div", "kv dim", t.path ? where + t.path : "Not found on this computer."); st.style.cssText = "margin-top:2px;font-size:13px";
    row.append(head, st);
    if (!t.path && t.looked && t.looked.length) { const lk = el("div", "kv dim", "Looked in: " + t.looked.join(" · ")); lk.style.cssText = "font-size:12px;margin-top:2px;overflow-wrap:anywhere"; row.append(lk); }
    const acts = el("div", "acts"); acts.style.marginTop = "6px";
    if (!t.path && t.get) { const g = el("button", "small", "Get it"); g.type = "button"; g.onclick = () => getTool(t, g, st); acts.append(g); }
    if (!t.path && t.apt) { const c = el("code", null, t.apt); c.style.cssText = "user-select:all;font-size:12.5px"; const s = el("div", "kv dim", "Install it with: "); s.append(c); row.append(s); }
    // a copy already on this computer, anywhere: remembered on this device only
    { const ch = el("button", "ghost small", t.path ? "Use another file…" : "Choose a file…"); ch.type = "button"; ch.onclick = async () => { const r = await window.native.toolChoose(t.key); if (r && r.ok) { toast(t.name + ": " + r.path); loadTools(); } else if (r && r.error) toast(r.error, true); }; acts.append(ch); }
    if (t.chosen) { const fg = el("button", "ghost small", "Forget my choice"); fg.type = "button"; fg.onclick = async () => { await window.native.toolForget(t.key); loadTools(); }; acts.append(fg); }
    if (!t.path) { const w = el("button", "ghost small", "Its website"); w.type = "button"; w.onclick = () => window.native.toolSite(t.key); acts.append(w); }
    row.append(acts);
    box.append(row);
  }
}
async function getTool(t, btn, st) {
  if (typeof AGC !== "undefined" && !AGC.net()) { toast("Internet is off in this app (Settings → AI/Internet): Get it downloads the tool.", true); return; }
  btn.disabled = true; st.textContent = "Finding its newest official download…";
  const i = await window.native.toolInfo(t.get);
  if (!i || !i.ok) { st.textContent = "Couldn't find its download: " + ((i && i.error) || "no answer") + " Its website has it."; btn.disabled = false; return; }
  if (!(await askYesNo(t.name + " " + i.version + ": this downloads " + i.file + " (" + (i.size ? fmtSize(i.size) : "size unknown") + ") from " + i.host + ", into " + (i.folder || "the aGolden tools folder") + ". It's checked against the SHA-256 GitHub gives for it, then goes into the aGolden tools folder (shared by every aGolden app on this computer) (nothing is installed in the system).", "Download it", "Not now"))) { st.textContent = "Not found on this computer."; btn.disabled = false; return; }
  const off = window.native.onToolProgress((k, pct, msg) => { if (k === t.get) st.textContent = msg + (pct ? " " + pct + "%" : ""); });
  try {
    const r = await window.native.toolGet(t.get);
    if (!r || !r.ok) { st.textContent = "It didn't work: " + ((r && r.error) || "no answer"); return; }
    st.textContent = "Ready."; loadTools();
  } finally { off(); btn.disabled = false; }
}
function askYesNo(text, yes, no) {
  return new Promise((done) => {
    const d = el("dialog"); d.style.cssText = "background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;padding:18px;max-width:460px";
    d.append(el("div", null, text)); const row = el("div", "acts"); row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:14px";
    const mk = (l, cls, v) => { const b = el("button", cls, l); b.type = "button"; b.onclick = () => { d.close(); d.remove(); done(v); }; row.append(b); };
    mk(no, "ghost small", false); mk(yes, "small", true); d.addEventListener("cancel", () => { d.remove(); done(false); });
    d.append(row); document.body.append(d); d.showModal();
  });
}

/* ------------------------------------------------------------------ tabs, start */
function show(t) {
  tab = t;
  for (const b of $("tabs").children) b.classList.toggle("on", b.dataset.tab === t);
  for (const s of ["cap", "hist", "set"]) $("tab-" + s).hidden = s !== t;
  if (t === "hist") loadHist().catch((e) => toast(plain(e), true));
  if (t === "set") drawSettings();
}
$("tabs").onclick = (e) => { const b = e.target.closest("button[data-tab]"); if (b) show(b.dataset.tab); };
$("histMore").onclick = () => loadHist(true);

(async () => {
  if (EDWIN) {                       // the editor's own window: nothing else of the app runs here
    document.body.classList.add("edwin");
    aiButtons();
    $("edClose").textContent = "✕ Close"; $("edClose").title = "Close this window";
    addEventListener("beforeunload", (e) => { if ((editing && Editor.isDirty()) || vDirty()) { e.preventDefault(); e.returnValue = ""; } });
    try { ST = await cap("state"); } catch (e) { }
    let kind = "image"; try { const r = await cap("item", { id: EDWIN }); if (r.item) kind = r.item.kind; } catch (e) { }
    const dq = new URLSearchParams(location.search).get("draft"); let draft = null;
    if (dq) { try { draft = await Drafts.get(dq); } catch (e) { } }
    if (kind === "video" || kind === "gif") { $("vClose").textContent = "✕ Close"; await openVideoEditor(EDWIN, draft); }
    else if (draft && draft.base) { try { await resumeDraft(draft); } catch (e) { toast(plain(e), true); } }
    else await openEditor(EDWIN, null, new URLSearchParams(location.search).get("check") === "1");
    return;
  }
  $("tabHist").hidden = !DESK; $("setDesk").hidden = !DESK;
  initUpdates();
  ["dragover", "drop"].forEach((t) => document.addEventListener(t, (e) => { e.preventDefault(); if (t === "drop") { const f = [...(e.dataTransfer.files || [])].find((x) => x.type.startsWith("image/")); if (f) openFile(f); } }));

  if (DESK) {
    try { ST = await cap("state"); } catch (e) { toast(plain(e), true); }
    try { drawSettings(); } catch (e) { }      // Settings' cards filled in now (the start setup shows them before Settings is ever opened)
    window.native.onCap((name, d) => {
      if (name === "captured") {
        refresh();
        if (d.edit && d.item.kind === "image") openEditor(d.item.id);
        else if (d.gif) makeGif(d.item, d.gif);
      } else if (name === "info") { toast(String((d && d.text) || ""), false, 9000);
      } else if (name === "problem") { toast(String((d && d.text) || "Something went wrong."), true, 15000);
      } else if (name === "needTool") { if (window.agNeedTool) agNeedTool(d.feature, d.tool, d.key); else toast(d.feature + " needs " + d.tool + ": Settings → Tools.", true, 9000); }
      else if (name === "edit") openEditor(d.id, null, !!d.check);
      else if (name === "refresh") refresh();
      else if (name === "color") toast("Colour copied: " + d.color);
      else if (name === "ocr") toast("Text copied (" + d.text.length + " characters).");
      else if (name === "snip") { if (ST) { ST.snip = !!d.on; try { drawSettings(); } catch (e) {} } }
      else if (name === "qr") toast("QR code copied: " + (d.text.length > 80 ? d.text.slice(0, 80) + "…" : d.text), false, 5000);
    });
  }
  if (LOCAL) localStart();
  if (ST && ST.platform === "linux") {
    $("keysHint").textContent = "Click a box, then press the keys. Backspace clears it. They work anywhere while aGoldenCapture runs in the tray (some Linux desktops, like most Wayland ones, don't let apps have hotkeys).";
    $("startLbl").textContent = "Start when I sign in (in the tray)";
  }
  drawActions(); loadLatest().catch(() => {}); loadDrafts().catch(() => {});
  // Android: pictures shared to the app open in the editor
  const shared = async () => {
    const fs = await takeSharedFiles(); const f = fs.find((x) => (x.type || "").startsWith("image/")) || fs[0];
    if (f) openFile(f);
  };
  drawPhone();
  window.__sharedArrived = shared; if (NATIVE.kind === "a") shared();
  setTimeout(draftRestore, 1500);       // after anything shared to the app has had its turn
})();

/* ------------------------------------------------------------------ computer looks (owner 12-10, mock-up picks)
 * In a computer window 1200 wide or more (a bigger text size counts as narrower):
 *   Capture A: every capture as a coloured tile with its icon and hotkey, two rows; the latest twelve in two rows under them (owner 12-10, was one row).
 *   History D: a table (picture, name, kind, size, when); the clicked one big on the right with its buttons.
 *   Editor D: the tools as a ribbon on top in named groups, the colours and sizes beside them; on the right "Before you share"
 *   (Hide personal info, ✨ AI) and the layers, always shown.
 * Narrower windows and the phone keep the looks they had. */
const CPCOL = { "Region": "#e3b341", "Set region": "#e3b341", "Active window": "#58a6ff", "Full screen": "#58a6ff", "Scrolling capture": "#a371f7", "Full page": "#a371f7", "Record video": "#f85149", "Record GIF": "#f85149", "Pick a colour": "#56d364", "Text from screen": "#39c5cf", "Read a QR code": "#39c5cf" };
const cpWide = () => DESK && innerWidth / (parseFloat(getComputedStyle(document.documentElement).zoom) || 1) >= 1200;
let histSel = null;
function histTable(box) {
  const prev = $("histPrev");
  const hd = el("div", "hrow hhead"); ["", "Name", "Kind", "Size", "When"].forEach((t) => hd.appendChild(el("span", null, t))); box.appendChild(hd);
  if (!hist.items.some((x) => x.id === histSel)) histSel = hist.items[0] ? hist.items[0].id : null;
  for (const it of hist.items) {
    const r = el("div", "hrow" + (it.id === histSel ? " on" : "")); r.tabIndex = 0;
    const th = el("span", "th"); if (it.thumb) { const im = el("img"); im.src = "data:image/jpeg;base64," + it.thumb; im.alt = ""; th.appendChild(im); } else { th.textContent = it.kind === "video" ? "🎬" : "🖼️"; vidThumb(it, th); }
    r.append(th, el("b", null, it.name), el("span", null, (KIND[it.kind] || "").replace(/s$/, "")), el("span", null, fmtSize(it.size)), el("span", null, ago(it.at)));
    r.title = it.name;
    r.onclick = () => { histSel = it.id; box.querySelectorAll(".hrow.on").forEach((x) => x.classList.remove("on")); r.classList.add("on"); histPreview(); };
    r.ondblclick = () => (it.kind === "image" && !it.gone ? openEditor(it.id) : cap("open", { id: it.id }));
    r.onkeydown = (e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); const n = e.key === "ArrowDown" ? r.nextElementSibling : r.previousElementSibling; if (n && !n.classList.contains("hhead")) { n.focus(); n.click(); } } else if (e.key === "Enter") r.ondblclick(); };
    box.appendChild(r);
  }
  histPreview();
}
function histPreview() {
  const prev = $("histPrev"); if (!prev) return; prev.textContent = "";
  const it = hist.items.find((x) => x.id === histSel);
  if (!it) { prev.appendChild(el("div", "empty", "Click a capture to see it here.")); return; }
  const c = card(it, "hist"); c.classList.add("big"); prev.appendChild(c);
  if (it.kind === "image" && !it.gone && !it.thumb) {} // the card already has the picture
  const big = c.querySelector(".pv img"); if (big && DESK && !it.gone && it.kind === "image") big.src = "cap://local/" + it.id;      // the full picture, not the small one
}
(function () {
  if (!DESK) return;
  const ED_GROUPS = [["Draw", ["arrow", "line", "pen", "marker"]], ["Shapes", ["rect", "ellipse", "step", "text"]], ["Point out", ["spot", "zoom"]], ["Hide", ["blur", "pixel"]], ["Picture", ["move", "crop"]]];
  // the pieces that move in the wide looks, and where they go back to
  const prev = el("aside"); prev.id = "histPrev";
  const side = el("aside"); side.id = "edSide"; side.innerHTML = '<div class="edBox"><b class="edH">Before you share</b><div class="edBtns"></div><small id="edFound"></small></div>';
  const homes = [];
  const park = (node, to, before) => { homes.push([node, node.parentNode, node.nextSibling]); to.insertBefore(node, before || null); };
  function on() {
    document.body.classList.add("cpL");
    $("tab-hist").appendChild(prev);
    $("edMid").appendChild(side); park($("edHide"), side.querySelector(".edBtns")); park($("edAi"), side.querySelector(".edBtns")); park($("edLayers"), side);
    $("edTop").after($("edTools"));
  }
  function off() {
    document.body.classList.remove("cpL");
    for (let i = homes.length - 1; i >= 0; i--) { const [n, p, nx] = homes[i]; p.insertBefore(n, nx && nx.parentNode === p ? nx : null); }
    homes.length = 0; prev.remove(); side.remove();
    $("edMid").after($("edTools"));
  }
  let was = null;
  function place() {
    const w = cpWide(); if (w === was) return; was = w;
    if (w) on(); else off();
    drawTools(); try { if (tab === "hist") drawHist(); } catch (e) {}
    loadLatest().catch(() => {});
  }
  // the tools' ribbon: the tool buttons in named groups (Draw, Shapes, Hide, Picture)
  const dt = drawTools;
  drawTools = function () {
    dt.apply(this, arguments);
    if (!document.body.classList.contains("cpL") || Editor.tool === "crop") return;
    const box = $("edTools"), tools = [...box.querySelectorAll(":scope > .tool")].filter((b) => Editor.TOOLS.some((t) => t[1] === b.title));
    if (!tools.length) return;
    const first = tools[0], wrap = el("div", "edRib");
    for (const [name, ids] of ED_GROUPS) {
      const g = el("div", "edGrp"), row = el("div", "edRow");
      for (const id of ids) { const t = Editor.TOOLS.find((x) => x[0] === id), b = t && tools.find((x) => x.title === t[1]); if (b) row.appendChild(b); }
      g.append(row, el("small", null, name)); wrap.appendChild(g);
    }
    box.insertBefore(wrap, first && first.parentNode === box ? first : box.firstChild);
  };
  // the actions' colours (Capture A)
  const da = drawActions;
  drawActions = function () { da.apply(this, arguments); $("capActs").querySelectorAll(".act").forEach((b) => { const c = CPCOL[b.dataset.k]; if (c) b.style.setProperty("--c", c); }); };
  drawActions();
  // History and Uploads fill the window and scroll inside (the page itself doesn't)
  function fit() {
    if (!document.body.classList.contains("cpL")) { document.body.style.removeProperty("--cpH"); return; }
    const sec = tab === "hist" ? $("tab-hist") : null; if (!sec || sec.offsetParent === null) return;
    const k = (sec.offsetHeight && sec.getBoundingClientRect().height / sec.offsetHeight) || 1, hb = document.getElementById("ag-hb");
    const bottom = hb && getComputedStyle(hb).display !== "none" && hb.getBoundingClientRect().height ? hb.getBoundingClientRect().top : innerHeight;
    document.body.style.setProperty("--cpH", Math.max(360, Math.floor((bottom - sec.getBoundingClientRect().top - 14) / k)) + "px");
  }
  addEventListener("resize", () => { place(); fit(); });
  document.addEventListener("click", () => setTimeout(fit, 60));
  setInterval(fit, 1500);
  place(); fit();
})();
/* The editor on a phone, a tablet or a narrow window (owner 12-15, mock-up "Editor on the phone", A): ONE row on top
 * (Back, undo, redo, Save, More) and everything else in the More sheet, each with a line saying what
 * it does; the colours and the tools as two rows that slide sideways (while cropping, the crop buttons take the colours'
 * row). The wide computer look (D) is unchanged. */
(function () {
  const top = $("edTop"), ORDER = [...top.children].map((n) => n.id).filter(Boolean);       // each one's place in the row
  const more = el("button", "ghost", "More"); more.type = "button"; more.id = "edMore"; more.title = "Copy, Save as…, Layers, ✨ AI, Make it pretty, Hide personal info…"; top.appendChild(more);
  const sheet = el("div"); sheet.id = "edSheet"; sheet.hidden = true;
  sheet.innerHTML = '<div class="shBg"></div><div class="shIn" role="dialog" aria-label="More"><div class="shHead"><b>More</b><button type="button" class="ghost" data-back title="Close (Back)">✕</button></div><div class="shList"></div></div>';
  $("editor").appendChild(sheet);
  const SHEET = ["edCopy", "edSaveAs", "edLay", "edAi", "edPretty", "edHide", "edPin", "edDel", "edSave", "agMadeBox"];
  const DESC = { edCopy: "the picture, to paste anywhere", edSaveAs: "choose the folder and the name", edLay: "every shape: hide, lock, order", edAi: "copy its words, translate, explain, name it", edPretty: "a background, room, rounded corners, a frame", edHide: "finds names, emails… and blurs them", edPin: "keep it on top of everything", edSave: "on this device" };
  const rows = {}, list = sheet.querySelector(".shList");
  for (const id of SHEET) { const r = el("div", "shRow"); r.appendChild(el("small")); list.appendChild(r); rows[id] = r; }
  const zm = () => parseFloat(getComputedStyle(document.documentElement).zoom) || 1, cw = () => document.documentElement.clientWidth / zm();      // the screen, not the page (big text can make the page wider)
  const wide = () => document.body.classList.contains("cpL");
  function wanted() {
    if (wide()) return [];
    const w = cw(), out = ["edSaveAs", "edAi", "edPretty", "edHide", "edPin", "edDel", "agMadeBox"];
    if (w < 600) out.push("edCopy", "edLay");
    return out;
  }
  function homeOf(id) { for (let k = ORDER.indexOf(id) + 1; k < ORDER.length; k++) { const n = document.getElementById(ORDER[k]); if (n && n.parentNode === top) return n; } return more; }
  function unpark() { for (const id of SHEET) { const n = document.getElementById(id); if (n && n.parentNode === rows[id]) top.insertBefore(n, homeOf(id)); } $("edDel").textContent = "🗑"; }
  let busy = false;
  function place() {
    if (busy) return; busy = true;
    try {
      unpark();       // every button home
      const c = !wide(), w = cw(), want = wanted();
      document.body.classList.toggle("edC", c); document.body.classList.toggle("edN", c && w < 600);
      $("editor").style.width = c ? w + "px" : "";      // the editor fits the screen even when the page behind it is wider
      for (const id of want) { const n = document.getElementById(id); if (n) rows[id].insertBefore(n, rows[id].firstChild); }
      more.hidden = !c; if (!c) close();
      $("edClose").textContent = c && w < 600 ? "←" : "← Back"; $("edClose").title = "Back";
      // still too wide (big text on a small phone), step by step: smaller buttons; More as •••; and last, Save under More
      // too. Nothing is ever cut off.
      const over = () => top.scrollWidth > top.clientWidth + 1, toSheet = (id) => { const n = $(id); if (n.parentNode === top) rows[id].insertBefore(n, rows[id].firstChild); };
      document.body.classList.remove("edT"); more.textContent = "More";
      const steps = [() => document.body.classList.add("edT"), () => { more.textContent = "•••"; }, () => toSheet("edSave")];
      for (const st of steps) { if (!c || !over()) break; st(); }
    } finally { busy = false; }
  }
  function open() {
    for (const id of SHEET) { const r = rows[id], n = r.firstElementChild; const has = n && n.tagName !== "SMALL" && !n.hidden; r.hidden = !has; if (!has) continue;
      if (id === "edDel") n.textContent = "🗑 " + (Editor.hasPick() ? "Remove the shape" : "Delete the picture");
      r.querySelector("small").textContent = id === "edDel" ? (Editor.hasPick() ? "the one you picked" : "this picture, from the device") : DESC[id] || ""; }
    sheet.hidden = false;
  }
  function close() { sheet.hidden = true; }
  more.onclick = open;
  sheet.querySelector("[data-back]").onclick = close;
  sheet.addEventListener("click", (e) => { if (e.target.classList.contains("shBg") || (e.target.closest(".shRow button"))) setTimeout(close, 0); });      // a choice was made: its own click has run
  const pb = window.__agcBack; window.__agcBack = () => { if (!sheet.hidden) { close(); return true; } return pb ? pb() : false; };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !sheet.hidden) { e.preventDefault(); e.stopImmediatePropagation(); close(); } }, true);      // Esc closes only the sheet
  // the colours (or the crop buttons) and the tools, each in its own row that slides sideways
  const dt = drawTools; let keep = 0;
  drawTools = function () {
    const old = document.querySelector("#edTools .edTR"); if (old) keep = old.scrollLeft;
    dt.apply(this, arguments);
    if (wide()) return;
    const box = $("edTools"), orow = el("div", "edOR"), tr = el("div", "edTR");
    for (const k of [...box.children]) {
      if (k.classList.contains("tool") && Editor.TOOLS.some((t) => t[1] === k.title)) tr.appendChild(k);
      else if (k.classList.contains("sep") && !orow.children.length) k.remove(); else orow.appendChild(k);
    }
    box.append(orow, tr); tr.scrollLeft = keep;
    const on = tr.querySelector(".on"); if (on && (on.offsetLeft < tr.scrollLeft || on.offsetLeft + on.offsetWidth > tr.scrollLeft + tr.clientWidth)) tr.scrollLeft = on.offsetLeft - 8;
  };
  addEventListener("resize", () => setTimeout(() => { place(); if (!$("editor").hidden) drawTools(); }, 0));      // after the wide look has moved its pieces
  place();
})();
