## Purpose

- own the Electron main process and the preload bridge used by the React renderer.

## Ownership

- `main.ts` owns application IPC handlers and image saving; `windows.ts` owns window creation and lifecycle; `config.ts` owns shared development-server settings.
- `preload.cts` exposes the renderer-facing APIs; `types.ts` and `util.ts` hold shared main-process types and path helpers.

## Local Contracts

- Register per-window readiness handlers before loading the renderer so the startup handshake cannot be missed; remove the exact IPC handlers when the window closes.
- Resize requests accept only positive safe integer dimensions and must not overwrite the source image.
- The main process handles `app:reload`, `app:send-image`, and `app:resize-image`, plus per-window readiness, minimize, and close events.
- The preload exposes typed `ipcRenderer`, `appWindow`, and `utils` APIs through `contextBridge`. Windows enable context isolation and disable Node integration.
- Image transfer carries metadata, bytes, and a source path. Resizing opens a save dialog and uses Sharp to resize from the source path into the chosen output file; on success, the app reveals the file and reloads.

## Work Guidance


## Verification

- `bun run electron:build` type-checks and emits the Electron application.
- `bun test` covers resize validation and source-file protection.

## Child DOX Index

- none.
