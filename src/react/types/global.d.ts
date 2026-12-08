import type { AppWindowApi, IpcRenderer, UtilsApi } from "../../electron/types";

declare global {
  interface Window {
    ipcRenderer: IpcRenderer;
    appWindow: AppWindowApi;
    utils: UtilsApi;
  }
}

export {};