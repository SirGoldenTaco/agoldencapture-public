/* aGoldenCapture on this computer: recordings made into GIFs, and the video / GIF editor, with the free tools found here
 * (media-core.js). Nothing is uploaded anywhere.
 *   ffmpeg (needed), gifski (the best GIFs; without it ffmpeg makes them).
 *   Settings → Tools shows which are found and offers "Get it": only when pressed, after saying what is downloaded from
 *   where and how big it is, the official file is downloaded from the project's own GitHub releases (into
 *   Downloads/<the app's name> tools), checked against the SHA-256 GitHub gives for it, then unpacked into the app's own
 *   folder. Nothing is installed in the system.
 *   require("./media-engine").setup({ pathOf(id) -> the capture's file, add(file, name, removeId) -> the new capture }) */
"use strict";
const { app, ipcMain, shell } = require("electron");
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFile } = require("child_process");
/* Unpacks a downloaded archive. Windows' own tar is called by its full path: a different tar.exe earlier on the PATH
   (Git and other tools install one) can't read .zip files. If that fails and it is a .zip, Windows PowerShell's
   Expand-Archive is tried. A failure says what each one answered and where the downloaded file is kept, so it can be
   unpacked by hand and picked with Choose a file. */
function agUnpack(file, dest) {
  const W = process.platform === "win32", sys = path.join(process.env.SystemRoot || process.env.WINDIR || "C:\\Windows", "System32");
  const run = (cmd, args, env) => new Promise((res) => { try { execFile(cmd, args, { windowsHide: true, timeout: 600000, env: Object.assign({}, process.env, env || {}) }, (err, so, se) => res(err ? String(String(se || "").trim().split(/\r?\n/).filter(Boolean).pop() || (err.code === "ENOENT" ? "not found on this PC" : err.code || err.message) || "failed").slice(0, 220) : "")); } catch (e) { res(String(e.message || e).slice(0, 220)); } });
  return (async () => {
    const why = [], t = await run(W ? path.join(sys, "tar.exe") : "tar", ["-xf", file, "-C", dest]);
    if (!t) return;
    why.push("tar: " + t);
    if (W && /\.zip$/i.test(file)) {
      try { fs.rmSync(dest, { recursive: true, force: true }); fs.mkdirSync(dest, { recursive: true }); } catch {}
      const p = await run(path.join(sys, "WindowsPowerShell", "v1.0", "powershell.exe"), ["-NoProfile", "-NonInteractive", "-Command", "$ErrorActionPreference='Stop'; Expand-Archive -LiteralPath $env:AG_UNPACK_FILE -DestinationPath $env:AG_UNPACK_DEST -Force"], { AG_UNPACK_FILE: file, AG_UNPACK_DEST: dest });
      if (!p) return;
      why.push("PowerShell: " + p);
    }
    // in the language the app is set to (lang/<code>.json; i18n-main.js), queue Q058
    let msg = "Couldn't unpack it. {1}. The downloaded file is kept here: {2} (unpack it yourself, then use Choose a file…).";
    try { msg = require("./i18n-main").t(msg, why.join(" · "), file); } catch { msg = msg.replace("{1}", why.join(" · ")).replace("{2}", file); }
    throw new Error(msg);
  })();
}
const U = require("./run-util");

