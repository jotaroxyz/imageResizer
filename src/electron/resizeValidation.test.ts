import { describe, expect, test } from "bun:test";
import { link, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { assertDistinctOutputFile, validateResizePayload } from "./resizeValidation";

describe("validateResizePayload", () => {
  test("accepts positive integer dimensions", () => {
    expect(() => validateResizePayload({ width: 640, height: 480 })).not.toThrow();
  });

  test.each([
    { width: 0, height: 480 },
    { width: -1, height: 480 },
    { width: 640.5, height: 480 },
    { width: Number.NaN, height: 480 },
    { width: 640, height: Number.POSITIVE_INFINITY },
  ])("rejects invalid dimensions: $width × $height", (payload) => {
    expect(() => validateResizePayload(payload)).toThrow(
      "Resize dimensions must be positive whole numbers.",
    );
  });
});

describe("assertDistinctOutputFile", () => {
  test("allows a different output file", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "image-resizer-"));
    const source = path.join(directory, "source.png");
    const output = path.join(directory, "output.png");

    try {
      await writeFile(source, "source");
      await writeFile(output, "output");
      await expect(assertDistinctOutputFile(source, output)).resolves.toBeUndefined();

      const missingOutput = path.join(directory, "new-output.png");
      await expect(assertDistinctOutputFile(source, missingOutput)).resolves.toBeUndefined();
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  test("rejects the same file by path or hard link", async () => {
    const directory = await mkdtemp(path.join(tmpdir(), "image-resizer-"));
    const source = path.join(directory, "source.png");
    const hardLink = path.join(directory, "source-link.png");

    try {
      await writeFile(source, "source");
      await link(source, hardLink);
      await expect(assertDistinctOutputFile(source, source)).rejects.toThrow(
        "Choose a different output file",
      );
      await expect(assertDistinctOutputFile(source, hardLink)).rejects.toThrow(
        "Choose a different output file",
      );
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });
});
