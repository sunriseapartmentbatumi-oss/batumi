import { describe, expect, it } from "vitest";
import { getExtraUi } from "./ui-extra";
import { extraLocales, languageInfo } from "./languages";
import { uiEn } from "./ui-strings";
import { apartmentArea } from "./site";
import { HOLD_HOURS } from "./booking/policy";

function assertShape(value: unknown, reference: unknown, path = "") {
  if (typeof reference === "string") {
    expect(typeof value, path).toBe("string");
    expect(String(value).trim().length, path).toBeGreaterThan(0);
    expect(String(value), path).not.toMatch(/\{\w+\}/);
    return;
  }
  if (typeof reference === "function") {
    expect(typeof value, path).toBe("function");
    return;
  }
  if (!reference || typeof reference !== "object" || path === ".serverMessages") return;
  const source = reference as Record<string, unknown>, target = value as Record<string, unknown>;
  expect(Object.keys(target).sort(), path).toEqual(Object.keys(source).sort());
  Object.keys(source).forEach(key => assertShape(target[key], source[key], path + "." + key));
}

describe("pełne słowniki UI", () => {
  it.each(extraLocales)("zachowuje kształt i kompletne teksty UI dla %s", locale => {
    const ui = getExtraUi(locale);
    assertShape(ui, uiEn);
    expect(ui.htmlLang).toBe(locale);
    expect(ui.intlLocale).toBe(languageInfo[locale].intl);
    expect(ui.meta.siteDescription).toContain(String(apartmentArea.interiorM2));
    expect(ui.meta.bookingDescription).toContain(String(HOLD_HOURS));
    expect(ui.tour.note).toContain(String(apartmentArea.balconyM2));
    expect(ui.photos.intro).not.toBe(uiEn.photos.intro);
    expect(ui.neighbourhood.unavailable).not.toBe(uiEn.neighbourhood.unavailable);
    expect(ui.form.priceTbc).not.toBe(uiEn.form.priceTbc);
    expect(ui.statusPage.intro).not.toBe(uiEn.statusPage.intro);
    expect(ui.contact.whatsappText).toContain("Sunrise Apartment Batumi");
    expect(ui.hero.dot(2, 6)).toContain("6");
    expect(ui.gallery.zoom(2, 6, "IMAGE")).toContain("IMAGE");
    expect(ui.tour.show("ROOM")).toContain("ROOM");
    expect(ui.form.nights(1)).not.toBe("1 night");
  });
  it("utrzymuje ustaloną etykietę DE i poprawną liczbę mnogą", () => {
    expect(getExtraUi("de").nav.cta).toBe("Verfügbarkeit anfragen");
    expect(getExtraUi("de").form.nights(1)).toBe("1 Nacht");
    expect(getExtraUi("de").form.nights(2)).toBe("2 Nächte");
    expect(getExtraUi("uk").form.nights(22)).toBe("22 ночі");
    expect(getExtraUi("uk").form.nights(15)).toBe("15 ночей");
  });
});
