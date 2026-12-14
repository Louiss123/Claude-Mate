export {};

// extends window because mate was added at runtime
declare global {
    interface Window {
        mate: {
            startDrag: (grabX: number, grabY: number) => void;
            drag: () => void;
        };
    }
}

const character = document.getElementById("character");
let dragging = false;

// registering drag and sending coordinates
if (character) {
    character.addEventListener("mousedown", (event) => {
        dragging = true;
        window.mate.startDrag(event.clientX, event.clientY);
    });

    window.addEventListener("mousemove", () => {
        if (dragging) {
            window.mate.drag();
        }
    });

    window.addEventListener("mouseup", () => {
        dragging = false;
    });
}
