import { contextBridge, ipcRenderer } from "electron";

// bridge between renderer (website) and main
contextBridge.exposeInMainWorld("mate", {
    startDrag: (grabX: number, grabY: number) => {
        ipcRenderer.send("start-drag", grabX, grabY);
    },
    drag: () => {
        ipcRenderer.send("drag");
    },
});
