/*
 * aGoldenCapture for Windows: screenshots (region, window, full screen), a recorder (MP4 or GIF), a colour picker,
 * text from the screen (OCR) and pinned captures, on global hotkeys, from the tray. The window (web/index.html, the
 * page) holds the editor, the history and the settings.
 *
 *   overlay.html   the frozen screen you select a region / window / colour on (one window per monitor)
 *   recorder.html  hidden: records the screen (cropped to the region) and hands the file over in pieces
 *   recbar.html    the little bar with the timer and Stop while recording
 *   pin.html       a capture kept on top of everything
 *   aghelper.exe   the helper program (helper/AgHelper.cs, built with the app): window positions (for snapping and window capture) and Windows' OCR
 */
// this app's own portable/AppImage settings: kept (checked) in self.js, removed from the environment so nothing it
// starts (apps it opens, tools, games) takes this app's file for its own
require("./self").clean();
const { app, BrowserWindow, ipcMain, net, shell, Tray, Menu, nativeImage, globalShortcut, screen, desktopCapturer, Notification, protocol, dialog, session } = require("electron");
require("electron").app.on("session-created", (s) => { try { s.setSpellCheckerEnabled(false); s.setSpellCheckerLanguages([]); } catch (e) {} });   // no spelling dictionary downloaded from Google when the app opens
require("./home").setup();      // everything in C:\Users\<you>\aGolden\<app> (Settings, Files, bin), wherever the .exe is; the old settings folder is moved there once
require("./backup").setup();      // Backup: the save icon next to Settings (kit backup.js)
const clipboard = require("./clip");      // the clipboard the same way on every Electron version (await it)

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
app.on("web-contents-created", (_e, wc) => {
  wc.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && (i.control || i.meta) && !i.alt && ["+", "=", "-", "_", "0"].includes(i.key)) {
      e.preventDefault();
      wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(() => {});
    }
  });
});

const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const { spawn } = require("child_process");

const APP = "aGoldenCapture";
const RELEASES = "https://github.com/SirGoldenTaco/agoldencapture-public/releases/latest";
const EXE_NAME = process.platform === "linux" ? "aGoldenCapture.AppImage" : "aGoldenCapture.exe";          // the file to download from a release
const startHidden = process.argv.includes("--hidden");

let exeAssetUrl = null;
let win = null, tray = null, quitting = false;

protocol.registerSchemesAsPrivileged([{ scheme: "cap", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }]);
if (!require("./single").claim(app, "aGoldenCapture")) return;      // one copy at a time: a second one offers to show or force-close the open one
app.on("second-instance", () => showWindow());

/* ------------------------------------------------------------------ logs */
// one sender for everything (12-17): aglog.js (crashes, errors and these lines; it stops with the Internet switch off), no second copy here
function alog(line, urgent) { try { if (typeof global.aglog === "function") global.aglog(String(line), !!urgent); } catch {} }
// a crash is sent once, by aglog.js; these only keep the app running ("crash avoided"), also in a copy without aglog.js,
// and show it in the console (stderr, which aglog.js doesn't send)
process.on("uncaughtException", (e) => { try { process.stderr.write("crash avoided: " + ((e && e.stack) || e) + "\n"); } catch {} });
process.on("unhandledRejection", (e) => { try { process.stderr.write("unhandled: " + ((e && e.stack) || e) + "\n"); } catch {} });

/* ------------------------------------------------------------------ settings and history (userData) */
const DATA = () => app.getPath("userData");
// no hotkey is set until you choose one (Settings → Hotkeys; ShareX's usual keys are suggested there)
const HOTKEYS = { region: "", window: "", full: "", scroll: "", record: "", gif: "", color: "", ocr: "", qr: "", fixed: "", pause: "" };
const DEFAULTS = {
  folder: "", hotkeys: HOTKEYS, startup: false, fixed: null,       // fixed: the set region {display, x, y, width, height}
  afterShot: { save: false, copy: false, edit: false, notify: false },      // what happens after a screenshot
  afterRec: { notify: false },
  hideSelf: false,      // "Keep aGoldenCapture out of captures": off until you turn it on (so Snipping Tool and others can capture it)
  // Take over Print screen (Windows 11, off at first): Windows' "Print screen opens screen capture" setting is turned off
  // and Print screen does prtAction here; prtPrev: what that Windows setting was before (put back when it's turned off)
  prtTake: false, prtAction: "region", prtPrev: null,
  editorWindow: false,            // everything opens inside the main window (on: the editor gets its own window, one per picture)                 // the app's own window is left out of every capture (like OBS), so it doesn't have to hide first
  scrollSpeed: "normal",      // the scrolling capture: slow, normal or fast (its panel remembers the last pick)
  cursor: false, recFps: 30, recAudio: false, recMic: false, recCam: false, ocrIndex: false, extOn: false, afterBy: {}, gifFps: 20, gifWidth: 720, delay: 0, fullScreen: "mouse",
  recQuality: "balanced",        // video sharpness (bitrate): small, balanced, high, best
  sort: { date: "month", app: false, type: false },        // folders inside the captures folder
};
let S = JSON.parse(JSON.stringify(DEFAULTS)), H = [];     // H: newest last, {id, path, name, kind, at, size, link, w, h}
function loadData() {
  try { const j = JSON.parse(fs.readFileSync(path.join(DATA(), "settings.json"), "utf8"));
    S = Object.assign({}, DEFAULTS, j, { hotkeys: Object.assign({}, HOTKEYS, j.hotkeys), afterShot: Object.assign({}, DEFAULTS.afterShot, j.afterShot), afterRec: Object.assign({}, DEFAULTS.afterRec, j.afterRec), sort: Object.assign({}, DEFAULTS.sort, j.sort), afterBy: Object.assign({}, j.afterBy && typeof j.afterBy === "object" ? j.afterBy : {}) }); } catch {}
  // once: "Keep aGoldenCapture out of captures" was on before anyone chose it; it starts off now (turn it on in Settings)
  if (!S.hideOffV1) { S.hideOffV1 = true; S.hideSelf = false; try { writeJson("settings.json", S); } catch {} }
  if (!S.inAppV1) { S.inAppV1 = true; S.editorWindow = false; try { writeJson("settings.json", S); } catch {} }      // once: the editor moves into the main window (Settings can bring its own window back)
  try { H = JSON.parse(fs.readFileSync(path.join(DATA(), "history.json"), "utf8")); if (!Array.isArray(H)) H = []; } catch { H = []; }
}
const writeJson = (name, v) => { try { fs.writeFileSync(path.join(DATA(), name + ".tmp"), JSON.stringify(v)); fs.renameSync(path.join(DATA(), name + ".tmp"), path.join(DATA(), name)); } catch (e) { } };
const saveSettings = () => writeJson("settings.json", S);
const saveHistory = () => { if (H.length > 3000) H = H.slice(-3000); writeJson("history.json", H); };
/* Files you make go to Documents\<the app's name> unless you chose a folder. A folder this app used before (another
   default) stays in use while it holds files, so an update never moves them by itself. */
const docsDefault = (name, before) => require("./savedir").home(name, before);      // C:\aGolden\<app>\Files, or an older folder that still has files
const homeFiles = () => require("./home").files();      // C:\\Users\\<you>\\aGolden\\<app>\\Files
// an older default that still has files stays in use until you press "Move to the aGolden folder" (S.useHome)
const folder = () => S.folder || (S.useHome ? homeFiles() : docsDefault(APP, path.join(app.getPath("pictures"), APP)));
const folderOld = () => { try { return !S.folder && path.resolve(folder()).toLowerCase() !== path.resolve(homeFiles()).toLowerCase(); } catch { return false; } };
// the captures this app saved (its History), still where they were saved and the same size: only these ever move
// with Change… / Use the default (a folder you picked can hold other files, and those stay)
const ownFiles = () => H.filter((h) => { try { const st = fs.statSync(h.path); return st.isFile() && (h.size == null || !h.size || st.size === h.size); } catch { return false; } }).map((h) => h.path);
function stamp() { const d = new Date(), z = (n) => String(n).padStart(2, "0"); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}-${z(d.getMinutes())}-${z(d.getSeconds())}`; }
/* Sorting captures into folders (Settings → Files): by kind (Screenshots, Videos, GIFs), by the program that was in front,
   and by year, month (the default) or day. captures\Screenshots\Brave Browser\2026-11\Capture_….png */
let frontApp = "";
async function noteApp() {                      // read the moment a capture starts, before any of our windows comes up
  frontApp = "";
  if (!(S.sort && S.sort.app)) return;
  const r = await ask("app", 1200);
  const n = r && r.name ? String(r.name) : "";
  frontApp = /^(aGoldenCapture|electron)$/i.test(n) || (r && /^(aGoldenCapture|electron)$/i.test(r.exe || "")) ? "" : r && /^explorer$/i.test(r.exe || "") ? "File Explorer" : n;
}
const cleanDir = (s) => String(s || "").replace(/[\\/:*?"<>|\x00-\x1f]/g, " ").replace(/\s+/g, " ").trim().replace(/^\.+|\.+$/g, "").slice(0, 60).trim();
function sortedDir(prefix, ext) {
  const o = S.sort || {}, d = new Date(), z = (n) => String(n).padStart(2, "0"), parts = [folder()];
  if (o.type) parts.push(/^GIF/.test(prefix) || ext === "gif" ? "GIFs" : ext === "mp4" || ext === "webm" ? "Videos" : "Screenshots");
  if (o.app) { const a = cleanDir(frontApp); if (a) parts.push(a); }
  const by = o.date || "month";
  if (by === "year") parts.push(String(d.getFullYear()));
  else if (by === "month") parts.push(d.getFullYear() + "-" + z(d.getMonth() + 1));
  else if (by === "day") parts.push(d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()));
  return path.join(...parts);
}
/* Writing a capture: Windows sometimes refuses for a moment ("UNKNOWN", busy, denied) while another program has the
   file open (an antivirus scan, a picture viewer, Explorer's preview). Tries again for about 2 seconds before giving up,
   and logs what Windows said (owner 12-14: an edit failed with "UNKNOWN: unknown error, open"). */
const BUSY = /^(UNKNOWN|EBUSY|EPERM|EACCES|EMFILE|ENFILE)$/;
async function writeSure(file, buf) {
  let last = null;
  for (let i = 0; i < 8; i++) {
    try { fs.writeFileSync(file, buf); if (i) void 0; return; }
    catch (e) { last = e; if (!BUSY.test(e.code || "")) break; await new Promise((r) => setTimeout(r, 250)); }
  }

  const err = new Error(`Windows wouldn't let aGoldenCapture write ${path.basename(file)} (another program may have it open, like an antivirus or a picture viewer). Try again in a moment.`);
  err.code = last && last.code; throw err;
}
function newFile(prefix, ext) {
  const dir = sortedDir(prefix, ext);
  fs.mkdirSync(dir, { recursive: true });
  let p = path.join(dir, `${prefix}_${stamp()}.${ext}`), i = 2;
  while (fs.existsSync(p)) p = path.join(dir, `${prefix}_${stamp()}_${i++}.${ext}`);
  return p;
}
function addHistory(file, kind, extra) {
  let size = 0; try { size = fs.statSync(file).size; } catch {}
  const it = Object.assign({ id: crypto.randomBytes(6).toString("hex"), path: file, name: path.basename(file), kind, at: Date.now(), size, link: "" }, extra || {});
  H.push(it); saveHistory();
  return it;
}
const byId = (id) => H.find((x) => x.id === id);
/* Search the words in screenshots (owner 12-10): each picture is read once by Windows' text recognition, in the
   background, one at a time, and its words kept with it in the history (on this PC only). Settings → History. */
let textBusy = false, textTimer = 0;
function textSoon() { clearTimeout(textTimer); textTimer = setTimeout(textNext, 4000); }
async function textNext() {
  if (textBusy || !S.ocrIndex || process.platform !== "win32") return;
  const it = H.slice().reverse().find((x) => x.kind === "image" && x.text === undefined && !x.temp && fs.existsSync(x.path)); if (!it) return;
  textBusy = true;
  try {
    let r = null; try { r = await ask("ocr " + it.path, 30000); } catch {}
    it.text = r && !r.error && typeof r.text === "string" ? r.text.replace(/\s+/g, " ").trim().slice(0, 20000) : "";
    saveHistory();
  } finally { textBusy = false; textSoon(); }
}
/** Screenshots taken with "Keep it in the captures folder" off (and never saved from the editor): their files are
    deleted when the app closes, and any left over from before when it opens. */
function dropTemp() {
  const gone = H.filter((x) => x.temp); if (!gone.length) return;
  for (const it of gone) { try { fs.unlinkSync(it.path); } catch {} }
  H = H.filter((x) => !x.temp); saveHistory();
}
// previews of videos no longer in History (removed, or past its 3000 entries)
function dropOldThumbs() { try { const keep = new Set(H.map((x) => path.basename(thumbFile(x.id)))); for (const f of fs.readdirSync(THUMBS())) if (/\.jpg$/i.test(f) && !keep.has(f)) { try { fs.unlinkSync(path.join(THUMBS(), f)); } catch {} } } catch {} }
const tellPage = (name, data) => { if (win && !win.isDestroyed()) win.webContents.send("cap-event", name, data); };
function notify(title, body, onClick) {
  try { const n = new Notification({ title, body, icon: path.join(__dirname, "icon.png"), silent: true }); if (onClick) n.on("click", onClick); n.show(); } catch {}
}

