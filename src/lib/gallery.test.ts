import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryPhotos } from "@/lib/gallery";

describe("manifest galerii", () => {
  it("każdy wpis ma istniejący plik, alt i wymiary", () => {
    for (const p of galleryPhotos) {
      expect(existsSync(join(process.cwd(), "public/galeria", p.file)), p.file).toBe(true);
      expect(p.alt.length).toBeGreaterThan(10);
      expect(p.width).toBeGreaterThan(0);
      expect(p.height).toBeGreaterThan(0);
    }
    expect(new Set(galleryPhotos.map((p) => p.file)).size).toBe(galleryPhotos.length);
  });
});
