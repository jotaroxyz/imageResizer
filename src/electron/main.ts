import { app, dialog, ipcMain, shell } from "electron";
import path from "path";
import fs from "fs/promises";
import sharp from "sharp";
import { devServerUrl } from "./config.js";
import { createBrowserWindow, rendererPath, windows } from "./windows.js";
import { validateResizePayload, assertDistinctOutputFile } from "./resizeValidation.js";
import type { ImageInterface, ResizePayload } from "./types.js";

let image: ImageInterface | null = null;

// Window opener functions
const openMainWindow = async (): Promise<void> => {
  if (windows.main && !windows.main.isDestroyed()) {
    windows.main.show();
    windows.main.focus();
    return;
  }

  windows.main = await createBrowserWindow(
    {
      width: 400,
      height: 450,
    },
    {
      url: `${devServerUrl}/#/home`,
      file: {
        path: rendererPath,
        hash: "home"
      }
    },
    (_window) => console.log("Main window opened!"),
    () => {
      windows.main = null;
      console.log("Main window closed!");
    }
  );
};

const openFileWindow = async (): Promise<void> => {
  if (windows.image && !windows.image.isDestroyed()) {
    windows.image.show();
    windows.image.focus();
    return;
  }

  windows.image = await createBrowserWindow(
    {
      width: 700,
      height: 500,
    },
    {
      url: `${devServerUrl}/#/image`,
      file: {
        path: rendererPath,
        hash: "image"
      }
    },
    async (window) => {
      console.log("Image window opened!");

      if (image) window.webContents.send("react:send-image", image);
    },
    () => {
      windows.image = null;
      console.log("Image window closed!");
    }
  );
};

const reload = async () => {
  // Close windows
  if (windows.image && !windows.image.isDestroyed()) windows.image.close();
  if (windows.main && !windows.main.isDestroyed()) windows.main.close();

  // Cleanup variables
  image = null;

  // Open main window
  await openMainWindow();
}

// App handlers
ipcMain.handle("app:reload", reload);

ipcMain.handle("app:send-image", async (_, payload: ImageInterface) => {
  console.log("[app:send-image] got call");

  //@todo server-side type check?

  image = payload;

  if (windows.main) windows.main.close();

  await openFileWindow();
});

ipcMain.handle("app:resize-image", async (_, { height, width }: ResizePayload) => {
  if (!image || !windows.image) return;

  const sourceImage = image;
  const sourcePath = sourceImage.path;
  validateResizePayload({ height, width });

  const ext = path.extname(sourcePath);
  const baseName = path.basename(sourcePath, ext);
  const defaultFileName = `${baseName}@${Math.round(width)}x${Math.round(height)}${ext}`;

  const { canceled, filePath } = await dialog.showSaveDialog(windows.image!, {
    title: "Save resized image",
    defaultPath: defaultFileName,
    filters: [
      { name: "PNG", extensions: ["png"] },
      { name: "JPEG", extensions: ["jpg", "jpeg"] },
      { name: "WebP", extensions: ["webp"] },
    ],
  });

  if (canceled || !filePath) return;

  try {
    if (image !== sourceImage) {
      throw new Error("The selected image changed while the save dialog was open. Try again.");
    }

    await assertDistinctOutputFile(sourcePath, filePath);
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    if (image !== sourceImage) {
      throw new Error("The selected image changed while the save dialog was open. Try again.");
    }

    await sharp(sourcePath)
      .resize(Math.round(width), Math.round(height), { fit: "fill" })
      .toFile(filePath);
    
    //@todo check if working on other machines
    shell.showItemInFolder(filePath);

    // Reload app
    await reload();

    return;
  } catch (error) {
    //@todo add a client-side notify?
    throw new Error(error instanceof Error ? error.message : String(error));
  }
});

app.whenReady().then(async () => {
  console.log("App ready!");

  await openMainWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// macOS: Re-create window when dock icon is clicked
app.on("activate", () => openMainWindow());