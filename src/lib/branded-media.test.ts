import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { brandedIllustrations, illustrationUrl } from "./branded-media";
import sitemap from "../app/sitemap";

describe("grafiki Sunrise ze znakiem wodnym", () => {
  it("nie przechowuje źródeł w repo i publikuje wyłącznie oznakowane pliki", () => {
    expect(new Set(brandedIllustrations).size).toBe(41);
    expect(existsSync(join(process.cwd(), "media/illustrations"))).toBe(false);
    for (const file of brandedIllustrations) {
      const source = join(process.cwd(), "media/illustrations", file);
      const image = join(process.cwd(), "public", illustrationUrl(file));
      expect(existsSync(source), file).toBe(false);
      expect(existsSync(image), file).toBe(true);
      expect(existsSync(join(process.cwd(), "public", file)), file).toBe(false);
    }
  });
  it("mapa witryny zawiera oznakowane grafiki zamiast dawnych adresów i nie dodaje noindex języków", () => {
    const entries = sitemap();
    expect(entries).toHaveLength(15);
    const images = entries.flatMap(entry => entry.images ?? []);
    for (const file of brandedIllustrations.filter(p => p !== "og-default.png")) {
      expect(images.some(url => url.endsWith(illustrationUrl(file))), file).toBe(true);
    }
    expect(images.some(url => url.endsWith("/galeria-logo/apartament-widok-ogolny.jpg"))).toBe(true);
    expect(images.every(url => !url.includes("/insurance/") && !url.includes("/earth/"))).toBe(true);
  });
});
