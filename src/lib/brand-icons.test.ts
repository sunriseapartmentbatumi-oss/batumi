import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import manifest from "../app/manifest";

const read = (file: string) => readFileSync(join(process.cwd(), file));

function pngSize(buffer: Buffer): [number, number] {
  expect(buffer.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  expect(buffer.subarray(12, 16).toString("ascii")).toBe("IHDR");
  return [buffer.readUInt32BE(16), buffer.readUInt32BE(20)];
}

describe("ikony marki Sunrise", () => {
  it("udostępnia kwadratową ikonę i apple-touch-icon zgodnie z konwencją Next", () => {
    expect(pngSize(read("src/app/icon.png"))).toEqual([96, 96]);
    expect(pngSize(read("src/app/apple-icon.png"))).toEqual([180, 180]);
    expect(existsSync(join(process.cwd(), "src/app/icon.svg"))).toBe(false);
  });

  it("zawiera cztery poprawne rozdzielczości w stabilnym favicon.ico", () => {
    const file = read("src/app/favicon.ico");
    expect(file.readUInt16LE(0)).toBe(0);
    expect(file.readUInt16LE(2)).toBe(1);
    expect(file.readUInt16LE(4)).toBe(4);
    for (const [index, size] of [16, 32, 48, 96].entries()) {
      const entry = 6 + index * 16;
      expect([file[entry], file[entry + 1]]).toEqual([size, size]);
      const length = file.readUInt32LE(entry + 8);
      const offset = file.readUInt32LE(entry + 12);
      expect(offset + length).toBeLessThanOrEqual(file.length);
      expect(pngSize(file.subarray(offset, offset + length))).toEqual([size, size]);
    }
  });

  it("manifest odsyła do ikon 192 i 512 px", () => {
    expect(manifest().icons).toEqual([
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ]);
    for (const size of [192, 512]) {
      expect(pngSize(read(`public/icon-${size}.png`))).toEqual([size, size]);
    }
  });
});
