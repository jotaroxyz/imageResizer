## Purpose

- own the React renderer and its user interface for selecting and resizing images.

## Ownership

- `App.tsx` defines the hash-router routes; layers, hooks, state, theme, styles, and `main.tsx` implement the renderer.
- `types/global.d.ts` declares the preload APIs available on `window`.

## Local Contracts

- The hash routes are `/home` and `/image`; the optional `id` query parameter is used to announce window readiness.
- Home transfers the selected file's metadata, bytes, and local path through `app:send-image`. The image layer receives `react:send-image` and submits requested dimensions through `app:resize-image`.
- Jotai holds the selected `File` and window ID; renderer declarations for `window.ipcRenderer`, `window.appWindow`, and `window.utils` correspond to the preload bridge.

## Work Guidance


## Verification

- `bun run react:build` builds the renderer with Vite.

## Child DOX Index

- none.
