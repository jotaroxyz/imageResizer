## Purpose

- own the Electron main process and the preload bridge used by the React renderer.

## Ownership

- `main.ts` owns window lifecycle, application IPC handlers, and image saving.
- `preload.cts` exposes the renderer-facing APIs; `types.ts` and `util.ts` hold shared main-process types and path helpers.

## Local Contracts

- The main process handles `app:reload`, `app:send-image`, and `app:resize-image`, plus per-window readiness, minimize, and close events.
- The preload exposes `ipcRenderer`, `appWindow`, and `utils` through `contextBridge`. Windows enable context isolation and disable Node integration.
- Image transfer carries metadata, bytes, and a source path. Resizing opens a save dialog and uses Sharp to resize from the source path into the chosen output file; on success, the app reveals the file and reloads.

## Work Guidance


## Verification

- `bun run electron:build` type-checks and emits the Electron application.

## Child DOX Index

- none.
