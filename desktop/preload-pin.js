const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pin", { init: () => ipcRenderer.invoke("pin-init"), cmd: (c) => ipcRenderer.send("pin-cmd", c) });
