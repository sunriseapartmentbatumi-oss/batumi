import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryPhotos, getGalleryPhotos, getRooms, rooms, galleryStep } from "@/lib/gallery";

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

  it("każde zdjęcie, pokój ma angielski opis różny od polskiego", () => {
    getGalleryPhotos("en").forEach((p, i) => expect(p.alt, p.file).not.toBe(galleryPhotos[i].alt));
    getRooms("en").forEach((r, i) => {
      expect(r.name, r.id).not.toBe(rooms[i].name);
      expect(r.description, r.id).not.toBe(rooms[i].description);
    });
  });
});

describe("nawigacja kliszy galerii", () => {
  it("przechodzi przez wszystkie zdjęcia w kolejności i wraca do pierwszego", () => {
    let index = 0;
    for (let i = 1; i < galleryPhotos.length; i++) {
      index = galleryStep(index, 1, galleryPhotos.length);
      expect(index).toBe(i);
    }
    expect(galleryStep(index, 1, galleryPhotos.length)).toBe(0);
  });
  it("strzałka wstecz od pierwszego prowadzi do ostatniego", () => {
    expect(galleryStep(0, -1, galleryPhotos.length)).toBe(galleryPhotos.length - 1);
    expect(galleryStep(0, -1, 0)).toBe(0);
    expect(galleryStep(0, 1, 1)).toBe(0);
  });
});
