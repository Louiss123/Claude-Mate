# Claude-mate

A small 2D anime character that lives on your desktop and talks to you, powered by [Claude Code](https://claude.com/claude-code) through the Claude Agent SDK.

> **Unofficial fan project.** Not affiliated with, endorsed by, or sponsored by Anthropic.

![Placeholder character](src/renderer/characters/default/idle.png)

## Status

🚧 Early development. Currently working on stage 1: character window and chat.

## Planned features

- Transparent, always-on-top character you can drag around
- Chat with live answers in a speech bubble
- Works on your projects like Claude Code, but asks before risky actions
- Chats organized in folders, a small memory, screenshot questions
- Swappable characters: import your own images

## Tech stack

- [Electron](https://www.electronjs.org/)
- TypeScript (strict)
- Plain HTML and CSS, no framework
- [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview)

## Getting started

Requirements: Node.js and Claude Code, logged in with your Claude account (`claude auth status`).

```bash
npm install
npm start
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run typecheck` | Checks all TypeScript without building |
| `npm run build` | Compiles TypeScript to `dist/` and copies HTML, CSS and images |

## Project structure

```
src/
├── main/        Electron main process (Node.js)
├── preload/     Safe bridge between main process and UI
└── renderer/    UI: HTML, CSS, images
    └── characters/default/   placeholder character, one image per status
```
