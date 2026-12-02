const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("native", {
  version: () => ipcRenderer.invoke("app-version"),
  checkUpdate: () => ipcRenderer.invoke("update-check"),
  installUpdate: () => ipcRenderer.invoke("update-install"),
  onUpdateProgress: (cb) => ipcRenderer.on("update-progress", (_e, pct) => cb(pct)),
  // everything aGoldenCapture-specific: cap("capture", {mode: "region"}), cap("history", {offset: 0})…
  cap: (name, args) => ipcRenderer.invoke("cap", name, args),
  onCap: (cb) => ipcRenderer.on("cap-event", (_e, name, data) => cb(name, data)),
  // GIFs and the video / GIF editor on this computer (desktop/media-engine.js)
  media: (body) => ipcRenderer.invoke("media-job", body),
  onMediaProgress: (cb) => { const f = (_e, pct, msg) => cb(pct, msg); ipcRenderer.on("media-progress", f); return () => ipcRenderer.removeListener("media-progress", f); },
  tools: () => ipcRenderer.invoke("media-tools"),
  toolChoose: (k) => ipcRenderer.invoke("toolfind-choose", k), toolForget: (k) => ipcRenderer.invoke("toolfind-forget", k),
  toolInfo: (k) => ipcRenderer.invoke("media-tool-info", k), toolGet: (k) => ipcRenderer.invoke("media-tool-get", k), toolSite: (k) => ipcRenderer.invoke("media-tool-site", k),
  onToolProgress: (cb) => { const f = (_e, k, pct, msg) => cb(k, pct, msg); ipcRenderer.on("media-tool-progress", f); return () => ipcRenderer.removeListener("media-tool-progress", f); },
});
contextBridge.exposeInMainWorld("trayOpt", (v) => ipcRenderer.invoke("tray-opt", v));
contextBridge.exposeInMainWorld("agVault", { get: (k) => ipcRenderer.sendSync("ag-vault", "get", String(k)), set: (k, v) => ipcRenderer.sendSync("ag-vault", "set", String(k), v == null ? "" : String(v)), safe: () => ipcRenderer.sendSync("ag-vault", "safe") });      // secrets, kept encrypted (home.js)
