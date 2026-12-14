import { BrowserWindow, app, ipcMain, screen } from "electron";
import path from "node:path";

app.whenReady().then(() => {
    console.log("App is ready");

    // creates the window with the rules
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
            preload: path.join(import.meta.dirname, "..", "preload", "preload.cjs"),
        },
    });
    window.loadFile(path.join(import.meta.dirname, "..", "renderer", "index.html"));

    // devtools
    // window.webContents.openDevTools({ mode: "detach" });

    // where the user grabbed the character (inside the window)
    let grabX = 0;
    let grabY = 0;

    // drag starts: remember the grab point
    ipcMain.on("start-drag", (_event, x: number, y: number) => {
        grabX = x;
        grabY = y;
    });

    // while dragging: move the window to the real cursor position
    ipcMain.on("drag", () => {
        const cursor = screen.getCursorScreenPoint();
        window.setBounds({
            x: Math.round(cursor.x - grabX),
            y: Math.round(cursor.y - grabY),
            width: 320,
            height: 480,
        });
    });
});