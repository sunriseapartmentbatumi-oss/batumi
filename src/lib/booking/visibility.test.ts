import { describe, expect, it } from "vitest";
import { showUnavailableRanges } from "@/lib/booking/visibility";

describe("showUnavailableRanges", () => {
  it("ukrywa sekcję na produkcji", () => expect(showUnavailableRanges("production")).toBe(false));
  it("pokazuje na preview i lokalnie", () => {
    expect(showUnavailableRanges("preview")).toBe(true);
    expect(showUnavailableRanges("development")).toBe(true);
    expect(showUnavailableRanges(undefined)).toBe(true);
  });
});
