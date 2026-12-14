import { contextBridge, ipcRenderer } from "electron";

// bridge between renderer (website) and main
contextBridge.exposeInMainWorld("mate", {
    moveWindow: (x: number, y: number) => {
        ipcRenderer.send("move-window", x, y);
    }
});