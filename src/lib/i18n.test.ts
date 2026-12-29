import { describe, expect, it } from "vitest";
import { getContent, routePath, switchPath, translateServerMessage } from "./i18n";
import { buildGuestConfirmationEmail } from "./booking/guest-email";

describe("i18n", () => {
  it("mapuje ścieżki między językami", () => {
    expect(switchPath("/rezerwacja/status", "en")).toBe("/en/booking/status");
    expect(switchPath("/en/guide", "pl")).toBe("/przewodnik");
    expect(switchPath("/nieznana", "en")).toBe("/en");
    expect(routePath("contact", "en")).toBe("/en/contact");
  });
  it("tłumaczy komunikat o minimalnym pobycie, a nieznane zostawia", () => {
    expect(translateServerMessage("Minimalny pobyt: 3", "en")).toBe("Minimum stay: 3");
    expect(translateServerMessage("coś", "en")).toBe("coś");
    expect(translateServerMessage("Minimalny pobyt: 3", "pl")).toBe("Minimalny pobyt: 3");
  });
  it("udostępnia komplet FAQ po polsku i angielsku", () => {
    const pl = getContent("pl").faq;
    const en = getContent("en").faq;
    expect(pl.title).toContain("FAQ");
    expect(en.title).toContain("FAQ");
    expect(pl.items).toHaveLength(7);
    expect(en.items).toHaveLength(pl.items.length);
    for (const faq of [pl, en]) {
      expect(new Set(faq.items.map((item) => item.question)).size).toBe(faq.items.length);
      expect(faq.items.every((item) => item.question.length > 0 && item.answer.length > 0)).toBe(true);
    }
  });
  it("mail dla gościa w EN escapuje dane i linkuje status EN", () => {
    const m = buildGuestConfirmationEmail({
      reference: "R-1", firstName: "<b>Ann</b>", checkIn: "2027-01-01", checkOut: "2027-01-03",
      statusUrl: "https://e.x/en/booking/status", locale: "en",
    });
    expect(m.subject).toContain("Booking confirmed – R-1");
    expect(m.html).not.toContain("<b>Ann");
    expect(m.text).toContain("/en/booking/status");
  });
});