// Something went wrong: said with a Windows notice AND in the app's own window (a red line at the bottom), because with
// Windows' notifications turned off the notice is never seen and the capture just seemed to do nothing.
function problem(title, body) {
  notify(title, body);
  const text = (title && title !== APP ? title + ": " : "") + body;
  try { const hidden = !win || win.isDestroyed() || !win.isVisible(); if (hidden) showWindow(); setTimeout(() => { try { tellPage("problem", { text }); } catch {} }, hidden ? 1500 : 0); } catch {}
}

/* Left out of captures: Windows draws the window on screen but leaves it out of every screen capture (WDA_EXCLUDEFROMCAPTURE),
   ours and other programs' (OBS, Discord screen share, Snipping Tool). Off: the window hides itself before a screenshot. */
function applyHideSelf() { for (const w of [win, ...editors.values()]) { try { if (w && !w.isDestroyed()) w.setContentProtection(!!S.hideSelf); } catch {} } }

/* The editor in its own window: one window per picture (opening the same picture again brings its window forward).
   It remembers where it was, like the main window. Closing it refreshes the list in the main window. */
const editors = new Map();
function editorWindow(id, draft, check) {
  const had = editors.get(id);
  if (had && !had.isDestroyed()) { if (had.isMinimized()) had.restore(); had.show(); had.focus(); return; }
  const it = byId(id);
  const w = new BrowserWindow({ width: 1180, height: 860, minWidth: 520, minHeight: 420, title: (it ? it.name + " – " : "") + "Editor – " + APP, autoHideMenuBar: true, backgroundColor: "#14161a", show: false,
    icon: path.join(__dirname, "icon.png"), webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  editors.set(id, w);
  try { if (S.hideSelf) w.setContentProtection(true); } catch {}
  require("./tray").placement(w, "editor.json");
  w.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  w.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(w.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault(); if (/^https?:\/\//.test(url)) shell.openExternal(url); });
  w.once("ready-to-show", () => { w.show(); w.focus(); });
  // the X with unsaved edits: ask first (the page says so through beforeunload)
  w.webContents.on("will-prevent-unload", (e) => {
    // not calling e.preventDefault() keeps the window (the page asked to stay); the app's own pop-up answers later
    require("./agdialog").box(w, { type: "warning", title: APP, message: "Leave this edit?", detail: "Your edits aren't saved. Keep them as a draft to finish later (Capture tab → Drafts), or leave without them.", buttons: ["Save as draft", "Leave without saving", "Keep editing"], defaultId: 0, cancelId: 2, noLink: true }).then((x) => { const r = x.response;
      if (r === 1) { if (!w.isDestroyed()) w.destroy(); }
      else if (r === 0) w.webContents.executeJavaScript("window.__agcSaveDraft && window.__agcSaveDraft()").then((ok) => { if (ok && !w.isDestroyed()) w.destroy(); }).catch(() => {});
    });
  });
  w.on("closed", () => { editors.delete(id); tellPage("refresh", {}); });
  w.loadFile(path.join(__dirname, "web", "index.html"), { query: Object.assign({ editor: id }, draft ? { draft: String(draft) } : {}, check ? { check: "1" } : {}) });
}

/* ------------------------------------------------------------------ the helper program: window positions and OCR
 * native\aghelper.exe (kit helper/AgHelper.cs, built by this app's own GitHub build): no window, runs nothing else, no
 * PowerShell. Its answers here are JSON. The same questions as before: fg / app / wins / ocr. */
const AH = require("./aghelper");
const helperStart = () => AH.start();
const HQ = { fg: "fgrect", app: "app", wins: "wins" };
let ocrRun = 0;                                // each reading's own temp files (ocrWords)
async function ask(cmd, ms) {
  const parts = String(cmd).split(" "), q = HQ[parts[0]] || (parts[0] === "ocr" || parts[0] === "ocrw" ? parts[0] + "|" + String(cmd).slice(parts[0].length + 1) : "");
  if (!q) return null;
  const line = await AH.ask(q, ms || 2500);
  if (line == null) return null;
  try { return JSON.parse(line); } catch { return null; }
}
/** Physical-pixel rectangle (what Windows reports) -> the screen's own units, as Electron's windows use. */
const toDip = (r) => { try { return screen.screenToDipRect(null, { x: r.x, y: r.y, width: r.w, height: r.h }); } catch { return { x: r.x, y: r.y, width: r.w, height: r.h }; } };

/* ------------------------------------------------------------------ grabbing the screen */
async function grabDisplay(d) {
  const size = { width: Math.round(d.size.width * d.scaleFactor), height: Math.round(d.size.height * d.scaleFactor) };
  // Windows sometimes never answers this; without a limit the capture stayed "in progress" for good and every key did nothing
  const sources = await Promise.race([desktopCapturer.getSources({ types: ["screen"], thumbnailSize: size }),
    new Promise((_, no) => setTimeout(() => no(new Error("Windows didn't hand over the screen picture in time.")), 8000))]);
  const src = sources.find((s) => String(s.display_id) === String(d.id)) || (sources.length === 1 ? sources[0] : sources[screen.getAllDisplays().findIndex((x) => x.id === d.id)]);
  if (!src || src.thumbnail.isEmpty()) throw new Error("Windows didn't hand over the screen picture.");
  return { image: src.thumbnail, sourceId: src.id };
}
/* All screens in one picture (Settings → Full screen takes, or the tray; Could be better 12-17): each screen is put where it
 * really is in pixels (Windows' own layout), so screens with different scaling sit side by side at their own sharpness
 * instead of being stretched to one scale; where no screen is (screens of different heights) stays see-through. */
async function grabAll() {
  const ds = screen.getAllDisplays();
  if (ds.length < 2) return (await grabDisplay(ds[0] || screen.getPrimaryDisplay())).image;
  const phys = ds.map((d) => { let r = null; try { if (process.platform === "win32") r = screen.dipToScreenRect(null, d.bounds); } catch {}
    return r || { x: Math.round(d.bounds.x * d.scaleFactor), y: Math.round(d.bounds.y * d.scaleFactor), width: Math.round(d.bounds.width * d.scaleFactor), height: Math.round(d.bounds.height * d.scaleFactor) }; });
  const x0 = Math.min(...phys.map((r) => r.x)), y0 = Math.min(...phys.map((r) => r.y));
  const W = Math.max(...phys.map((r) => r.x + r.width)) - x0, H = Math.max(...phys.map((r) => r.y + r.height)) - y0;
  if (W < 1 || H < 1 || W * H > 150e6) throw new Error("All the screens together are too big for one picture (" + W + " × " + H + ").");
  // one look at every screen, big enough for the biggest
  const size = { width: Math.max(...phys.map((r) => r.width)), height: Math.max(...phys.map((r) => r.height)) };
  const sources = await Promise.race([desktopCapturer.getSources({ types: ["screen"], thumbnailSize: size }),
    new Promise((_, no) => setTimeout(() => no(new Error("Windows didn't hand over the screen picture in time.")), 8000))]);
  const out = Buffer.alloc(W * H * 4);
  ds.forEach((d, i) => {
    const src = sources.find((s) => String(s.display_id) === String(d.id)) || sources[i];
    if (!src || src.thumbnail.isEmpty()) throw new Error("Windows didn't hand over the picture of screen " + (i + 1) + ".");
    const r = phys[i], s = src.thumbnail.getSize();
    const img = s.width === r.width && s.height === r.height ? src.thumbnail : src.thumbnail.resize({ width: r.width, height: r.height, quality: "best" });
    const bm = img.toBitmap(), row = r.width * 4;
    for (let y = 0; y < r.height; y++) bm.copy(out, ((r.y - y0 + y) * W + (r.x - x0)) * 4, y * row, y * row + row);
  });
  return nativeImage.createFromBitmap(out, { width: W, height: H });
}
function cropTo(image, d, rect) {      // rect in the display's own units, relative to the display
  const s = image.getSize(), kx = s.width / d.size.width, ky = s.height / d.size.height;
  const x = Math.max(0, Math.round(rect.x * kx)), y = Math.max(0, Math.round(rect.y * ky));
  const w = Math.min(s.width - x, Math.round(rect.width * kx)), h = Math.min(s.height - y, Math.round(rect.height * ky));
  if (w < 1 || h < 1) return null;
  return image.crop({ x, y, width: w, height: h });
}

/* ------------------------------------------------------------------ the overlay: pick a region, a window or a colour */
let overlays = [], picking = null;
let overlayWatch = null, overlayActive = null;
// Several monitors: the overlay under the mouse is the one that shows the crosshair and gets the keyboard (arrow keys, Enter, Esc).
function watchOverlays() {
  clearInterval(overlayWatch); overlayActive = null;
  let last = "";
  overlayWatch = setInterval(() => {
    try {
      const pt = screen.getCursorScreenPoint();
      const hit = overlays.find((o) => { if (o.isDestroyed() || !o.isVisible()) return false; const b = o.capDisplay.bounds; return pt.x >= b.x && pt.y >= b.y && pt.x < b.x + b.width && pt.y < b.y + b.height; });
      if (!hit) return;
      if (hit !== overlayActive) {
        overlayActive = hit;
        for (const o of overlays) if (!o.isDestroyed()) o.webContents.send("overlay-active", o === hit);
        hit.focus();
      }
      const key = pt.x + "," + pt.y;
      if (key !== last) { last = key; hit.webContents.send("overlay-point", pt.x - hit.capDisplay.bounds.x, pt.y - hit.capDisplay.bounds.y); }
    } catch {}
  }, 30);
}
function closeOverlays() { clearInterval(overlayWatch); overlayWatch = null; overlayActive = null; for (const o of overlays.splice(0)) { try { if (!o.isDestroyed()) o.destroy(); } catch {} } }
/** mode: "region" (screenshot), "record", "color". Resolves {display, rect, image} / {color} / null when cancelled. */
async function pick(mode) {
  if (picking) return null;
  picking = { mode };
  try {
    const displays = screen.getAllDisplays();
    const label = (d, i) => "monitor " + (i + 1) + " (" + d.size.width + "x" + d.size.height + ")";
    const [shots, wins] = await Promise.all([Promise.all(displays.map((d, i) => grabDisplay(d).catch((e) => { return null; }))), ask("wins", 1500)]);
    // a monitor Windows didn't hand over in time (a busy PC does that) used to get no selection screen at all, without a word:
    // each missing one is asked for once more, on its own, and if it still fails the app says which monitor is left out
    for (let i = 0; i < displays.length; i++) if (!shots[i]) {
      try { shots[i] = await grabDisplay(displays[i]); }
      catch (e) { }
    }
    { const out = displays.map((d, i) => (shots[i] ? "" : label(d, i))).filter(Boolean);
      if (out.length && out.length < displays.length) tellPage("info", { text: "Windows didn't hand over the picture of " + out.join(" and ") + ", so you can't select there this time. Try again in a moment." }); }
    const result = await new Promise((resolve) => {
      picking.resolve = resolve;
      displays.forEach((d, i) => {
        if (!shots[i]) return;
        const o = new BrowserWindow({ x: d.bounds.x, y: d.bounds.y, width: d.bounds.width, height: d.bounds.height, frame: false, transparent: false, resizable: false, movable: false,
          skipTaskbar: true, alwaysOnTop: true, fullscreenable: false, hasShadow: false, show: false, enableLargerThanScreen: true, backgroundColor: "#000000",
          webPreferences: { preload: path.join(__dirname, "preload-overlay.js"), contextIsolation: true, sandbox: true } });
        o.setAlwaysOnTop(true, "screen-saver");
        o.capDisplay = d; o.capShot = shots[i];
        const rects = (Array.isArray(wins) ? wins : []).map(toDip).map((r) => ({ x: r.x - d.bounds.x, y: r.y - d.bounds.y, w: r.width, h: r.height }))
          .filter((r) => r.w > 40 && r.h > 30 && r.x < d.bounds.width && r.y < d.bounds.height && r.x + r.w > 0 && r.y + r.h > 0);
        o.capInit = { mode, image: shots[i].image.toJPEG(92).toString("base64"), width: d.bounds.width, height: d.bounds.height, windows: rects, index: i };
        o.loadFile(path.join(__dirname, "overlay.html"));
        // the main window's zoom (Ctrl + wheel) is shared with every page of the app: the overlay must stay at 100% or the mouse and the picture drift apart
        o.webContents.on("did-finish-load", () => { try { const z = o.webContents.getZoomFactor(); if (Math.abs(z - 1) > 0.001) { o.webContents.setZoomFactor(1); } o.webContents.setVisualZoomLevelLimits(1, 1); } catch {} });
        o.setBounds(d.bounds);        // the whole monitor, taskbar included, before the page measures itself
        // shown, then put above everything again and brought forward: when the window in front belongs to another program
        // that Windows keeps in front (a game, a program run as administrator), a plain show() could leave this screen
        // under it or without the mouse
        o.once("ready-to-show", () => { o.setBounds(d.bounds); o.show(); o.setBounds(d.bounds); try { o.setAlwaysOnTop(true, "screen-saver"); o.moveTop(); } catch {} overlayActive = null; });
        o.capSeen = false;
        o.on("closed", () => { overlays = overlays.filter((x) => x !== o); if (!overlays.length && picking && picking.resolve === resolve) resolve(null); });
        overlays.push(o);
      });
      if (!overlays.length) resolve(null); else watchOverlays();
      // A selection screen that is up but never gets the mouse (seen when some windows were in front on the main monitor):
      // after 1.5 s, and again after 4 s, the screen under the mouse is checked. If it has had no mouse event of its own,
      // it is put on top and brought forward again, and what was in front is written to the log so the cause can be found.
      const check = (n) => setTimeout(async () => {
        if (!picking || picking.resolve !== resolve) return;
        try {
          const pt = screen.getCursorScreenPoint();
          const o = overlays.find((x) => { if (x.isDestroyed()) return false; const b = x.capDisplay.bounds; return pt.x >= b.x && pt.y >= b.y && pt.x < b.x + b.width && pt.y < b.y + b.height; });
          if (!o || o.capSeen) return;
          const fg = await ask("fg", 800).catch(() => null);

          o.setAlwaysOnTop(false); o.setAlwaysOnTop(true, "screen-saver"); o.showInactive(); o.moveTop(); o.setBounds(o.capDisplay.bounds); o.focus();
        } catch (e) { }
      }, n);
      check(1500); check(4000);
      setTimeout(() => { if (picking && picking.resolve === resolve && !overlays.some((o) => !o.isDestroyed() && o.isVisible())) { resolve(null); } }, 8000);
    });
    return result;
  } catch (e) { return null; }
  finally { closeOverlays(); picking = null; }
}
ipcMain.on("overlay-seen", (e) => { const o = BrowserWindow.fromWebContents(e.sender); if (o) o.capSeen = true; });
ipcMain.handle("overlay-init", (e) => { const o = BrowserWindow.fromWebContents(e.sender); return o && o.capInit ? o.capInit : null; });
ipcMain.on("overlay-done", (e, r) => {
  const o = BrowserWindow.fromWebContents(e.sender);
  if (!picking || !picking.resolve || !o) return;
  const resolve = picking.resolve; picking.resolve = null;
  if (!r) return resolve(null);
  if (r.color) return resolve({ color: String(r.color) });
  const d = o.capDisplay;
  const rect = { x: Math.max(0, Math.round(r.x)), y: Math.max(0, Math.round(r.y)), width: Math.round(r.w), height: Math.round(r.h) };
  resolve({ display: d, rect, image: o.capShot.image, sourceId: o.capShot.sourceId });
});

/* ------------------------------------------------------------------ screenshots */
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let busy = false, busyAt = 0;
/* A capture that never ended (Windows not answering, a window that never showed) used to leave the app "in the middle
   of a capture" until it was restarted: every capture key then did nothing. When a capture key is pressed and that
   state has lasted 20 seconds with no picker on screen and no recording running, the stale
   state is cleared and the new capture starts. Nothing is cleared by a timer alone: only when a capture is asked for.
   A picker that is open (region, colour, text, QR) is on screen, so it is never touched, however long it stays. */
function unstick() {
  if (!(busy || picking) || rec || scr) return;      // never during a recording or a scrolling capture, however long they run
  if (!busyAt) { busyAt = Date.now(); return; }
  if (Date.now() - busyAt < 20000 || overlays.some((o) => !o.isDestroyed() && o.isVisible())) return;

  try { if (picking && picking.resolve) picking.resolve(null); } catch {}
  try { closeOverlays(); } catch {}
  picking = null; busy = false; busyAt = 0;
}
setInterval(() => { if (busy || picking) { if (!busyAt) busyAt = Date.now(); } else busyAt = 0; }, 1000).unref();
async function shoot(mode) {
  unstick();
  if (busy || picking || rec) return;
  busy = true;
  try {
    await noteApp();
    if (S.delay > 0 && mode !== "region") await wait(Math.min(10, S.delay) * 1000);
    let img = null;
    if (mode === "fixed") {                                  // the region set beforehand: no dragging, straight to the picture
      if (!S.fixed) { busy = false; const f = await setFixed(); if (f) notify(APP, "Region set. Press " + (S.hotkeys.fixed || "the hotkey") + " to capture it."); return; }
      const all = screen.getAllDisplays(), d = all.find((x) => String(x.id) === String(S.fixed.display)) || screen.getPrimaryDisplay();
      img = cropTo((await grabDisplay(d)).image, d, S.fixed);
    } else if (mode === "region") {
      const r = await pick("region"); if (!r) return;
      img = cropTo(r.image, r.display, r.rect);
    } else if (mode === "window") {
      const fg = await ask("fg", 2000);
      if (!fg || !fg.w) { notify(APP, "Couldn't find the active window. Use the region capture and click the window."); return; }
      const r = toDip(fg), d = screen.getDisplayMatching(r);
      const g = await grabDisplay(d);
      img = cropTo(g.image, d, { x: r.x - d.bounds.x, y: r.y - d.bounds.y, width: r.width, height: r.height });
    } else {
      const want = typeof mode === "object" ? mode.screen : null; mode = "full";
      if (String(want || S.fullScreen) === "all" && screen.getAllDisplays().length > 1) img = await grabAll();
      else img = (await grabDisplay(fullDisplay(want))).image;
    }
    if (!img || img.isEmpty()) return;
    await afterShot(img, mode);
  } catch (e) { problem(APP, "That capture failed: " + e.message); }
  finally { busy = false; }
}
/** Lets the person drag the region once; it is remembered (with its screen) for the "set region" capture. */
async function setFixed() {
  if (picking || rec) return null;
  const r = await pick("region"); if (!r) return null;
  S.fixed = { display: r.display.id, x: Math.round(r.rect.x), y: Math.round(r.rect.y), width: Math.round(r.rect.width), height: Math.round(r.rect.height) };
  saveSettings(); if (tray) trayMenu();

  return S.fixed;
}
/* After a screenshot, per hotkey (Settings → After a capture → per hotkey; owner 12-10): "" = the usual choices above */
const AFTER_PRESETS = {
  edit: { save: true, copy: false, edit: true, upload: false, notify: false },          // straight into the editor
  copy: { save: false, copy: true, edit: false, upload: false, notify: false },          // only copied (not kept in the folder)
  save: { save: true, copy: false, edit: false, upload: false, notify: false },          // only saved
  share: { save: true, copy: false, edit: false, upload: true, notify: false },         // checked for personal info, uploaded, link copied
};
async function afterShot(img, mode, prefix) {
  const A = AFTER_PRESETS[(S.afterBy || {})[mode]] || S.afterShot, size = img.getSize();
  let it = null;
  const png = img.toPNG();
  const file = newFile(prefix || "Capture", "png");          // always kept: the history and the editor work from the file
  await writeSure(file, png);
  it = addHistory(file, "image", { w: size.width, h: size.height, temp: !A.save });
  if (A.copy) clipboard.writeImage(img);
 textSoon();
  tellPage("captured", { item: pubItem(it), edit: !!A.edit });
  if (A.edit) showWindow();
  else if (!A.save && !A.copy && !A.notify) showWindow();      // nothing else would show it happened: the window comes up with it in Latest
  else if (A.notify) notify("Screenshot taken", (A.copy ? "Copied. " : "") + "Click to edit it.", () => { showWindow(); tellPage("edit", { id: it.id }); });
}


/* ------------------------------------------------------------------ Full page, from the browser extension (owner 12-10)
   The aGoldenCapture extension (Brave and other Chromium browsers) draws a whole web page and hands the picture to the
   app here: a listener on this computer only (127.0.0.1), answering only with the key the app wrote into the
   extension's own folder (C:\Users\<you>\aGolden\aGoldenCapture\extension). Settings → Browser extension. */
const EXT_DIR = () => path.join(DATA(), "extension");
let extPort = 0, extSrv = null;
function extStop() { if (extSrv) { try { extSrv.close(); } catch (e) { } extSrv = null; extPort = 0; } }
function extStart() {
  if (extSrv) return;
  if (!S.extToken) { S.extToken = crypto.randomBytes(18).toString("hex"); saveSettings(); }
  const http = require("http");
  const srv = http.createServer((req, res) => {
    const end = (code, obj) => { res.writeHead(code, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }); res.end(JSON.stringify(obj || {})); };
    if (req.method === "OPTIONS") { res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "X-Token, Content-Type", "Access-Control-Allow-Methods": "POST, GET" }); return res.end(); }
    const u = new URL(req.url, "http://127.0.0.1");
    if (req.headers["x-token"] !== S.extToken) return end(403, { error: "Wrong key: reload the extension (brave://extensions) after aGoldenCapture updates." });
    if (u.pathname === "/ping") return end(200, { app: APP, version: app.getVersion() });
    if (u.pathname !== "/fullpage" || req.method !== "POST") return end(404, { error: "Not here." });
    const parts = []; let n = 0;
    req.on("data", (d) => { n += d.length; if (n > 300 * 1048576) { req.destroy(); return; } parts.push(d); });
    req.on("end", async () => {
      try {
        const img = nativeImage.createFromBuffer(Buffer.concat(parts)); if (img.isEmpty()) return end(400, { error: "That wasn't a picture." });
        const name = String(u.searchParams.get("name") || "Page").replace(/[^\w\- .]+/g, " ").trim().slice(0, 50) || "Page";
        await afterShot(img, "page", "Page " + name);

        end(200, { ok: true });
      } catch (e) { end(500, { error: e.message }); }
    });
  });
  const ports = [47613, 47614, 47615, 47616, 0]; let i = 0;
  const tryNext = () => srv.listen(ports[i], "127.0.0.1");
  srv.on("error", () => { i++; if (i < ports.length) tryNext(); });
  extSrv = srv;
  srv.on("listening", () => { extPort = srv.address().port; extWrite(); });
  tryNext();
}
/** The extension's files, from the app, into the user's aGolden folder, with where to reach the app. */
function extWrite() {
  try {
    const from = path.join(__dirname, "extension"), to = EXT_DIR(); fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(from)) if (f !== "config.js") fs.copyFileSync(path.join(from, f), path.join(to, f));
    fs.writeFileSync(path.join(to, "config.js"), "// Written by aGoldenCapture when it starts: where to reach it on this computer (only from this computer).\nself.AGCAP = " + JSON.stringify({ port: extPort, token: S.extToken }) + ";\n");
    const mf = JSON.parse(fs.readFileSync(path.join(to, "manifest.json"), "utf8")); mf.version = app.getVersion().split(".").slice(0, 3).join("."); fs.writeFileSync(path.join(to, "manifest.json"), JSON.stringify(mf, null, 1));
  } catch (e) { }
}

