import { realpath, stat } from "node:fs/promises";
import type { ResizePayload } from "./types.js";

export const validateResizePayload = ({ width, height }: ResizePayload): void => {
  if (
    !Number.isSafeInteger(width) || width <= 0 ||
    !Number.isSafeInteger(height) || height <= 0
  ) {
    throw new Error("Resize dimensions must be positive whole numbers.");
  }
};

export const assertDistinctOutputFile = async (
  sourcePath: string,
  outputPath: string,
): Promise<void> => {
  const sourceStat = await stat(sourcePath);
  const outputStat = await stat(outputPath).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return null;
    throw error;
  });

  if (!outputStat) return;

  const [sourceRealPath, outputRealPath] = await Promise.all([
    realpath(sourcePath),
    realpath(outputPath),
  ]);
  const samePath = process.platform === "win32"
    ? sourceRealPath.toLowerCase() === outputRealPath.toLowerCase()
    : sourceRealPath === outputRealPath;
  const sameFile = sourceStat.dev === outputStat.dev && sourceStat.ino === outputStat.ino;

  if (samePath || sameFile) {
    throw new Error("Choose a different output file; the original image will not be overwritten.");
  }
};