const WIN = process.platform === "win32", X = WIN ? ".exe" : "";
const toolsDir = () => tf.dir();        // the tools folder every aGolden app shares (toolfind.js)
const E = (k) => process.env[k] || "", PF = E("ProgramFiles") || "C:\\Program Files";
const tf = require("./toolfind")(app);        // where each tool is: the shared aGolden tools folder, your choice, the usual places, PATH
const SPECS = {
  ffmpeg: { name: "ffmpeg", exe: ["ffmpeg"], own: "ffmpeg", places: WIN ? ["C:\\ffmpeg\\bin", PF + "\\ffmpeg\\bin", PF + "\\ffmpeg*\\bin", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*FFmpeg*\\*\\bin"] : [] },
  gifski: { name: "gifski", exe: ["gifski"], own: "gifski", places: WIN ? [PF + "\\gifski", E("LOCALAPPDATA") + "\\Microsoft\\WinGet\\Packages\\*gifski*"] : [] },
};
tf.setup(SPECS);
const T = { ffmpeg: () => tf.find("ffmpeg", SPECS.ffmpeg), gifski: () => tf.find("gifski", SPECS.gifski) };
const media = require("./media-core")({ T, U, where: "on this computer yet: Settings → Tools (Get it, or Choose a file… if it's already here)" });

/* ---- the tools, what each is for, and where its official download is */
const TOOLS = [
  { key: "ffmpeg", name: "ffmpeg", for: "needed for Record GIF and for editing videos and GIFs", site: "https://ffmpeg.org", apt: "ffmpeg", get: WIN },
  { key: "gifski", name: "gifski", for: "the best-looking GIFs (optional)", site: "https://gif.ski", get: true },
];
const UA = { "User-Agent": "aGoldenCapture", Accept: "application/vnd.github+json" };
async function ghAsset(repo, re, tag) {
  const r = await fetch("https://api.github.com/repos/" + repo + "/releases/" + (tag ? "tags/" + tag : "latest"), { headers: UA, signal: AbortSignal.timeout(20000) });
  if ((r.status === 403 || r.status === 429) && r.headers.get("x-ratelimit-remaining") === "0") { const t = new Date((Number(r.headers.get("x-ratelimit-reset")) || Date.now() / 1000 + 3600) * 1000); throw new Error("GitHub's hourly limit for this network is reached for now (60 asks an hour, shared by every app and browser here). Try again at " + t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + "."); }
  if (!r.ok) throw new Error("GitHub answered " + r.status + " for " + repo + ".");
  const ver = (n) => ((/(\d+(?:\.\d+)+)/.exec(n) || [, "0"])[1]).split(".").map((x) => x.padStart(5, "0")).join(".");
  const j = await r.json(), a = (j.assets || []).filter((x) => re.test(x.name)).sort((x, y) => (ver(x.name) < ver(y.name) ? 1 : -1))[0];
  if (!a) throw new Error("The newest " + repo + " release has no file for this computer.");
  const sha = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
  if (!sha) throw new Error("GitHub gives no SHA-256 for that file, so it can't be checked: it isn't downloaded.");
  return { url: a.browser_download_url, file: a.name, size: a.size, version: tag ? ((/(\d+(?:\.\d+)+)/.exec(a.name) || [, j.tag_name])[1]) : j.tag_name, host: "github.com/" + repo, sha256: sha[1].toLowerCase() };
}
const SOURCES = {
  // BtbN's ffmpeg builds, the newest stable release line, GPL (Windows)
  ffmpeg: () => ghAsset("BtbN/FFmpeg-Builds", /^ffmpeg-n\d+\.\d+-latest-win64-gpl-\d+\.\d+\.zip$/, "latest").then((s) => Object.assign(s, { want: { "ffmpeg.exe": "ffmpeg.exe", "ffprobe.exe": "ffprobe.exe" }, into: "ffmpeg" })),
  // gifski's release is one .tar.xz with a build for each system (win/gifski.exe, linux/gifski)
  gifski: () => ghAsset("ImageOptim/gifski", /^gifski-[\d.]+\.(tar\.xz|zip)$/).then((s) => Object.assign(s, { want: WIN ? { "win/gifski.exe": "gifski.exe" } : { "linux/gifski": "gifski" }, into: "gifski" })),
};
const toolList = () => TOOLS.map((t) => { const p = T[t.key](); return { key: t.key, name: t.name, for: t.for, site: t.site, path: p, how: tf.how(t.key), chosen: tf.chosen(t.key), looked: p ? [] : tf.looked(t.key), get: t.get ? t.key : "", apt: !t.get && !WIN && t.apt ? "sudo apt install " + t.apt : "" }; });
const toolDownloads = () => path.join(tf.dir(), ".downloads");      // inside the shared tools folder (never a folder in Downloads); emptied after each one
setImmediate(() => { try { fs.rmdirSync(path.join(app.getPath("downloads"), app.getName() + " tools")); } catch {} });      // the old download folder in Downloads, if it was left empty
const getting = new Set();
async function getTool(e, key) {
  const t = TOOLS.find((x) => x.key === key && x.get); if (!t) return { ok: false, error: "Not available here." };
  if (getting.has(key)) return { ok: false, error: "Already downloading." };
  getting.add(key); let part = "";
  const say = (pct, msg) => { try { e.sender.send("media-tool-progress", key, pct, msg); } catch {} };
  try {
    const info = await SOURCES[key]();
    const dir = toolDownloads(); fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, info.file); part = file + ".part";
    const r = await fetch(info.url, { headers: { "User-Agent": "aGoldenCapture" }, redirect: "follow" });
    if (!r.ok) throw new Error("The download answered " + r.status + ".");
    const total = +r.headers.get("content-length") || info.size || 0, out = fs.createWriteStream(part), hash = crypto.createHash("sha256"), rd = r.body.getReader();
    let got = 0, last = -1;
    for (;;) { const { done, value } = await rd.read(); if (done) break; const b = Buffer.from(value); if (!out.write(b)) await new Promise((ok) => out.once("drain", ok)); hash.update(b); got += b.length; const p = total ? Math.floor((got * 100) / total) : 0; if (p !== last) { last = p; say(p, "Downloading…"); } }
    await new Promise((ok, no) => out.end((err) => (err ? no(err) : ok())));
    if (hash.digest("hex") !== info.sha256) throw new Error("The download doesn't match the SHA-256 GitHub gives for it. It was deleted.");
    fs.renameSync(part, file); part = "";
    say(100, "Unpacking…");
    const into = path.join(toolsDir(), info.into), tmp = into + ".new";
    fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
    await agUnpack(file, tmp);
    const all = []; (function walk(d) { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else all.push(p); } })(tmp);
    const found = {};
    for (const w of Object.keys(info.want)) { const parts = w.toLowerCase().split("/"); found[w] = all.find((p) => path.relative(tmp, p).toLowerCase().split(path.sep).slice(-parts.length).join("/") === parts.join("/")); }
    const missing = Object.keys(info.want).filter((w) => !found[w]); if (missing.length) throw new Error(missing.join(" and ") + " wasn't in the download.");
    fs.rmSync(into, { recursive: true, force: true }); fs.mkdirSync(into, { recursive: true });
    for (const [w, as] of Object.entries(info.want)) { fs.renameSync(found[w], path.join(into, as)); if (!WIN) fs.chmodSync(path.join(into, as), 0o755); }
    const lic = all.filter((p) => fs.existsSync(p) && /^license(\.txt|\.md)?$/i.test(path.basename(p))).sort((a, b) => a.length - b.length)[0];
    if (lic) fs.renameSync(lic, path.join(into, "LICENSE.txt"));          // the tool's own licence stays next to it
    fs.rmSync(tmp, { recursive: true, force: true }); fs.rmSync(file, { force: true });
    return { ok: true, done: true };
  } catch (err) { if (part) { try { fs.rmSync(part, { force: true }); } catch {} } return { ok: false, error: String(err.message || err) }; }
  finally { getting.delete(key); }
}

