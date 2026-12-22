// The scrolling capture's side panel (scrollpanel.html): its buttons, and what the app tells it while it scrolls
const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("scr", {
  cmd: (cmd, data) => ipcRenderer.send("scr-cmd", String(cmd), data == null ? null : String(data)),
  on: (cb) => ipcRenderer.on("scr-say", (_e, what, data) => cb(what, data)),
});
