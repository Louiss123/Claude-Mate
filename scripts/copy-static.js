// Copies the non-TypeScript files of the renderer (HTML, CSS, images, character.json)
// to dist/renderer, so Electron finds them next to the compiled JavaScript.
import { cpSync } from "node:fs";

cpSync("src/renderer", "dist/renderer", {
  recursive: true,
  filter: (source) => !source.endsWith(".ts"),
});
