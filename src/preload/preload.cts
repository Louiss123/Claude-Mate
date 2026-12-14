import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("mate", {
    moveWindow: (x: number, y: number) => {ipcRenderer.send("move-window", x, y)}
});