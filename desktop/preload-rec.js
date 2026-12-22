const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("rec", {
  init: () => ipcRenderer.invoke("rec-init"),
  chunk: (buf) => ipcRenderer.send("rec-chunk", buf),
  state: (state, info) => ipcRenderer.send("rec-state", state, info),
  bar: (cmd) => ipcRenderer.send("rec-bar", cmd),
  zone: (cmd, d) => ipcRenderer.send("rec-zone", cmd, d),      // moving / resizing the zone (the frame's sides, the bar's ✥)
  note: (text) => ipcRenderer.send("rec-note", String(text).slice(0, 600)),
  onCmd: (cb) => ipcRenderer.on("rec-cmd", (_e, cmd, data) => cb(cmd, data)),
});