/* ------------------------------------------------------------------ recording (MP4, or a GIF made on this computer) */
let rec = null;      // {win, bar, border, file, stream, kind, started, it}
async function record(kind) {
  if (rec && rec.ready && !rec.started) return startRecording();      // set up and waiting for ▶: the hotkey starts it too
  if (rec) return stopRecording(false);
  if (busy || picking) return;
  // a GIF needs ffmpeg: without it the recording doesn't start, and the window says where to get it (Settings → Tools)
  if (kind === "gif" && !require("./media-engine").has("ffmpeg")) { showWindow(); setTimeout(() => tellPage("needTool", { feature: "Record GIF", tool: "ffmpeg", key: "ffmpeg" }), 400); return; }
  busy = true;
  try {
    await noteApp();
    const r = await pick("record"); if (!r) return;
    const d = r.display, full = r.rect.width >= d.bounds.width - 2 && r.rect.height >= d.bounds.height - 2;
    const ext = "mp4";
    const file = newFile(kind === "gif" ? "GIF-source" : "Recording", ext);
    rec = { kind, file, tmp: file + ".part", bytes: 0, started: 0, display: d, rect: r.rect };
    rec.out = fs.createWriteStream(rec.tmp);
    // the frame around the region and the bar under it are hidden from the recording itself (content protection)
    const b = { x: d.bounds.x + r.rect.x, y: d.bounds.y + r.rect.y, width: r.rect.width, height: r.rect.height };
    // its sides and corners resize the zone until ▶ (recframe.html); clicks go through it except on them
    if (!full) {
      rec.border = new BrowserWindow({ x: b.x - ZONE_G, y: b.y - ZONE_G, width: b.width + 2 * ZONE_G, height: b.height + 2 * ZONE_G, frame: false, transparent: true, resizable: false, movable: false, focusable: false,
        skipTaskbar: true, alwaysOnTop: true, hasShadow: false, show: false, webPreferences: { preload: path.join(__dirname, "preload-rec.js"), contextIsolation: true, sandbox: true } });
      rec.border.setIgnoreMouseEvents(true, { forward: true }); rec.border.setAlwaysOnTop(true, "screen-saver"); rec.border.setContentProtection(true);
      rec.border.loadFile(path.join(__dirname, "recframe.html"));
      rec.border.once("ready-to-show", () => rec && rec.border && rec.border.showInactive());
    }
    const barW = 430, barH = 52;
    let bx = Math.round(b.x + b.width / 2 - barW / 2), by = b.y + b.height + 8;
    if (by + barH > d.bounds.y + d.bounds.height) by = full ? d.bounds.y + d.bounds.height - barH - 60 : Math.max(d.bounds.y, b.y - barH - 8);
    bx = Math.max(d.bounds.x + 4, Math.min(bx, d.bounds.x + d.bounds.width - barW - 4));
    rec.bar = new BrowserWindow({ x: bx, y: by, width: barW, height: barH, frame: false, transparent: true, resizable: false, skipTaskbar: true, alwaysOnTop: true, hasShadow: false, show: false,
      webPreferences: { preload: path.join(__dirname, "preload-rec.js"), contextIsolation: true, sandbox: true } });
    rec.bar.setAlwaysOnTop(true, "screen-saver"); rec.bar.setContentProtection(true);
    rec.bar.loadFile(path.join(__dirname, "recbar.html"));
    rec.bar.once("ready-to-show", () => rec && rec.bar && rec.bar.showInactive());
    rec.bar.webContents.on("did-finish-load", () => { if (rec && rec.ready && !rec.started) barSend("ready", { kind: rec.kind, sound: rec.sound, zone: !!rec.border }); });
    rec.win = new BrowserWindow({ width: 400, height: 300, show: false, webPreferences: { preload: path.join(__dirname, "preload-rec.js"), contextIsolation: true, sandbox: true, backgroundThrottling: false } });
    rec.init = { sourceId: r.sourceId, kind, quality: S.recQuality || "balanced", fps: kind === "gif" ? Math.min(30, S.gifFps) : S.recFps, audio: kind !== "gif" && !!S.recAudio, mic: kind !== "gif" && !!S.recMic, cam: kind !== "gif" && !!S.recCam, cursor: !!S.cursor,
      crop: full ? null : { x: r.rect.x, y: r.rect.y, w: r.rect.width, h: r.rect.height }, screen: { w: d.bounds.width, h: d.bounds.height }, scale: d.scaleFactor };
    rec.win.loadFile(path.join(__dirname, "recorder.html"));

  } catch (e) { problem(APP, "The recording couldn't start: " + e.message); cleanupRec(true); }
  finally { busy = false; }
}
function barSend(cmd, data) { try { if (rec && rec.bar && !rec.bar.isDestroyed()) rec.bar.webContents.send("rec-cmd", cmd, data); } catch {} }
// The zone is set and the recorder is ready, but nothing is recorded until you press ▶ on the bar (or the record hotkey)
function startRecording() {
  if (!rec || !rec.ready || rec.started || rec.going) return;
  rec.going = true;
  try { rec.win.webContents.send("rec-cmd", "go"); } catch {}
}
function cleanupRec(discard) {
  const r = rec; rec = null;
  if (!r) return;
  for (const w of [r.win, r.bar, r.border]) { try { if (w && !w.isDestroyed()) w.destroy(); } catch {} }
  try { if (r.out) r.out.destroy(); } catch {}
  if (discard) { try { fs.unlinkSync(r.tmp); } catch {} }
}
function stopRecording(discard) {
  if (!rec) return;
  if (discard || !rec.started) { return cleanupRec(true); }
  if (rec.stopping) return;
  rec.stopping = true;
  try { rec.win.webContents.send("rec-cmd", "stop"); } catch {}
  setTimeout(() => { if (rec && rec.stopping) finishRecording(); }, 8000);       // the recorder didn't answer: keep what we have
}
function finishRecording(mime) {
  const r = rec; if (!r) return;
  rec = null;
  for (const w of [r.win, r.bar, r.border]) { try { if (w && !w.isDestroyed()) w.destroy(); } catch {} }
  r.out.end(() => {
    try {
      let file = r.file;
      if (mime && /webm/.test(mime)) file = file.replace(/\.mp4$/, ".webm");
      fs.renameSync(r.tmp, file);
      if (r.bytes < 2000) { try { fs.unlinkSync(file); } catch {} problem(APP, "Nothing was recorded."); return; }
      const secs = Math.round((Date.now() - r.started) / 1000);
      const it = addHistory(file, "video", { secs, w: r.rect.width, h: r.rect.height, gifSource: r.kind === "gif" });

      tellPage("captured", { item: pubItem(it), edit: false, gif: r.kind === "gif" ? { fps: S.gifFps, width: S.gifWidth } : null });
      if (r.kind !== "gif" && S.afterRec.notify) notify("Recording saved", path.basename(file) + " · click to show it.", () => shell.showItemInFolder(file));
    } catch (e) { problem(APP, "The recording couldn't be saved: " + e.message); }
  });
}
// the recorder got the screen another way than the first one: logged, and said once in the window (so it can be reported)
ipcMain.on("rec-note", (e, text) => { if (!rec || !rec.win || e.sender !== rec.win.webContents) return; if (!recNoted) { recNoted = true; tellPage("info", { text: "Recording works, through another way of reading the screen (" + String(text).split(" worked")[0].replace("screen source: ", "") + ")." }); } });
let recNoted = false;
/* Moving and resizing the zone: the frame's sides and corners (until ▶), the bar's ✥ (any time; the size stays).
 * rec.rect is the zone inside its screen; the recorder is told each change and cuts that part out of the screen. */
