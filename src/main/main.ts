import { BrowserWindow, app, ipcMain } from "electron";
import path from "node:path";


app.whenReady()
.then(() => { 
    console.log("App is ready");
    const window = new BrowserWindow({
        width: 320,
        height: 480,
        transparent: true,
        frame: false,
        alwaysOnTop: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
            preload: path.join(import.meta.dirname, "..", "preload", "preload.cjs")
        },
    });
    window.loadFile(path.join(import.meta.dirname, "..", "renderer", "index.html"));
    window.webContents.openDevTools({ mode: "detach" });


    ipcMain.on("move-window", (_event, x: number, y: number) => {
        window.setPosition(Math.round(x), Math.round(y));
    });
});
