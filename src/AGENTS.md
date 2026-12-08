## Purpose

- own application source and define the boundary between the Electron runtime and React renderer.

## Ownership

- `src/electron/` owns Electron main-process and preload code; `src/electron/config.ts` supplies shared development-server settings used by Vite and Electron.
- `src/react/` owns the renderer, UI state, and declarations for exposed preload APIs.

## Local Contracts

- Electron main-process capabilities cross into the renderer through the preload bridge; React does not access Node.js APIs directly.
- Keep the bridge exposed by `src/electron/preload.cts` consistent with the renderer declarations in `src/react/types/global.d.ts`.

## Work Guidance


## Verification

- `bun run build` builds the React renderer and compiles the Electron application.

## Child DOX Index

- `src/electron/AGENTS.md` — Electron main process and preload bridge.
- `src/react/AGENTS.md` — React renderer, state, UI, and preload declarations.
