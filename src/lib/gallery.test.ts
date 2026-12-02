import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryPhotos, getGalleryPhotos, getHeroPhotos, getRooms, heroPhotos, rooms } from "@/lib/gallery";

describe("manifest galerii", () => {
  it("każdy wpis ma istniejący plik, alt i wymiary", () => {
    for (const p of galleryPhotos) {
      expect(existsSync(join(process.cwd(), "public/galeria-retusz", p.file)), p.file).toBe(true);
      expect(p.alt.length).toBeGreaterThan(10);
      expect(p.width).toBeGreaterThan(0);
      expect(p.height).toBeGreaterThan(0);
    }
    expect(new Set(galleryPhotos.map((p) => p.file)).size).toBe(galleryPhotos.length);
  });

  it("pokoje odwołują się do istniejących zdjęć z manifestu i plików wideo", () => {
    const files = new Set(galleryPhotos.map((p) => p.file));
    expect(new Set(rooms.map((r) => r.id)).size).toBe(rooms.length);
    for (const r of rooms) {
      for (const f of r.photos) expect(files.has(f), `${r.id}: ${f}`).toBe(true);
      if (r.video) expect(existsSync(join(process.cwd(), "public/galeria", r.video)), r.video).toBe(true);
      if (r.panorama) expect(r.panorama.startsWith("https://")).toBe(true);
    }
  });

  it("slider nagłówka: 5 zdjęć z plikami i pełną atrybucją", () => {
    expect(heroPhotos).toHaveLength(5);
    for (const p of heroPhotos) {
      expect(existsSync(join(process.cwd(), "public/batumi", p.file)), p.file).toBe(true);
      expect(p.author && p.license && p.licenseUrl.startsWith("https://")).toBeTruthy();
      expect(p.source.startsWith("https://commons.wikimedia.org/wiki/File:")).toBe(true);
    }
  });

  it("każde zdjęcie, pokój i slajd ma angielski opis różny od polskiego", () => {
    getGalleryPhotos("en").forEach((p, i) => expect(p.alt, p.file).not.toBe(galleryPhotos[i].alt));
    getHeroPhotos("en").forEach((p, i) => expect(p.alt, p.file).not.toBe(heroPhotos[i].alt));
    getRooms("en").forEach((r, i) => {
      expect(r.name, r.id).not.toBe(rooms[i].name);
      expect(r.description, r.id).not.toBe(rooms[i].description);
    });
  });
});
