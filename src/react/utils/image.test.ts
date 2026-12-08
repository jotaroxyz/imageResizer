import { describe, expect, test } from "bun:test";
import {
  formatSize,
  getAspectRatio,
  getContainedSize,
  getOrientation,
} from "./image";

describe("image helpers", () => {
  test("reduces dimensions to their aspect ratio", () => {
    expect(getAspectRatio(1920, 1080)).toBe("16:9");
    expect(getAspectRatio(100, 100)).toBe("1:1");
  });

  test("reports image orientation", () => {
    expect(getOrientation(2, 1)).toBe("Landscape");
    expect(getOrientation(1, 2)).toBe("Portrait");
    expect(getOrientation(1, 1)).toBe("Square");
  });

  test("formats byte sizes", () => {
    expect(formatSize(512)).toBe("512 B");
    expect(formatSize(2048)).toBe("2.0 KB");
    expect(formatSize(2 * 1024 * 1024)).toBe("2.00 MB");
  });

  test("contains an image within the maximum size", () => {
    expect(getContainedSize(400, 200, 200)).toEqual({ width: 200, height: 100 });
    expect(getContainedSize(100, 80, 200)).toEqual({ width: 100, height: 80 });
  });
});