const ZONE_G = 12, ZONE_MIN = 64;
ipcMain.on("rec-zone", (e, cmd, d) => {
  if (!rec || !rec.border || rec.border.isDestroyed()) return;
  const fromFrame = e.sender === rec.border.webContents, fromBar = rec.bar && !rec.bar.isDestroyed() && e.sender === rec.bar.webContents;
  if (!fromFrame && !fromBar) return;
  if (cmd === "hover" && fromFrame) { try { rec.border.setIgnoreMouseEvents(!d && !rec.zoneDrag, { forward: true }); } catch {} return; }
  if (cmd === "begin") { const edge = String((d && d.edge) || ""); if (!/^(move|n|s|e|w|ne|nw|se|sw)$/.test(edge) || (edge === "move") !== fromBar || (edge !== "move" && rec.started)) return;
    rec.zoneDrag = { edge, r: Object.assign({}, rec.rect), bar: rec.bar.getPosition() }; return; }
  if (cmd === "end") { rec.zoneDrag = null; barSend("zone", null); try { rec.border.setIgnoreMouseEvents(true, { forward: true }); } catch {} return; }
  if (cmd !== "drag" || !rec.zoneDrag || !d) return;
  const g = rec.zoneDrag, o = g.r, B = rec.display.bounds, dx = Math.round(+d.dx || 0), dy = Math.round(+d.dy || 0);
  let x = o.x, y = o.y, r = o.x + o.width, btm = o.y + o.height;
  if (g.edge === "move") { x = Math.max(0, Math.min(B.width - o.width, o.x + dx)); y = Math.max(0, Math.min(B.height - o.height, o.y + dy)); r = x + o.width; btm = y + o.height; }
  else {
    if (/w/.test(g.edge)) x = Math.max(0, Math.min(r - ZONE_MIN, o.x + dx));
    if (/e/.test(g.edge)) r = Math.min(B.width, Math.max(x + ZONE_MIN, r + dx));
    if (/n/.test(g.edge)) y = Math.max(0, Math.min(btm - ZONE_MIN, o.y + dy));
    if (/s/.test(g.edge)) btm = Math.min(B.height, Math.max(y + ZONE_MIN, btm + dy));
  }
  rec.rect = { x, y, width: r - x, height: btm - y };
  try { rec.border.setBounds({ x: B.x + x - ZONE_G, y: B.y + y - ZONE_G, width: r - x + 2 * ZONE_G, height: btm - y + 2 * ZONE_G }); } catch {}
  if (g.edge === "move") { try { rec.bar.setPosition(g.bar[0] + (x - o.x), g.bar[1] + (y - o.y)); } catch {} }
  try { rec.win.webContents.send("rec-cmd", "crop", { x, y, w: rec.rect.width, h: rec.rect.height }); } catch {}
  // the bar shows the zone's size while it is resized or moved, in the video's pixels (even sizes, like the recorder makes them)
  const sf = (rec.display && rec.display.scaleFactor) || 1, px = (n) => Math.max(2, Math.round(n * sf) & ~1);
  barSend("zone", { w: px(rec.rect.width), h: px(rec.rect.height) });
});
ipcMain.handle("rec-init", (e) => (rec && rec.win && e.sender === rec.win.webContents ? rec.init : null));
ipcMain.on("rec-chunk", (e, buf) => { if (rec && rec.win && e.sender === rec.win.webContents && buf) { const b = Buffer.from(buf); rec.bytes += b.length; rec.out.write(b); } });
ipcMain.on("rec-state", (e, state, info) => {
  if (!rec || !rec.win || e.sender !== rec.win.webContents) return;
  if (state === "ready") { rec.ready = true; rec.sound = !!(info && info.sound); barSend("ready", { kind: rec.kind, sound: rec.sound, zone: !!rec.border }); }
  else if (state === "started") { rec.started = Date.now(); barSend("started", { kind: rec.kind }); try { if (rec.border) rec.border.webContents.send("rec-cmd", "fixed"); } catch {} }
  else if (state === "stopped") finishRecording(info && info.mime);
  else if (state === "error") { problem(APP, "The recording stopped: " + ((info && info.message) || "unknown problem") + (process.platform === "win32" && /Could not start video source/i.test(String(info && info.message)) ? ". Windows refuses screen recording to a program that runs as administrator: if aGoldenCapture was opened as administrator, close it, open it the normal way and record again (screenshots work either way)." : "")); if (rec.started && rec.bytes > 2000) finishRecording(info && info.mime); else cleanupRec(true); }
});
ipcMain.on("rec-bar", (e, cmd) => { if (!rec || !rec.bar || e.sender !== rec.bar.webContents) return; if (cmd === "go") startRecording(); else if (cmd === "stop") stopRecording(false); else if (cmd === "discard") stopRecording(true); else if (cmd === "pause" || cmd === "resume" || cmd === "mute" || cmd === "unmute") { try { rec.win.webContents.send("rec-cmd", cmd); } catch {} } });

/* ------------------------------------------------------------------ colour picker, OCR, pin */
async function pickColor() {
  if (busy || picking || rec) return;
  const r = await pick("color");
  if (r && r.color) { clipboard.writeText(r.color); notify("Colour copied", r.color); tellPage("color", { color: r.color }); }
}
async function ocr() {
  if (busy || picking || rec) return;
  busy = true;
  try {
    const r = await pick("region"); if (!r) return;
    const img = cropTo(r.image, r.display, r.rect); if (!img) return;
    // (12-18) a file of its own each time, written like a capture (one fixed name was still open from the last reading
    // when the next came: "UNKNOWN: unknown error, open", the same as the hidden-text check had on 12-17)
    const tmp = path.join(os.tmpdir(), "agoldencapture-ocr-" + process.pid + "-" + (++ocrRun) + ".png");
    await writeSure(tmp, img.toPNG());
    const res = await ask("ocr " + tmp, 20000);
    try { fs.unlinkSync(tmp); } catch {}
    if (!res || res.error) { notify("Text from screen", res && res.error ? res.error : "Windows' text recognition didn't answer."); return; }
    const text = String(res.text || "").trim();
    if (!text) { notify("Text from screen", "No text found there."); return; }
    clipboard.writeText(text);
    notify("Text copied", text.length > 120 ? text.slice(0, 120) + "…" : text);
    tellPage("ocr", { text });
  } finally { busy = false; }
}
/** Reads a QR code inside the area you drag: the text is copied; a web address can be opened from the notification. */
async function readQr() {
  if (busy || picking || rec) return;
  busy = true;
  try {
    const r = await pick("region"); if (!r) return;
    const img = cropTo(r.image, r.display, r.rect); if (!img) return;
    const s = img.getSize(), bgra = img.toBitmap(), rgba = new Uint8ClampedArray(bgra.length);
    for (let i = 0; i < bgra.length; i += 4) { rgba[i] = bgra[i + 2]; rgba[i + 1] = bgra[i + 1]; rgba[i + 2] = bgra[i]; rgba[i + 3] = 255; }
    let found = null; try { found = require("jsqr")(rgba, s.width, s.height, { inversionAttempts: "attemptBoth" }); } catch (e) { }
    const text = found && String(found.data || "").trim();
    if (!text) { notify("QR code", "No QR code found in that area."); return; }
    clipboard.writeText(text);
    const web = /^https?:\/\/\S+$/i.test(text);
    notify(web ? "Link copied (click to open)" : "QR text copied", text.length > 140 ? text.slice(0, 140) + "…" : text, web ? () => shell.openExternal(text) : null);
    tellPage("qr", { text });
  } finally { busy = false; }
}
const pins = new Set();
function pin(image) {
  const s = image.getSize(), d = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
  const k = Math.min(1, (d.workArea.width * 0.7) / (s.width / d.scaleFactor), (d.workArea.height * 0.7) / (s.height / d.scaleFactor));
  const w = Math.max(60, Math.round((s.width / d.scaleFactor) * k)), h = Math.max(40, Math.round((s.height / d.scaleFactor) * k));
  const p = new BrowserWindow({ x: Math.round(d.workArea.x + (d.workArea.width - w) / 2), y: Math.round(d.workArea.y + (d.workArea.height - h) / 2), width: w, height: h, frame: false, resizable: true, skipTaskbar: true,
    alwaysOnTop: true, hasShadow: true, minWidth: 40, minHeight: 30, backgroundColor: "#14161a", webPreferences: { preload: path.join(__dirname, "preload-pin.js"), contextIsolation: true, sandbox: true } });
  p.setAlwaysOnTop(true, "floating"); p.setAspectRatio(s.width / s.height);
  p.capImage = image;
  p.loadFile(path.join(__dirname, "pin.html"));
  pins.add(p); p.on("closed", () => pins.delete(p));
}
ipcMain.handle("pin-init", (e) => { const p = BrowserWindow.fromWebContents(e.sender); return p && p.capImage ? p.capImage.toDataURL() : null; });
ipcMain.on("pin-cmd", (e, cmd) => {
  const p = BrowserWindow.fromWebContents(e.sender); if (!p || !pins.has(p)) return;
  if (cmd === "close") p.close(); else if (cmd === "copy") clipboard.writeImage(p.capImage);
  else if (cmd === "zoom+" || cmd === "zoom-") { const b = p.getBounds(), k = cmd === "zoom+" ? 1.1 : 1 / 1.1; p.setBounds({ x: b.x, y: b.y, width: Math.max(40, Math.round(b.width * k)), height: Math.max(30, Math.round(b.height * k)) }); }
});

