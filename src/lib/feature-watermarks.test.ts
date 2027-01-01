import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("zdjęcia w kaflach apartamentu", () => {
  it("publikuje wyłącznie wersje z logo, zachowując źródła w media", () => {
    for (const file of ["przestrzen.webp", "wyposazenie.webp"]) {
      const image = join(process.cwd(), "public/apartment-logo", file);
      const source = join(process.cwd(), "media/gallery/features", file);
      expect(existsSync(image), file).toBe(true);
      expect(existsSync(source), file).toBe(true);
      expect(readFileSync(image).equals(readFileSync(source)), file).toBe(false);
      expect(existsSync(join(process.cwd(), "public/apartment", file)), file).toBe(false);
    }
  });
});
