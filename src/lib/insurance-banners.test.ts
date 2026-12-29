import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { insuranceProviders, INSURANCE_ROTATION_MS } from "./insurance-banners";

describe("insurance banners", () => {
  it("uses the supplied travel-insurance calculators in the agreed order", () => {
    expect(insuranceProviders.map(provider => provider.name)).toEqual(["Allianz", "Generali"]);
    expect(insuranceProviders.map(provider => provider.url)).toEqual([
      "https://www.allianz.pl/pl_PL/kalkulator-ubezpieczenia-turystycznego.html?affiliateNumber=238918",
      "https://form.moje.generali.pl/ubezpieczenia-podrozne/zagraniczne/1795857",
    ]);
  });

  it("has five distinct locally hosted images per insurer and a six-second rotation", () => {
    expect(INSURANCE_ROTATION_MS).toBe(6000);
    const images = insuranceProviders.flatMap(provider => [...provider.images]);
    expect(new Set(images).size).toBe(10);
    for (const provider of insuranceProviders) {
      expect(provider.images).toHaveLength(5);
      for (const name of provider.images) {
        expect(existsSync(resolve("public/insurance", name))).toBe(true);
      }
    }
  });
});