/* ------------------------------------------------------------------ scrolling capture (queue Q082; mock-up A picked 12-18)
   Pick the area (drag, or click a window), then press ▶ Start on the side panel: the area is scrolled with the mouse
   wheel and each new view is joined under the last one (scrollcap.js). The helper turns the wheel: first by handing the
   wheel to the window under the area without moving the mouse; if that window doesn't move, by turning the wheel with
   the mouse over the area (put back right after). No keys, no clicks. It stops at the bottom, on Stop here or Esc, or at
   30,000 pixels; the picture then goes the usual way (afterShot). The frame and the panel are kept out of the pictures. Windows only. */
const SC = require("./scrollcap");
let scr = null;
function scrSay(what, data) { try { if (scr && scr.panel && !scr.panel.isDestroyed()) scr.panel.webContents.send("scr-say", what, data); } catch {} }
function scrEnd() {
  const s = scr; scr = null; busy = false;
  if (!s) return;
  try { globalShortcut.unregister("Escape"); } catch {}
  for (const w of [s.panel, s.frame]) { try { if (w && !w.isDestroyed()) w.destroy(); } catch {} }
}
const bitmapOf = (f) => nativeImage.createFromBitmap(Buffer.from(f.px.buffer, f.px.byteOffset, f.px.byteLength), { width: f.w, height: f.h });
async function scrollShoot() {
  if (scr) { if (!scr.running) scrGo(); else if (!scr.stop) scr.stop = "stop"; return; }      // its hotkey again: Start, then Stop here
  unstick();
  if (busy || picking || rec || process.platform !== "win32") return;
  busy = true;
  try {
    await noteApp();
    const r = await pick("scroll");
    if (!r) { busy = false; return; }
    const d = r.display, rect = r.rect;
    if (rect.width < 60 || rect.height < 120) { busy = false; notify(APP, "That area is too small to scroll. Pick a taller one."); return; }
    const b = { x: d.bounds.x + rect.x, y: d.bounds.y + rect.y, width: rect.width, height: rect.height };
    const mid = screen.dipToScreenPoint({ x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) });
    const hw = await AH.ask("hwndat|" + mid.x + "|" + mid.y, 2000);           // the window under the area, before the frame is up
    const s = scr = { d, rect, mid, hwnd: /^[1-9]\d*$/.test(hw || "") ? hw : "", how: "post", running: false, stop: "" };
    s.frame = new BrowserWindow({ x: b.x - 3, y: b.y - 3, width: b.width + 6, height: b.height + 6, frame: false, transparent: true, resizable: false, movable: false, focusable: false,
      skipTaskbar: true, alwaysOnTop: true, hasShadow: false, show: false, webPreferences: { contextIsolation: true, sandbox: true } });
    s.frame.setIgnoreMouseEvents(true); s.frame.setAlwaysOnTop(true, "screen-saver"); s.frame.setContentProtection(true);
    s.frame.loadFile(path.join(__dirname, "scrollframe.html"));
    s.frame.once("ready-to-show", () => { try { if (!s.frame.isDestroyed()) s.frame.showInactive(); } catch {} });
    // the panel: beside the area (right, else left), else inside it at the right edge
    const wa = d.workArea, W = 250, H = Math.max(360, Math.min(620, b.height, wa.height - 20));
    let px = b.x + b.width + 10;
    if (px + W > wa.x + wa.width) px = b.x - 10 - W >= wa.x ? b.x - 10 - W : b.x + b.width - W - 12;
    const py = Math.max(wa.y, Math.min(b.y, wa.y + wa.height - H));
    s.panel = new BrowserWindow({ x: px, y: py, width: W, height: H, frame: false, transparent: true, resizable: false, skipTaskbar: true, alwaysOnTop: true, hasShadow: false, show: false,
      webPreferences: { preload: path.join(__dirname, "preload-scroll.js"), contextIsolation: true, sandbox: true } });
    s.panel.setAlwaysOnTop(true, "screen-saver"); s.panel.setContentProtection(true);
    s.panel.loadFile(path.join(__dirname, "scrollpanel.html"));
    s.panel.webContents.on("did-finish-load", () => scrSay("init", { speed: SC.SPEEDS[S.scrollSpeed] ? S.scrollSpeed : "normal" }));
    s.panel.once("ready-to-show", () => { try { if (!s.panel.isDestroyed()) s.panel.showInactive(); } catch {} });
    try { globalShortcut.register("Escape", () => { if (scr !== s) return; if (s.running) { if (!s.stop) s.stop = "stop"; } else scrEnd(); }); } catch {}

  } catch (e) { problem(APP, "The scrolling capture couldn't start: " + e.message); scrEnd(); }
}
ipcMain.on("scr-cmd", (e, cmd, data) => {
  const s = scr; if (!s || !s.panel || s.panel.isDestroyed() || e.sender !== s.panel.webContents) return;
  if (cmd === "go") scrGo();
  else if (cmd === "stop") { if (s.running && !s.stop) s.stop = "stop"; }
  else if (cmd === "cancel") { if (s.running) s.stop = "cancel"; else scrEnd(); }
  else if (cmd === "speed" && SC.SPEEDS[data]) { S.scrollSpeed = data; saveSettings(); }
});
async function scrGo() {
  const s = scr; if (!s || s.running) return;
  s.running = true; scrSay("running");

  const grab = async () => {
    const g = await grabDisplay(s.d), img = cropTo(g.image, s.d, s.rect);
    if (!img || img.isEmpty()) throw new Error("The area is off the screen.");
    const z = img.getSize(); return SC.frameOf(z.width, z.height, img.toBitmap());
  };
  const turn = async (n) => (await AH.ask("wheel|" + s.mid.x + "|" + s.mid.y + "|" + n + "|" + (s.how === "post" && s.hwnd ? "post|" + s.hwnd : "input"), 3000)) === "1";
  const other = async () => {
    if (s.how !== "post" || !s.hwnd) return false;
    s.how = "input";
    return true;
  };
  const step = (info) => {
    const imgs = [];
    for (const f of info.added) { try { imgs.push(bitmapOf(f).resize({ width: 220 }).toDataURL()); } catch {} }
    scrSay("part", { parts: info.parts, height: Math.round(info.height / (s.d.scaleFactor || 1)), imgs });
  };
  let res;
  try { res = await SC.run({ grab, turn, other, step, speed: () => S.scrollSpeed || "normal", stopped: () => (scr === s ? s.stop : "cancel"), maxPx: 30000 }); }
  catch (e) { scrEnd(); problem(APP, "The scrolling capture failed: " + e.message); return; }
  scrSay("busy", { text: "Joining…" });

  if (scr === s) scrEnd();
  if (res.why === "cancel" || !res.frame) return;
  if (!res.moves) { notify(APP, res.why === "wheel" ? "The mouse wheel couldn't be turned there." : "It didn't scroll: that part doesn't move with the mouse wheel, or it's already at the bottom. Nothing was saved."); return; }
  try { await afterShot(bitmapOf(res.frame), "scroll", "Scrolling"); }
  catch (e) { problem(APP, "The scrolling capture couldn't be saved: " + e.message); return; }
  if (res.why === "max") notify(APP, "It stopped at 30,000 pixels tall, the most it joins.");
  else if (res.why === "lost") notify(APP, "It stopped early: the picture changed in a way it couldn't follow (a pop-up or a video in the area?). What was joined so far is kept.");
}

/* ------------------------------------------------------------------ hotkeys */
// pause / resume a running recording: the bar does it, so its timer and ❚❚ / ▶ button stay right
function togglePause() { if (rec && rec.started && !rec.stopping) barSend("togglePause"); }
// on Linux, capturing the active window and text from the screen aren't there (they use Windows itself)
const WIN_ONLY = process.platform === "win32" ? [] : ["window", "ocr", "scroll"];
const ACTIONS = { pause: togglePause, fixed: () => shoot("fixed"), region: () => shoot("region"), window: () => shoot("window"), full: () => shoot("full"), scroll: () => scrollShoot(), record: () => record("mp4"), gif: () => record("gif"), color: pickColor, ocr, qr: readQr };
let hotkeyFail = {};
// Windows 11 can keep the Print screen key for its own Snipping Tool even while it lets this app register the same key:
// then Windows' tool opens and ours never hears the press. The registry value says whether that is switched on (missing = on, on recent Windows 11).
let snipOn = false;
function readSnip() {
  return new Promise((res) => {
    let out = ""; try {
      const p = spawn("reg.exe", ["query", "HKCU\\Control Panel\\Keyboard", "/v", "PrintScreenKeyForSnippingEnabled"], { windowsHide: true });
      p.stdout.on("data", (d) => { out += d; }); p.on("error", () => res(false));
      p.on("exit", () => { const m = /PrintScreenKeyForSnippingEnabled\s+REG_DWORD\s+0x([0-9a-f]+)/i.exec(out); res(m ? parseInt(m[1], 16) !== 0 : true); });
    } catch { res(false); }
  });
}
// the Windows setting as it is: "missing" (Windows' default: on), 0 (off) or 1 (on)
function readSnipRaw() {
  return new Promise((res) => {
    let out = ""; try {
      const p = spawn("reg.exe", ["query", "HKCU\\Control Panel\\Keyboard", "/v", "PrintScreenKeyForSnippingEnabled"], { windowsHide: true });
      p.stdout.on("data", (d) => { out += d; }); p.on("error", () => res("missing"));
      p.on("exit", () => { const m = /PrintScreenKeyForSnippingEnabled\s+REG_DWORD\s+0x([0-9a-f]+)/i.exec(out); res(m ? (parseInt(m[1], 16) ? 1 : 0) : "missing"); });
    } catch { res("missing"); }
  });
}
// sets that Windows setting (the same switch as Settings > Accessibility > Keyboard): 0, 1, or "missing" (the value removed)
function writeSnip(v) {
  const args = v === "missing" ? ["delete", "HKCU\\Control Panel\\Keyboard", "/v", "PrintScreenKeyForSnippingEnabled", "/f"]
    : ["add", "HKCU\\Control Panel\\Keyboard", "/v", "PrintScreenKeyForSnippingEnabled", "/t", "REG_DWORD", "/d", String(v ? 1 : 0), "/f"];
  return new Promise((res) => { try { const p = spawn("reg.exe", args, { windowsHide: true, stdio: "ignore" }); p.on("exit", res); p.on("error", res); } catch { res(); } })
    .then(() => snipChanged());
}
// then Windows is told the keyboard settings changed (what its own Settings page does after flipping that switch), so
// Print screen follows right away, without signing out. Through the app's helper (one message to every window).
async function snipChanged() {
  try { const r = await AH.ask("changed|Control Panel\\Keyboard", 5000); if (r !== "1") void 0; } catch {}
}
// Take over Print screen: on = the Windows setting off (what it was is kept), Print screen does prtAction;
// off = the Windows setting goes back to what it was. Also undone by Reset and Uninstall (danger.js onGone).
async function takePrt(on) {
  if (process.platform !== "win32") return;
  if (on) {
    if (!S.prtTake || S.prtPrev === null) S.prtPrev = await readSnipRaw();
    S.prtTake = true; await writeSnip(0);

  } else if (S.prtTake) {
    const prev = S.prtPrev === null ? "missing" : S.prtPrev;
    S.prtTake = false; S.prtPrev = null; await writeSnip(prev);

  }
  saveSettings(); await wait(300); hotkeys(); await checkSnip(false); if (tray) trayMenu();
}
// Reset and Uninstall (Settings → Danger zone) hand Print screen back to Windows first
try { require("./danger").onGone(async () => { if (S.prtTake) { await writeSnip(S.prtPrev === null ? "missing" : S.prtPrev); S.prtTake = false; S.prtPrev = null; saveSettings(); } }); } catch {}
const PRT_ACTIONS = ["region", "full", "window", "fixed", "scroll", "record", "gif", "ocr"];
const usesPrt = () => S.prtTake || Object.values(S.hotkeys).some((a) => /PrintScreen/i.test(a || ""));
async function checkSnip(tell) {
  if (process.platform !== "win32") return;
  const was = snipOn; snipOn = usesPrt() && await readSnip();
  if (snipOn && tell && !was) { notify("Print screen opens Windows' own tool", "Click here to hand the key to aGoldenCapture.", () => { calls.freePrintScreen().then(() => notify(APP, "Done. If Print screen still opens Windows' tool, sign out of Windows and back in.")); }); }
  if (snipOn !== was) tellPage("snip", { on: snipOn });
}
let hkRetry = null;
function hotkeys(again) {
  clearTimeout(hkRetry);
  if (!ACTIONS[S.prtAction]) S.prtAction = "region";      // an action that no longer exists: a region instead
  globalShortcut.unregisterAll(); hotkeyFail = {};
  // Take over Print screen: the plain key does the chosen action (a hotkey set to plain Print screen waits until it's off)
  const take = process.platform === "win32" && S.prtTake && ACTIONS[S.prtAction] && !WIN_ONLY.includes(S.prtAction);
  if (take) { let ok = false; try { ok = globalShortcut.register("PrintScreen", () => { ACTIONS[S.prtAction](); }); } catch { ok = false; } if (!ok) hotkeyFail.prt = true; }
  for (const [k, acc] of Object.entries(S.hotkeys)) {
    if (!acc || !ACTIONS[k] || WIN_ONLY.includes(k)) continue;
    if (take && /^printscreen$/i.test(acc)) continue;
    let ok = false;
    try { ok = globalShortcut.register(acc, () => { ACTIONS[k](); }); } catch { ok = false; }
    if (!ok) hotkeyFail[k] = true;
  }
  if (Object.keys(hotkeyFail).length) {
    if (!again) void 0;
    // a key another program held for a moment (or Windows, right after sign-in) is asked for again every 15 seconds until it's free
    hkRetry = setTimeout(() => hotkeys(true), 15000);
  } else if (again) void 0;
}

