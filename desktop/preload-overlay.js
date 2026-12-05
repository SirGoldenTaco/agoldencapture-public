const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("overlay", { init: () => ipcRenderer.invoke("overlay-init"), done: (r) => ipcRenderer.send("overlay-done", r), seen: () => ipcRenderer.send("overlay-seen"),
  onActive: (f) => ipcRenderer.on("overlay-active", (e, v) => f(v)), onPoint: (f) => ipcRenderer.on("overlay-point", (e, x, y) => f(x, y)) });
