import { describe, expect, it } from "vitest";
import { getHeroArt, heroControls, heroIsPaused, nextHeroIndex } from "./hero-art";
import { locales } from "./languages";

describe("hero slider", () => {
  it.each(locales)("has six distinct images and localized playback controls in %s", (locale) => {
    const slides = getHeroArt(locale);
    expect(slides.map((slide) => slide.file)).toEqual(getHeroArt("pl").map((slide) => slide.file));
    expect(new Set(slides.map((slide) => slide.file)).size).toBe(6);
    expect(Object.values(heroControls[locale]).every(Boolean)).toBe(true);
    expect(heroControls[locale].pause).not.toBe(heroControls[locale].play);
    expect(Array.from({ length: 7 }, (_, index) => nextHeroIndex(0, index, slides.length))).toEqual([0, 1, 2, 3, 4, 5, 0]);
  });
  it("wraps in both directions", () => {
    expect(nextHeroIndex(0, -1, 6)).toBe(5);
    expect(nextHeroIndex(5, 1, 6)).toBe(0);
  });
  it("plays by default unless reduced motion was requested", () => {
    expect(heroIsPaused(null, false)).toBe(false);
    expect(heroIsPaused(null, true)).toBe(true);
  });
  it("allows explicit pause and resume even with reduced motion", () => {
    expect(heroIsPaused(true, false)).toBe(true);
    expect(heroIsPaused(false, true)).toBe(false);
  });
});