/* ------------------------------------------------------------------ the window, the tray */
/* Bringing the window forward never changes its size: Windows' "show" un-maximizes a maximized window, so it's
   only used when the window is hidden, and a maximized window stays maximized. */
function agShow(w) { const max = w.isMaximized(); if (!w.isVisible()) w.show(); if (w.isMinimized()) w.restore(); if (max && !w.isMaximized()) w.maximize(); w.focus(); }
function showWindow() { if (!win || win.isDestroyed()) createWindow(false); else agShow(win); }
function createWindow(hidden) {
  win = new BrowserWindow({ ...require("./frame").opts(), width: 1180, height: 860, minWidth: 420, minHeight: 500, title: APP, autoHideMenuBar: true, backgroundColor: "#14161a", show: !hidden,
    icon: path.join(__dirname, "icon.png"), webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true, backgroundThrottling: false } });
  applyHideSelf();
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (String(url).split("#")[0] === String(win.webContents.getURL()).split("#")[0]) return;      // the page reloading itself (a new language): allowed
    e.preventDefault(); if (/^https?:\/\//.test(url)) shell.openExternal(url); });
  win.loadFile(path.join(__dirname, "web", "index.html"));
  require("./tray").attach(win, { noStart: true, ownClose: true, name: "aGoldenCapture", tray: () => tray, ui: {"row": "card", "spots": [["#tab-set", "append"]]} });   // the "Minimize to the system tray" switch
  // closing the window keeps aGoldenCapture in the tray, so the hotkeys keep working
  win.on("close", (e) => { if (!quitting && require("./tray").close()) { e.preventDefault(); win.hide(); } else if (!quitting && !require("./tray").okToQuit()) e.preventDefault(); else if (!quitting) { quitting = true; setImmediate(() => app.quit()); } });
}
function applyStartup() { try { app.setLoginItemSettings({ openAtLogin: !!S.startup, path: require("./self").portable() || process.execPath, args: ["--hidden"] }); } catch {} }
/* Which screen Full screen takes: the one the mouse is on (at first), or one picked in Settings → Capture; the tray
 * offers each screen too when there are several. A picked screen that is no longer there falls back to the mouse's. */
const px = (v) => Math.round(v / 2) * 2;      // the size in real pixels (Windows rounds a scaled screen's size: 1707 × 1.5 = 2560.5)
const screenList = () => { const p = screen.getPrimaryDisplay().id; return screen.getAllDisplays().slice().sort((a, b) => a.bounds.x - b.bounds.x || a.bounds.y - b.bounds.y)
  .map((d, i) => ({ id: String(d.id), label: "Screen " + (i + 1) + " · " + px(d.bounds.width * d.scaleFactor) + " × " + px(d.bounds.height * d.scaleFactor) + (d.id === p ? " (main)" : "") })); };
function fullDisplay(want) {
  const id = String(want || S.fullScreen || "mouse"), d = id !== "mouse" && screen.getAllDisplays().find((x) => String(x.id) === id);
  return d || screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
}
function trayMenu() {
  const hk = (k) => (S.hotkeys[k] && !hotkeyFail[k] ? S.hotkeys[k] : undefined);
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: "Capture a region", accelerator: hk("region"), click: () => shoot("region") },
    { label: S.fixed ? "Capture the set region (" + S.fixed.width + " × " + S.fixed.height + ")" : "Capture the set region (not set yet)", accelerator: hk("fixed"), click: () => setTimeout(() => shoot("fixed"), 250) },
    { label: S.fixed ? "Change the set region…" : "Set the region…", click: () => setTimeout(setFixed, 250) },
    WIN_ONLY.includes("window") ? null : { label: "Capture the active window", accelerator: hk("window"), click: () => setTimeout(() => shoot("window"), 250) },
    { label: "Capture the full screen", accelerator: hk("full"), click: () => setTimeout(() => shoot("full"), 250) },
    ...(screenList().length > 1 ? [{ label: "Capture one screen", submenu: screenList().map((x) => ({ label: x.label, click: () => setTimeout(() => shoot({ screen: x.id }), 250) }))
      .concat([{ type: "separator" }, { label: "All screens in one picture", click: () => setTimeout(() => shoot({ screen: "all" }), 250) }]) }] : []),
    { type: "separator" },
    { label: rec ? (rec.started ? "Stop recording" : "Start the recording") : "Record the screen (MP4)", accelerator: hk("record"), click: () => record("mp4") },
    { label: "Record a GIF", accelerator: hk("gif"), click: () => record("gif"), enabled: !rec },
    { type: "separator" },
    { label: "Pick a colour", accelerator: hk("color"), click: pickColor },
    WIN_ONLY.includes("ocr") ? null : { label: "Text from the screen", accelerator: hk("ocr"), click: ocr },
    { label: "Read a QR code", accelerator: hk("qr"), click: readQr },
    { type: "separator" },
    { label: "Open aGoldenCapture", click: showWindow },
    { label: "Open the captures folder", click: () => { fs.mkdirSync(folder(), { recursive: true }); shell.openPath(folder()); } },
    { type: "separator" },
    { label: "Quit", click: () => { if (!require("./tray").okToQuit()) return; quitting = true; app.quit(); } },
  ].filter(Boolean)));
}

