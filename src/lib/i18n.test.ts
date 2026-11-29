import { describe, expect, it } from "vitest";
import { routePath, switchPath, translateServerMessage } from "./i18n";
import { buildGuestEmail } from "./booking/guest-email";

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
  it("mail dla gościa w EN escapuje dane i linkuje status EN", () => {
    const m = buildGuestEmail({
      reference: "R-1", firstName: "<b>Ann</b>", checkIn: "2027-01-01", checkOut: "2027-01-03", adults: 2, children: 0,
      holdExpiresAtLabel: "x", statusUrl: "https://e.x/en/booking/status", locale: "en",
    });
    expect(m.subject).toContain("Booking request R-1");
    expect(m.html).not.toContain("<b>Ann");
    expect(m.text).toContain("/en/booking/status");
  });
});