/* ---- one job at a time: the capture's file is read where it is, the result becomes a new capture */
let busy = null;
async function runJob(e, body, hooks) {
  if (busy) return { ok: false, error: "Another one is being made. Wait until it's done." };
  const src = hooks.pathOf(String((body && body.id) || ""));
  if (!src || !fs.existsSync(src)) return { ok: false, error: "That recording isn't there any more." };
  const me = { procs: new Set() }; busy = me;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "aGoldenCapture-"));
  let pct = 0, msg = "Working…";
  const say = () => { try { e.sender.send("media-progress", Math.round(pct), msg); } catch {} };
  try {
    const j = media.prepareJob(Object.assign({}, body, { upload: "here" }), { upload: () => ({ file: src, name: path.basename(src) }) });
    const r = await media.runJob(j, { dir, msg: (m) => { msg = m; say(); }, pct: (p) => { pct = Math.max(0, Math.min(100, p)); say(); }, run: (f, a, o) => U.run(f, a, Object.assign({}, o, { job: me })) });
    const item = hooks.add(r.file, r.name, body.removeId ? String(body.removeId) : "");
    return { ok: true, item };
  } catch (err) { return { ok: false, error: String(err.message || err) }; }
  finally { busy = null; fs.rm(dir, { recursive: true, force: true }, () => {}); }
}

/** Whether a tool is on this computer right now (looked up each time: one got or chosen a moment ago counts). */
exports.has = (key) => { try { return !!(T[key] && T[key]()); } catch { return false; } };
exports.setup = function (hooks) {
  app.on("will-quit", () => { if (busy) for (const p of busy.procs) U.killTree(p); });
  ipcMain.handle("media-job", (e, body) => runJob(e, body || {}, hooks));
  ipcMain.handle("media-tools", () => toolList());
  ipcMain.handle("media-tool-info", async (_e, key) => { try { return Object.assign({ ok: true, folder: "the aGolden tools folder (" + tf.dir() + ")" }, await SOURCES[String(key)]()); } catch (err) { return { ok: false, error: String(err.message || err) }; } });
  ipcMain.handle("media-tool-get", (e, key) => getTool(e, String(key)));
  ipcMain.handle("media-tool-site", (_e, key) => { const t = TOOLS.find((x) => x.key === key); if (t) shell.openExternal(t.site); });
};
