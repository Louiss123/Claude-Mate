export {};
// extends window because mate was added at runtime
declare global {
    interface Window {
        mate: {
            moveWindow: (x: number, y: number) => void;
        }
    }
}


const character = document.getElementById("character");
let dragging = false;
let grabX = 0;
let grabY = 0;

// registering drag and sending coordinates
if (character) {
    character.addEventListener("mousedown", (event) => {
        dragging = true;
        grabX = event.clientX;
        grabY = event.clientY;
    });

    window.addEventListener("mousemove", (event) => {
        if (dragging) {
            window.mate.moveWindow(event.screenX - grabX, event.screenY - grabY);
        }
    });

    window.addEventListener("mouseup", () => {
        dragging = false;
    });
}

