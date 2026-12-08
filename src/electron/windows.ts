import { BrowserWindow, ipcMain } from "electron";
import type { BrowserWindowConstructorOptions } from "electron";
import path from "path";
import { __dirname, baseDir, isDev } from "./util.js";

export const windows = {
  main: null as BrowserWindow | null,
  image: null as BrowserWindow | null,
};

const windowIpcReady = new Map<string, boolean>();

interface WindowFile {
  path: string;
  hash: string;
}

export interface WindowPaths {
  url: string;
  file: WindowFile;
}

export const createBrowserWindow = async (
  options: BrowserWindowConstructorOptions,
  paths: WindowPaths,
  onReady?: (window: BrowserWindow) => void,
  onClose?: (window: BrowserWindow) => void,
): Promise<BrowserWindow> => {
  const window = new BrowserWindow({
    ...options,
    resizable: false,
    frame: false,
    titleBarStyle: "hidden",
    backgroundColor: "#010710",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  window.setMenuBarVisibility(false);
  window.removeMenu();

  const id = crypto.randomUUID();
  windowIpcReady.set(id, false);

  const minimizeChannel = `window:minimize?${id}`;
  const closeChannel = `window:close?${id}`;
  const readyChannel = `window:ready?${id}`;
  const minimizeHandler = () => window.minimize();
  const closeHandler = () => window.close();
  const readyHandler = () => {
    windowIpcReady.set(id, true);
    window.show();
    onReady?.(window);
  };

  // Register before loading the renderer so its readiness message cannot be missed.
  ipcMain.on(minimizeChannel, minimizeHandler);
  ipcMain.on(closeChannel, closeHandler);
  ipcMain.once(readyChannel, readyHandler);

  window.on("close", () => {
    ipcMain.removeListener(minimizeChannel, minimizeHandler);
    ipcMain.removeListener(closeChannel, closeHandler);
    ipcMain.removeListener(readyChannel, readyHandler);
    windowIpcReady.delete(id);
    window.removeAllListeners();
    onClose?.(window);
  });

  if (isDev()) {
    const url = `${paths.url}?id=${id}`;
    await window.loadURL(url);

    window.webContents.openDevTools({ mode: "detach" });
  } else {
    const fileUrl = new URL(`file://${paths.file.path.replace(/\\/g, "/")}`);
    fileUrl.hash = `${paths.file.hash}?id=${id}`;

    await window.loadURL(fileUrl.toString());
  }

  return window;
};

export const rendererPath = path.join(baseDir, "dist/react/index.html");
