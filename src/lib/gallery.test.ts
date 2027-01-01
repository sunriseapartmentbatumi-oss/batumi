import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryPhotos, getGalleryPhotos, getRooms, rooms, galleryStep } from "@/lib/gallery";
import { extraLocales } from "@/lib/languages";
import { getExtraPhotoAlt, getExtraRoom, roomPlanLabel } from "@/lib/gallery-extra";

describe("manifest galerii", () => {
  it("każdy wpis ma istniejący plik, alt i wymiary", () => {
    for (const p of galleryPhotos) {
      const branded = join(process.cwd(), "public/galeria-logo", p.file);
      const source = join(process.cwd(), "media/gallery/retouched", p.file);
      expect(existsSync(branded), p.file).toBe(true);
      expect(existsSync(source), p.file).toBe(true);
      expect(readFileSync(branded).equals(readFileSync(source)), p.file).toBe(false);
      expect(existsSync(join(process.cwd(), "public/galeria-retusz", p.file)), p.file).toBe(false);
      expect(existsSync(join(process.cwd(), "public/galeria", p.file)), p.file).toBe(false);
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

  it("wszystkie dodatkowe języki zawierają pełny manifest bez angielskiego fallbacku", () => {
    const english = getGalleryPhotos("en");
    const englishRooms = getRooms("en");
    for (const locale of extraLocales) {
      expect(getGalleryPhotos(locale).length).toBe(galleryPhotos.length);
      expect(getRooms(locale).length).toBe(rooms.length);
      getGalleryPhotos(locale).forEach((photo, i) => {
        expect(getExtraPhotoAlt(locale, photo.file), `${locale}: ${photo.file}`).toBe(photo.alt);
        expect(photo.alt).not.toBe(english[i].alt);
        expect(photo.alt).not.toBe(galleryPhotos[i].alt);
        expect(photo.file).toBe(galleryPhotos[i].file);
        expect(photo.width).toBe(galleryPhotos[i].width);
        expect(photo.height).toBe(galleryPhotos[i].height);
      });
      getRooms(locale).forEach((room, i) => {
        expect(getExtraRoom(locale, room.id), `${locale}: ${room.id}`).toEqual({ name: room.name, description: room.description });
        expect(room.description).not.toBe(englishRooms[i].description);
        expect(room.description).not.toBe(rooms[i].description);
        expect(room.photos).toEqual(rooms[i].photos);
        expect(roomPlanLabel(locale, room.id, "")).not.toBe("");
      });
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
