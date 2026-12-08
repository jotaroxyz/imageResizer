import { contextBridge, ipcRenderer, webUtils } from "electron";
import type { IpcRendererEvent } from "electron";
import type {
  AppWindowApi,
  IpcEventChannel,
  IpcEventPayloads,
  IpcInvokeArgs,
  IpcInvokeChannel,
  IpcRenderer,
  UtilsApi,
} from "./types.js";

const windowIpcReady = new Map<string, boolean>();

const invoke = async <Channel extends IpcInvokeChannel>(
  channel: Channel,
  ...args: IpcInvokeArgs[Channel]
): Promise<void> => {
  await ipcRenderer.invoke(channel, ...args);
};

const on = <Channel extends IpcEventChannel>(
  channel: Channel,
  listener: (data: IpcEventPayloads[Channel]) => void
): (() => void) => {
  const handler = (_event: IpcRendererEvent, data: IpcEventPayloads[Channel]) => listener(data);
  ipcRenderer.on(channel, handler);

  return () => ipcRenderer.removeListener(channel, handler);
};

const ipcRendererBridge: IpcRenderer = { invoke, on };

const appWindow: AppWindowApi = {
  ready: (id) => {
    if (windowIpcReady.get(id)) return;

    ipcRenderer.send(`window:ready?${id}`);
    windowIpcReady.set(id, true);
  },
  minimize: (id) => {
    if (!id) return;

    ipcRenderer.send(`window:minimize?${id}`);
  },
  close: (id) => {
    if (!id) return;

    ipcRenderer.send(`window:close?${id}`);
    windowIpcReady.delete(id);
  },
};

const utils: UtilsApi = {
  getFilePath: (file) => webUtils.getPathForFile(file),
};

contextBridge.exposeInMainWorld("ipcRenderer", ipcRendererBridge);
contextBridge.exposeInMainWorld("appWindow", appWindow);
contextBridge.exposeInMainWorld("utils", utils);
