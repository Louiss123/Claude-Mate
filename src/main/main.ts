import { app } from "electron";
import { BrowserWindow } from "electron";
import path from "node:path";


app.whenReady()
.then(() => { 
    console.log("App is ready");
    const window = new BrowserWindow({
        width: 320,
        height: 480,
    });
    window.loadFile(path.join(import.meta.dirname, "..", "renderer", "index.html"));
});