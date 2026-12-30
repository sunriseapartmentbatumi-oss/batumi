import { describe, expect, it } from "vitest";
import { contact } from "@/lib/site";
import { buildGuestConfirmationEmail, buildGuestReceivedEmail, escapeHtml, guestEmailEnabled } from "./guest-email";

const env = { GUEST_EMAIL_ENABLED: "true", RESEND_API_KEY: "k", BOOKING_FROM_EMAIL: "Sunrise <rezerwacje@example.pl>" };

describe("guestEmailEnabled", () => {
  it("działa tylko z flagą i własną domeną", () => {
    expect(guestEmailEnabled(env)).toBe(true);
    expect(guestEmailEnabled({ ...env, GUEST_EMAIL_ENABLED: undefined })).toBe(false);
    expect(guestEmailEnabled({ ...env, GUEST_EMAIL_ENABLED: "1" })).toBe(false);
    expect(guestEmailEnabled({ ...env, BOOKING_FROM_EMAIL: "Sunrise <onboarding@resend.dev>" })).toBe(false);
    expect(guestEmailEnabled({ ...env, BOOKING_FROM_EMAIL: "rezerwacje@example.pl" })).toBe(true);
    expect(guestEmailEnabled({ ...env, RESEND_API_KEY: undefined })).toBe(false);
    expect(guestEmailEnabled({ ...env, BOOKING_FROM_EMAIL: undefined })).toBe(false);
  });
});

describe("buildGuestConfirmationEmail", () => {
  const base = { reference: "BAT-ABCD2345", firstName: "Jan", checkIn: "2099-03-01", checkOut: "2099-03-04", statusUrl: "https://x.pl/rezerwacja/status", locale: "pl" as const };
  it("zawiera potwierdzone daty, numer, powitanie i kontakt", () => {
    const m = buildGuestConfirmationEmail(base);
    for (const part of ["BAT-ABCD2345", "Potwierdzamy Twoją rezerwację", "1 marca 2099", "4 marca 2099", base.statusUrl, contact.email, `https://wa.me/${contact.whatsappDigits}`]) {
      expect(m.text).toContain(part);
      expect(m.html).toContain(part);
    }
  });
  it("escapuje dane gościa w HTML", () => {
    const m = buildGuestConfirmationEmail({ ...base, firstName: '<script>alert("x")</script>' });
    expect(m.html).not.toContain("<script>");
    expect(m.html).toContain("&lt;script&gt;");
    expect(escapeHtml(`a&b'"`)).toBe("a&amp;b&#39;&quot;");
  });
  it("używa ustalonych godzin pobytu i nie wstawia niezatwierdzonych warunków", () => {
    const { text } = buildGuestConfirmationEmail(base);
    expect(text).toContain("od 14:00");
    expect(text).toContain("do 11:00");
    expect(text).not.toContain("[DO POTWIERDZENIA]");
  });
});

describe("buildGuestReceivedEmail", () => {
  const base = { reference: "BAT-ABCD2345", firstName: "Jan <b>", checkIn: "2099-03-01", checkOut: "2099-03-04", adults: 2, children: 1, holdHours: 48, statusUrl: "https://x.pl/rezerwacja/status", locale: "pl" as const };
  it("zawiera numer, daty, gości, blokadę, link i kontakt oraz escapuje HTML", () => {
    const m = buildGuestReceivedEmail(base);
    for (const part of ["BAT-ABCD2345", "1 marca 2099", "4 marca 2099", "dorośli 2, dzieci 1", "48 godz", base.statusUrl, contact.email]) expect(m.text).toContain(part);
    expect(m.html).toContain("Jan &lt;b&gt;");
    expect(m.html).not.toContain("<b>");
  });
  it("wybiera język EN i RU", () => {
    expect(buildGuestReceivedEmail({ ...base, locale: "en" }).subject).toBe("Booking request received – BAT-ABCD2345");
    expect(buildGuestReceivedEmail({ ...base, locale: "ru" }).subject).toContain("Заявка");
  });
});
