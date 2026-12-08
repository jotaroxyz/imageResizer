## Purpose

- own the React renderer and its user interface for selecting and resizing images.

## Ownership

- `App.tsx` defines the hash-router routes; layers, hooks, state, theme, styles, image utilities, and `main.tsx` implement the renderer.
- `types/global.d.ts` declares the preload APIs available on `window`.

## Local Contracts

- The hash routes are `/home` and `/image`; the optional `id` query parameter is used to announce window readiness.
- The typed preload bridge exposes only application invokes, renderer events, window controls, and file-path lookup; event subscriptions return listener-local unsubscribe functions.
- Home transfers the selected file's metadata, bytes, and local path through `app:send-image`. The image layer receives `react:send-image` and submits requested dimensions through `app:resize-image`; invalid resize requests are disabled in the renderer, and resize failures are shown beside the controls.
- Jotai holds the selected `File` and window ID; renderer declarations for `window.ipcRenderer`, `window.appWindow`, and `window.utils` correspond to the preload bridge.

## Work Guidance


## Verification

- `bun run react:typecheck` type-checks the renderer.
- `bun run react:build` builds the renderer with Vite.
- `bun test` tests pure renderer utilities.

## Child DOX Index

- none.
