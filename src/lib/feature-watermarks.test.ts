import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("zdjęcia w kaflach apartamentu", () => {
  it("publikuje wyłącznie wersje z logo, bez źródeł w repo", () => {
    for (const file of ["przestrzen.webp", "wyposazenie.webp"]) {
      const image = join(process.cwd(), "public/apartment-logo", file);
      const source = join(process.cwd(), "media/gallery/features", file);
      expect(existsSync(image), file).toBe(true);
      expect(existsSync(source), file).toBe(false);
      expect(existsSync(join(process.cwd(), "public/apartment", file)), file).toBe(false);
    }
  });
});