/* ------------------------------------------------------------------ what the page can ask for */
// a video's preview picture: one frame the page took from it (cmd saveThumb), kept in thumbs\<id>.jpg
const THUMBS = () => path.join(DATA(), "thumbs"), thumbFile = (id) => path.join(THUMBS(), String(id).replace(/[^0-9a-f]/gi, "") + ".jpg");
function thumbOf(it) {
  if (it.kind === "video") { try { return fs.readFileSync(thumbFile(it.id)).toString("base64"); } catch { return ""; } }
  if (it.kind !== "image") return "";
  try { const img = nativeImage.createFromPath(it.path); if (img.isEmpty()) return ""; const s = img.getSize(); const k = Math.min(1, 320 / s.width, 200 / s.height); return img.resize({ width: Math.max(1, Math.round(s.width * k)), height: Math.max(1, Math.round(s.height * k)), quality: "good" }).toJPEG(72).toString("base64"); } catch { return ""; }
}
const pubItem = (it) => ({ id: it.id, name: it.name, kind: it.kind, at: it.at, size: it.size, link: it.link || "", w: it.w || 0, h: it.h || 0, secs: it.secs || 0, gone: !fs.existsSync(it.path), gifSource: !!it.gifSource, temp: !!it.temp });
const fromDataUrl = (u) => { const m = /^data:image\/(png|jpeg|webp);base64,(.+)$/s.exec(String(u || "")); return m ? nativeImage.createFromBuffer(Buffer.from(m[2], "base64")) : null; };
const calls = {
  setFixed: async () => { if (!S.hideSelf) { win && win.hide(); await wait(300); } const f = await setFixed(); if (!S.hideSelf) win && win.show(); return { settings: S, hotkeyFail, set: !!f }; },
  screens: async () => ({ list: screenList(), pick: S.fullScreen || "mouse" }),
  clearFixed: async () => { S.fixed = null; saveSettings(); if (tray) trayMenu(); return { settings: S, hotkeyFail }; },
  state: async () => ({ version: app.getVersion(), settings: S, folder: folder(), folderCustom: !!S.folder, folderOld: folderOld(), hotkeyFail, snip: snipOn, recording: !!rec, platform: process.platform === "win32" ? "windows" : "linux" }),
  settings: async (a) => {
    for (const k of ["cursor", "recAudio", "recMic", "recCam", "ocrIndex", "extOn", "startup", "hideSelf", "editorWindow"]) if (k in a) S[k] = !!a[k];
    if (a.afterBy && typeof a.afterBy === "object") for (const [m, v] of Object.entries(a.afterBy)) if (HOTKEYS[m] !== undefined) { if (AFTER_PRESETS[v]) S.afterBy[m] = v; else delete S.afterBy[m]; }
    if ("ocrIndex" in a && S.ocrIndex) textSoon();
    if ("extOn" in a && (process.platform === "win32" || process.platform === "linux")) { if (S.extOn) extStart(); else extStop(); }
    if (typeof a.prtAction === "string" && PRT_ACTIONS.includes(a.prtAction)) S.prtAction = a.prtAction;
    if ("prtTake" in a && !!a.prtTake !== !!S.prtTake) await takePrt(!!a.prtTake);
    if ("hideSelf" in a) applyHideSelf();
    if ("recQuality" in a && ["small", "balanced", "high", "best"].includes(a.recQuality)) S.recQuality = a.recQuality;
    if (typeof a.fullScreen === "string" && (a.fullScreen === "mouse" || a.fullScreen === "all" || screenList().some((x) => x.id === a.fullScreen))) S.fullScreen = a.fullScreen;
    for (const [k, lo, hi] of [["recFps", 5, 60], ["gifFps", 5, 50], ["gifWidth", 0, 1920], ["delay", 0, 10]]) if (k in a) S[k] = Math.max(lo, Math.min(hi, Math.round(Number(a[k])) || 0));
    for (const g of ["afterShot", "afterRec"]) if (a[g] && typeof a[g] === "object") for (const k of Object.keys(DEFAULTS[g])) if (k in a[g]) S[g][k] = !!a[g][k];
    if (a.sort && typeof a.sort === "object") {
      if ("date" in a.sort && ["none", "year", "month", "day"].includes(a.sort.date)) S.sort.date = a.sort.date;
      for (const k of ["app", "type"]) if (k in a.sort) S.sort[k] = !!a.sort[k];
    }
    if (a.hotkeys && typeof a.hotkeys === "object") for (const k of Object.keys(HOTKEYS)) if (k in a.hotkeys) S.hotkeys[k] = String(a.hotkeys[k] || "").slice(0, 60);
    saveSettings(); hotkeys(); applyStartup(); if (tray) trayMenu();
    return { settings: S, hotkeyFail };
  },
  // Windows 11 keeps the Print screen key for the Snipping Tool; this is the same switch as in Settings > Accessibility > Keyboard
  // Windows' own page with "Use the Print screen key to open screen capture" (Settings → Accessibility → Keyboard),
  // for people who'd rather flip it themselves or check it: only asks Windows to open its Settings page
  openSnipSetting: async () => { if (process.platform !== "win32") return { ok: false }; try { await shell.openExternal("ms-settings:easeofaccess-keyboard"); return { ok: true }; } catch (e) { return { ok: false, error: String(e.message || e) }; } },
  // Settings > "Reset the capture keys": what closing and opening the app again did, without closing it
  resetKeys: async () => {
    if (rec) return { hotkeyFail, recording: true };
    const was = "busy " + busy + ", picking " + (picking ? picking.mode : "no");
    try { if (picking && picking.resolve) picking.resolve(null); } catch {}
    try { closeOverlays(); } catch {}
    picking = null; busy = false; busyAt = 0;
    hotkeys(); if (tray) trayMenu();

    return { hotkeyFail };
  },
  freePrintScreen: async () => {
    await writeSnip(0);
    await wait(400); hotkeys(); await checkSnip(false); if (tray) trayMenu();

    return { hotkeyFail, snip: snipOn };
  },
  pickFolder: async () => {
    const r = await dialog.showOpenDialog(win, { title: "Where should captures be saved?", defaultPath: folder(), properties: ["openDirectory", "createDirectory"] });
    if (!r.canceled && r.filePaths[0]) { const sd = require("./savedir"), was = folder(), m = await sd.offerMove(was, r.filePaths[0], win, { only: ownFiles() }); S.folder = r.filePaths[0]; saveSettings(); if (m.moved && sd.remap(H, "path", was, r.filePaths[0], m)) saveHistory(); }
    return { folder: folder(), custom: !!S.folder, old: folderOld() };
  },
  // "Use the default": back to C:\Users\<you>\aGolden\<app>\Files (offers to move what's in the folder you picked)
  defaultFolder: async () => {
    if (!S.folder && !folderOld()) return { folder: folder(), custom: false, old: false };
    const sd = require("./savedir"), was = folder(), def = homeFiles();
    try { fs.mkdirSync(def, { recursive: true }); } catch {}
    const m = await sd.offerMove(was, def, win, { only: ownFiles() }); S.folder = ""; S.useHome = true; saveSettings();
    if (m.moved && sd.remap(H, "path", was, def, m)) saveHistory();
    return { folder: folder(), custom: false, old: folderOld() };
  },
  // screenshots hide the window first so it isn't in the picture; recordings leave it where it is (you start them with ▶)
  capture: async (a) => { const f = ACTIONS[a.mode]; if (!f || WIN_ONLY.includes(a.mode)) return {}; if (win && !win.isDestroyed() && a.mode !== "record" && a.mode !== "gif" && !S.hideSelf) { win.hide(); await wait(280); } f(); return {}; },
  stopRecording: async () => { stopRecording(false); return {}; },
  extInfo: async () => ({ folder: EXT_DIR(), on: !!S.extOn, port: extPort, there: fs.existsSync(path.join(EXT_DIR(), "manifest.json")) }),
  openExtFolder: async () => { extWrite(); await shell.openPath(EXT_DIR()); return {}; },
  textInfo: async () => { const pics = H.filter((x) => x.kind === "image" && !x.temp); return { on: !!S.ocrIndex, read: pics.filter((x) => x.text !== undefined).length, total: pics.length, can: process.platform === "win32" }; },
  history: async (a) => { const off = Math.max(0, a.offset | 0); const key = { date: (it) => it.at, size: (it) => it.size || 0, name: (it) => String(it.name || "").toLowerCase() }[a.sort] || ((it) => it.at); const qs = String(a.q || "").toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8), hit = (it) => { const t = (String(it.name || "") + " " + (it.text || "")).toLowerCase(); return qs.every((w) => t.includes(w)); };      // the search box: names and the words read in pictures
    const list = H.filter((it) => (!a.kind || it.kind === a.kind) && (!qs.length || hit(it))).sort((x, y) => { const p = key(x), q = key(y); return (p < q ? -1 : p > q ? 1 : y.at - x.at) * (a.dir === "asc" ? 1 : -1); }); return { items: list.slice(off, off + 40).map((it) => Object.assign(pubItem(it), { thumb: thumbOf(it) })), total: list.length }; },
  item: async (a) => { const it = byId(a.id); return it ? { item: pubItem(it) } : {}; },
  read: async (a) => { const it = byId(a.id); if (!it || it.kind !== "image") return {}; const img = nativeImage.createFromPath(it.path); return img.isEmpty() ? {} : { dataUrl: img.toDataURL(), item: pubItem(it) }; },
  saveEdited: async (a) => {            // from the editor: over the same capture, or as a new one
    const img = fromDataUrl(a.dataUrl); if (!img || img.isEmpty()) throw new Error("Nothing to save.");
    let it = a.id && !a.asNew ? byId(a.id) : null;
    const s = img.getSize();
    let note = "";
    if (it && it.kind === "image") {
      try { await writeSure(it.path, img.toPNG()); }
      catch (e) {      // the old file stays locked: the edit goes into a new file next to it, and History points there
        const old = it.path, file = path.join(path.dirname(old), path.basename(old, path.extname(old)) + "_edited_" + stamp() + ".png");
        await writeSure(file, img.toPNG());
        it.path = file; it.name = path.basename(file); note = "Saved as a new file, " + it.name + ": Windows wouldn't let the old one be written over (another program had it open).";
        try { fs.unlinkSync(old); } catch {}

      }
      it.size = fs.statSync(it.path).size; it.w = s.width; it.h = s.height; it.link = ""; if (!a.keepTemp) it.temp = false; saveHistory();
    }
    else { const file = newFile("Capture", "png"); await writeSure(file, img.toPNG()); it = addHistory(file, "image", { w: s.width, h: s.height }); }
    return { item: Object.assign(pubItem(it), { thumb: thumbOf(it) }), note };
  },
  saveEditedAs: async (a) => {          // from the editor: "Save as…", anywhere on the computer, PNG or JPG
    const img = fromDataUrl(a.dataUrl); if (!img || img.isEmpty()) throw new Error("Nothing to save.");
    const base = String(a.name || "capture").replace(/\.[a-z0-9]+$/i, "").replace(/[\\/:*?"<>|]/g, "_") || "capture";
    let dir = S.saveAsDir || folder(); try { if (!fs.statSync(dir).isDirectory()) dir = folder(); } catch { dir = folder(); }
    fs.mkdirSync(dir, { recursive: true });
    const r = await dialog.showSaveDialog(win, { title: "Save the picture as", defaultPath: path.join(dir, base + ".png"),
      filters: [{ name: "PNG picture", extensions: ["png"] }, { name: "JPG picture", extensions: ["jpg", "jpeg"] }] });
    if (r.canceled || !r.filePath) return { cancelled: true };
    let file = r.filePath; if (!/\.(png|jpe?g)$/i.test(file)) file += ".png";
    fs.writeFileSync(file, /\.jpe?g$/i.test(file) ? img.toJPEG(92) : img.toPNG());
    S.saveAsDir = path.dirname(file); saveSettings();
    // a copy stays in History too, so what was saved somewhere else can still be found, shared or edited again from the app
    let it = null;
    try {
      const s = img.getSize(), low = path.resolve(file).toLowerCase(), inside = low.startsWith(path.resolve(folder()).toLowerCase() + path.sep);
      if (inside) { it = H.find((x) => path.resolve(x.path).toLowerCase() === low); if (it) { it.size = fs.statSync(file).size; it.w = s.width; it.h = s.height; it.link = ""; it.temp = false; saveHistory(); } else it = addHistory(file, "image", { w: s.width, h: s.height }); }      // saved inside the captures folder: that file is the history entry
      else { const copy = newFile("Capture", "png"); fs.writeFileSync(copy, img.toPNG()); it = addHistory(copy, "image", { w: s.width, h: s.height }); }
      tellPage("refresh", {});
    } catch (e) { }
    return { file, item: it ? pubItem(it) : null };
  },
  importImage: async (a) => { const img = fromDataUrl(a.dataUrl); if (!img || img.isEmpty()) throw new Error("That isn't a picture."); const s = img.getSize(); const file = newFile("Capture", "png"); fs.writeFileSync(file, img.toPNG()); const it = addHistory(file, "image", { w: s.width, h: s.height }); return { item: pubItem(it) }; },
  fromClipboard: async () => { const img = await clipboard.readImage(); if (img.isEmpty()) return {}; const s = img.getSize(); const file = newFile("Capture", "png"); fs.writeFileSync(file, img.toPNG()); const it = addHistory(file, "image", { w: s.width, h: s.height }); return { item: pubItem(it) }; },
  // Hide personal info: every word in the picture with where it is, by Windows' own text recognition (no internet). Windows
  // reads at most 2600 pixels a side, so a bigger picture is read in overlapping pieces; small text is read at twice the size.
  ocrWords: async (a) => {
    if (process.platform !== "win32") return { words: null };
    const img = fromDataUrl(a.dataUrl); if (!img || img.isEmpty()) return { words: null };
    // read at two sizes, and keep what either finds (owner 12-20: a path in a terminal was skipped at one size and read at
    // the other, so one of five lines with the name stayed clear). Small pictures at 2× and 3×, the others at 1× and 2×.
    // censoring before speed (owner 12-20: "even if it takes more time to scan, censoring is priority"): three sizes
    const S = img.getSize(), M = Math.max(S.width, S.height), ups = M <= 1400 ? [2, 3, 4] : M <= 2800 ? [1, 2, 3] : [1, 2];
    // light text on a dark background (a terminal) is read far better turned into dark text on white (owner 12-20: of six
    // lines with the name in a terminal, two to four were read; turned, all six). Every picture is read both ways: a dark
    // window can sit inside a light screen.
    const passes = ups.map((up) => ({ up, pic: img })), bm = img.toBitmap();
    let turned = null;
    {
      const inv = Buffer.alloc(bm.length);
      for (let i = 0; i < bm.length; i += 4) { const v = 255 - Math.round(bm[i] * 0.11 + bm[i + 1] * 0.59 + bm[i + 2] * 0.3); inv[i] = inv[i + 1] = inv[i + 2] = v; inv[i + 3] = 255; }
      turned = nativeImage.createFromBitmap(inv, { width: S.width, height: S.height });
      for (const up of ups) passes.push({ up, pic: turned });
      // white text on a coloured box with a glow or a border (owner 12-20: a folder path in an installer's box was never
      // read, either way round): only the near-white pixels kept, black on white, at two levels. Windows then reads it.
      for (const t of [200, 170]) {
        const th = Buffer.alloc(bm.length);
        for (let i = 0; i < bm.length; i += 4) { const l = bm[i] * 0.11 + bm[i + 1] * 0.59 + bm[i + 2] * 0.3, mn = Math.min(bm[i], bm[i + 1], bm[i + 2]); th[i] = th[i + 1] = th[i + 2] = l >= t && mn >= t - 40 ? 0 : 255; th[i + 3] = 255; }
        const whites = nativeImage.createFromBitmap(th, { width: S.width, height: S.height });
        for (const up of ups) passes.push({ up, pic: whites });
      }
    }
    const T = 2400, O = 200, out = [], had = new Set();
    // a file of its own for each piece and each reading (12-17: a big picture's second piece was written over the first
    // while Windows still had it open: "UNKNOWN: unknown error, open …", and the check gave up)
    const base = path.join(os.tmpdir(), "agoldencapture-hide-" + process.pid + "-" + (++ocrRun));
    for (const [pn, { up, pic }] of passes.entries()) {
    const big = up > 1 ? pic.resize({ width: S.width * up, height: S.height * up, quality: "best" }) : pic, W = S.width * up, H = S.height * up;
    for (let y = 0; y < H; y += T - O) {
      for (let x = 0; x < W; x += T - O) {
        const w = Math.min(T, W - x), h = Math.min(T, H - y), tmp = base + "-" + pn + "-" + x + "-" + y + ".png";
        await writeSure(tmp, big.crop({ x, y, width: w, height: h }).toPNG());     // tries again while Windows is busy with it
        const r = await ask("ocrw " + tmp, 30000);
        setTimeout(() => { try { fs.unlinkSync(tmp); } catch {} }, 3000);          // once Windows has let go of it
        if (!r || r.error) return { words: null, error: r && r.error };
        for (const o of r.words || []) {
          const g = { t: o.t, l: pn + ":" + y + ":" + x + ":" + o.l, x: (o.x + x) / up, y: (o.y + y) / up, w: o.w / up, h: o.h / up };
          const id = g.t + "|" + Math.round(g.x / 4) + "|" + Math.round(g.y / 4); if (!had.has(id)) { had.add(id); out.push(g); }      // read twice (pieces overlap, sizes, both ways)
        }
        if (x + w >= W) break;
      }
      if (y + Math.min(T, H - y) >= H) break;
    }
    }
    // a second look, in short pieces, at what Windows skipped on the lines it read: it drops a whole folder path with no
    // spaces in it (owner 12-20: "it missed another censor"). desktop/ocrslices.js
    try {
      let rn = 0;
      const extra = await require("./ocrslices").reread(img, turned, out, async (pic) => {
        const f = base + "-r" + (++rn) + ".png"; await writeSure(f, pic.toPNG());
        const r = await ask("ocrw " + f, 30000); setTimeout(() => { try { fs.unlinkSync(f); } catch {} }, 3000);
        return r && !r.error ? r.words || [] : null;
      });
      for (const g of extra) { const id = g.t + "|" + Math.round(g.x / 4) + "|" + Math.round(g.y / 4); if (!had.has(id)) { had.add(id); out.push(g); } }
    } catch (e) { }
    return { words: out };
  },
  copyImage: async (a) => { const it = a.id ? byId(a.id) : null; const img = a.dataUrl ? fromDataUrl(a.dataUrl) : it ? nativeImage.createFromPath(it.path) : null; if (img && !img.isEmpty()) await clipboard.writeImage(img); return {}; },
  copyText: async (a) => { await clipboard.writeText(String(a.text || "")); return {}; },
  setLink: async (a) => { const it = byId(a.id); if (it) { it.link = String(a.link || ""); saveHistory(); } return {}; },
  addFile: async (a) => {               // a file the page hands over
    if (typeof a.name !== "string" || !/\.(gif|png|mp4|webm)$/i.test(a.name)) throw new Error("Bad file");
    const ext = a.name.split(".").pop().toLowerCase(), file = newFile(ext === "gif" ? "GIF" : "Capture", ext);
    fs.writeFileSync(file, Buffer.from(a.data));
    const it = addHistory(file, ext === "gif" ? "gif" : ext === "png" ? "image" : "video", { link: String(a.link || "") });
    if (a.removeId) { const old = byId(a.removeId); if (old && old.gifSource) { try { fs.unlinkSync(old.path); } catch {} H = H.filter((x) => x !== old); saveHistory(); } }
    return { item: pubItem(it) };
  },
  keep: async (a) => { const it = byId(a.id); if (it) { it.temp = false; saveHistory(); } return { item: it ? pubItem(it) : null }; },      // Save: a screenshot that wasn't going to be kept is kept
  open: async (a) => { const it = byId(a.id); if (it) shell.openPath(it.path); return {}; },
  showInFolder: async (a) => { const it = byId(a.id); if (it && fs.existsSync(it.path)) shell.showItemInFolder(it.path); return {}; },
  show: async (a) => { const it = byId(a.id); if (it) shell.showItemInFolder(it.path); return {}; },
  openFolder: async () => { fs.mkdirSync(folder(), { recursive: true }); shell.openPath(folder()); return {}; },
  saveThumb: async (a) => { const it = byId(a.id), u = String(a.dataUrl || "");
    if (!it || it.kind !== "video" || !/^data:image\/jpeg;base64,/.test(u) || u.length > 600000) return {};
    const img = nativeImage.createFromDataURL(u); if (img.isEmpty()) return {};
    const s = img.getSize(), k = Math.min(1, 320 / s.width, 200 / s.height), out = k < 1 ? img.resize({ width: Math.max(1, Math.round(s.width * k)), height: Math.max(1, Math.round(s.height * k)), quality: "good" }) : img;
    fs.mkdirSync(THUMBS(), { recursive: true }); fs.writeFileSync(thumbFile(it.id), out.toJPEG(80)); return { ok: true }; },
  remove: async (a) => { const it = byId(a.id); if (it) { try { fs.unlinkSync(thumbFile(it.id)); } catch {} if (a.file) { try { await shell.trashItem(it.path); } catch { try { fs.unlinkSync(it.path); } catch {} } } H = H.filter((x) => x !== it); saveHistory(); } return {}; },
  pin: async (a) => { const it = a.id ? byId(a.id) : null; const img = a.dataUrl ? fromDataUrl(a.dataUrl) : it ? nativeImage.createFromPath(it.path) : null; if (img && !img.isEmpty()) pin(img); return {}; },
  notify: async (a) => { notify(String(a.title || APP), String(a.body || ""), a.id ? () => { const it = byId(a.id); if (a.check && it) { if (S.editorWindow === false) { showWindow(); tellPage("edit", { id: it.id, check: true }); } else editorWindow(it.id, null, true); } else if (it && it.link) shell.openExternal(it.link); else showWindow(); } : showWindow); return {}; },
  showWindow: async () => { showWindow(); return {}; },
  item: async (a) => { const it = byId(a.id); return { item: it ? pubItem(it) : null }; },
  notifyRefresh: async () => { tellPage("refresh", {}); return {}; },
  editWindow: async (a) => { if (!byId(a.id)) throw new Error("That picture is gone."); editorWindow(a.id, a.draft && /^d[a-z0-9]{4,30}$/.test(a.draft) ? a.draft : null, !!a.check); return {}; },
  log: async (a) => { return {}; },
};
ipcMain.handle("cap", async (_e, name, args) => {
  if (!calls[name]) throw new Error("Unknown call " + name);
  const r = await calls[name](args || {});
  return r === undefined ? {} : JSON.parse(JSON.stringify(r));
});
// GIFs from recordings and the video / GIF editor, on this computer
require("./media-engine").setup({
  pathOf: (id) => { const it = byId(id); return it ? it.path : ""; },
  add: (src, name, removeId) => {
    const ext = String(name).split(".").pop().toLowerCase(), file = newFile(ext === "gif" ? "GIF" : "Capture", ext);
    fs.copyFileSync(src, file);
    const it = addHistory(file, ext === "gif" ? "gif" : "video", {});
    if (removeId) { const old = byId(removeId); if (old && old.gifSource) { try { fs.unlinkSync(old.path); } catch {} H = H.filter((x) => x !== old); saveHistory(); } }
    tellPage("refresh", {});
    return pubItem(it);
  },
});
ipcMain.handle("app-version", () => app.getVersion());

/* ---- updates from the GitHub release */
const parts = (v) => String(v).replace(/^v/, "").split(".").map((x) => parseInt(x, 10) || 0);
function newer(a, b) { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; }
ipcMain.handle("update-check", async () => {
  const current = app.getVersion(), page = RELEASES;
  // the newest version from where the release page's address points (not counted against GitHub's hourly limit)
  try {
    const res = await fetch(page, { redirect: "manual", headers: { "User-Agent": "aGoldenCapture" } });
    if (res.status === 429) return { ok: false, error: "rate-limit", reset: Math.floor(Date.now() / 1000) + (Number(res.headers.get("retry-after")) || 3600), current };
    const loc = res.headers.get("location") || "", v = /\/releases\/tag\/v?([^/?#]+)$/.exec(loc);
    if (!v) return { ok: false, error: res.status === 404 || /\/releases\/?$/.test(loc) ? "http-404" : "http-" + res.status, current };
    const latest = v[1];
    exeAssetUrl = page.replace(/\/releases\/latest$/, "/releases/download/v" + latest + "/" + EXE_NAME);          // the plain download link (not counted either)
    return { ok: true, current, latest, available: newer(latest, current) };
  } catch { return { ok: false, error: "network", current }; }
});
ipcMain.handle("update-install", async (e) => {
  const target = require("./self").file();
  if (!target) return { ok: false, error: "not-portable" };
  if (!exeAssetUrl) return { ok: false, error: "no-asset" };
  try {
    let res = await fetch(exeAssetUrl, { headers: { "User-Agent": "aGoldenCapture" }, redirect: "manual" });          // the plain download link: no key, not counted
    if (res.status >= 300 && res.status < 400) res = await fetch(res.headers.get("location"));
    if (!res.ok) return { ok: false, error: "http-" + res.status };
    const total = Number(res.headers.get("content-length")) || 0;
    const tmp = path.join(os.tmpdir(), APP + "-update.exe");
    const out = fs.createWriteStream(tmp);
    const reader = res.body.getReader();
    let done = 0, last = -1;
    for (;;) {
      const { done: end, value } = await reader.read();
      if (end) break;
      out.write(Buffer.from(value)); done += value.length;
      if (total) { const pct = Math.floor((done * 100) / total); if (pct !== last) { last = pct; e.sender.send("update-progress", pct); } }
    }
    await new Promise((r, j) => out.end((err) => (err ? j(err) : r())));
    // the whole program or nothing (12-17 sweep): a dropped connection must never copy a cut-off file over the app
    { let sz = -1, mz = ""; try { sz = fs.statSync(tmp).size; const fd = fs.openSync(tmp, "r"), b = Buffer.alloc(2); fs.readSync(fd, b, 0, 2, 0); fs.closeSync(fd); mz = b.toString("latin1"); } catch {}
      if (sz <= 0 || (total && sz !== total) || mz !== (process.platform === "linux" ? "\x7fE" : "MZ")) { try { fs.rmSync(tmp, { force: true }); } catch {} return { ok: false, error: "incomplete" }; } }
    if (/[%^&|<>!"]/.test(target) || /[%^&|<>!"]/.test(os.tmpdir())) return { ok: false, error: "odd-path" };      // these break the update script
    if (process.platform === "linux") {           // a new file next to the AppImage, renamed over it, then started
      const next = target + ".new"; fs.copyFileSync(tmp, next); fs.chmodSync(next, 0o755); fs.renameSync(next, target); try { fs.unlinkSync(tmp); } catch {}
      spawn(target, [], { detached: true, stdio: "ignore" }).unref(); setTimeout(() => app.quit(), 300); return { ok: true };
    }
    const script = path.join(os.tmpdir(), APP + "-update.cmd");
    fs.writeFileSync(script, ["@echo off", "set tries=0", ":wait", "timeout /t 1 /nobreak >nul",
      `copy /y "${tmp}" "${target}" >nul 2>&1 && goto run`, "set /a tries+=1", "if %tries% lss 60 goto wait", "exit /b 1",
      ":run", `start "" "${target}"`, `del "${tmp}"`, 'del "%~f0"'].join("\r\n"));
    spawn("cmd.exe", ["/c", script], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    setTimeout(() => app.quit(), 300);
    return { ok: true };
  } catch { return { ok: false, error: "network" }; }
});

app.whenReady().then(() => {
  loadData(); dropTemp(); textSoon(); setTimeout(dropOldThumbs, 30000); if (S.extOn && (process.platform === "win32" || process.platform === "linux")) extStart();
  // cap://local/<id>: the page reads a capture's file from here (big recordings in parts, without loading it all at once)
  protocol.handle("cap", (req) => {
    try {
      const u = new URL(req.url), it = byId(u.pathname.replace(/^\/+/, ""));
      if (u.hostname !== "local" || !it || !fs.existsSync(it.path)) return new Response("", { status: 404 });
      const type = { png: "image/png", jpg: "image/jpeg", gif: "image/gif", webp: "image/webp", mp4: "video/mp4", webm: "video/webm" }[path.extname(it.path).slice(1).toLowerCase()] || "application/octet-stream";
      // a part of the file when the player asks for one (moving through a video), the whole file otherwise
      const size = fs.statSync(it.path).size, rg = /bytes=(\d*)-(\d*)/.exec(req.headers.get("range") || "");
      const head = { "Content-Type": type, "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store", "Accept-Ranges": "bytes" };
      if (rg && size) {
        let a = rg[1] === "" ? Math.max(0, size - Number(rg[2] || 0)) : Number(rg[1]), b = rg[1] !== "" && rg[2] !== "" ? Math.min(Number(rg[2]), size - 1) : size - 1;
        if (a >= size || a > b) return new Response("", { status: 416, headers: { "Content-Range": "bytes */" + size } });
        const st = require("stream").Readable.toWeb(fs.createReadStream(it.path, { start: a, end: b }));
        return new Response(st, { status: 206, headers: Object.assign(head, { "Content-Range": "bytes " + a + "-" + b + "/" + size, "Content-Length": String(b - a + 1) }) });
      }
      return net.fetch(require("url").pathToFileURL(it.path).toString()).then((r) => new Response(r.body, { status: 200, headers: Object.assign(head, { "Content-Length": String(size) }) }));
    } catch { return new Response("", { status: 404 }); }
  });
  // the recorder window may capture the screen and the PC's sound; nothing else may
  // (Electron 45 and later name a screen recording "display-capture"; before, it was "media")
  // The recorder's second way to get the screen (the browser's screen-share call): answered here with the screen that
  // was picked, so no chooser shows. Only the recorder's own hidden window is answered; anything else gets nothing.
  try {
    session.defaultSession.setDisplayMediaRequestHandler(async (request, callback) => {
      try {
        if (!rec || !rec.win || rec.win.isDestroyed() || request.frame !== rec.win.webContents.mainFrame) return callback({});
        const sources = await desktopCapturer.getSources({ types: ["screen"], thumbnailSize: { width: 0, height: 0 } });
        const all = screen.getAllDisplays();
        const src = sources.find((x) => String(x.display_id) === String(rec.display.id)) || (sources.length === 1 ? sources[0] : sources[all.findIndex((x) => x.id === rec.display.id)]);
        if (!src) return callback({});
        callback(rec.init && rec.init.audio ? { video: src, audio: "loopback" } : { video: src });
      } catch (err) { try { callback({}); } catch {} }
    });
  } catch (err) { }
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(!!(rec && rec.win && wc === rec.win.webContents && (permission === "media" || permission === "display-capture"))));
  createWindow(startHidden);
  for (const ev of ["display-added", "display-removed"]) screen.on(ev, () => { if (tray) trayMenu(); });      // the tray's screen list follows the screens
  try {
    tray = new Tray(nativeImage.createFromPath(path.join(__dirname, "icon.png")).resize({ width: 16, height: 16 }));
    tray.setToolTip(APP);
    tray.on("click", showWindow);
  } catch (e) { }
  hotkeys(); if (tray) trayMenu();
  helperStart();

  setTimeout(async () => {
    // Take over Print screen is on, but Windows switched its own setting back on (a Windows update can): off again
    if (process.platform === "win32" && S.prtTake && (await readSnipRaw()) !== 0) { await writeSnip(0); await wait(300); hotkeys(); }
    checkSnip(true);
  }, 2500);
});
app.on("window-all-closed", () => {});
app.on("before-quit", () => { quitting = true; try { AH.stop(); } catch {} try { dropTemp(); } catch {} });
app.on("will-quit", () => globalShortcut.unregisterAll());
