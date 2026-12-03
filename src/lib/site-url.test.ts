import { describe, expect, it } from "vitest";
import { PRODUCTION_URL, siteUrl } from "./site-url";

describe("siteUrl", () => {
  it("używa NEXT_PUBLIC_APP_URL bez końcowego ukośnika", () => {
    expect(siteUrl({ NEXT_PUBLIC_APP_URL: "https://test.sunriseapartmentbatumi.pl/", VERCEL_ENV: "preview" })).toBe("https://test.sunriseapartmentbatumi.pl");
  });
  it("na produkcji bez zmiennej zwraca domenę docelową", () => {
    expect(siteUrl({ VERCEL_ENV: "production" })).toBe(PRODUCTION_URL);
  });
  it("lokalnie i na preview bez zmiennej zwraca localhost", () => {
    expect(siteUrl({})).toBe("http://localhost:3000");
    expect(siteUrl({ VERCEL_ENV: "preview" })).toBe("http://localhost:3000");
  });
});
