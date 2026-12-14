// UI logic of the character window (runs in the browser part of Electron, no Node.js here).
// Still empty: the chat field and speech bubble come in feature/chat-input.
export {};
const character = document.getElementById("character");

if (character) {
    character.addEventListener("mousedown", () => {
        console.log("mouse down on character");
    });
};