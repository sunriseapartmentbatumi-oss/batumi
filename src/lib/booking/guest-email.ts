import { contact, siteConfig, stayHours } from "@/lib/site";

export type GuestConfirmationInput = {
  reference: string;
  firstName: string;
  checkIn: string;
  checkOut: string;
  statusUrl: string;
  locale: "pl" | "en";
};

export function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// Nadawca z resend.dev może dostarczać wiadomości tylko na adres konta Resend.
export function guestEmailEnabled(env: Record<string, string | undefined>): boolean {
  if (env.GUEST_EMAIL_ENABLED !== "true") return false;
  const from = env.BOOKING_FROM_EMAIL;
  if (!env.RESEND_API_KEY || !from) return false;
  const domain = /@([^>\s]+)>?\s*$/.exec(from)?.[1]?.toLowerCase();
  return Boolean(domain) && domain !== "resend.dev" && !domain!.endsWith(".resend.dev");
}

export function buildGuestConfirmationEmail(i: GuestConfirmationInput): { subject: string; text: string; html: string } {
  const en = i.locale === "en";
  const dates = new Intl.DateTimeFormat(en ? "en-GB" : "pl-PL", { dateStyle: "long", timeZone: "UTC" });
  const checkIn = dates.format(new Date(i.checkIn + "T00:00:00Z"));
  const checkOut = dates.format(new Date(i.checkOut + "T00:00:00Z"));
  const subject = en ? `Booking confirmed – ${i.reference}` : `Potwierdzenie rezerwacji – ${i.reference}`;
  const greeting = en ? `Hello ${i.firstName},` : `Dzień dobry ${i.firstName},`;
  const intro = en
    ? `Welcome to ${siteConfig.name}! Your booking is confirmed.`
    : `Witamy w ${siteConfig.name}! Potwierdzamy Twoją rezerwację.`;
  const details = en
    ? [`Booking reference: ${i.reference}`, `Check-in: ${checkIn}, from ${stayHours.checkIn}`, `Check-out: ${checkOut}, by ${stayHours.checkOut}`, "The times are local to Batumi. We will agree your check-in time based on your planned arrival."]
    : [`Numer rezerwacji: ${i.reference}`, `Zameldowanie: ${checkIn}, od ${stayHours.checkIn}`, `Wymeldowanie: ${checkOut}, do ${stayHours.checkOut}`, "Godziny podajemy według czasu Batumi. Godzinę zameldowania uzgodnimy z Tobą na podstawie planowanego przyjazdu."];
  const questions = en
    ? "If you have any questions, feel free to reply to this email or contact us:"
    : "Jeśli masz pytania lub wątpliwości, możesz odpowiedzieć na tę wiadomość lub skontaktować się z nami:";
  const statusLabel = en ? "Check your booking status" : "Sprawdź status rezerwacji";
  const signOff = en ? "See you in Batumi!" : "Do zobaczenia w Batumi!";
  const phone = en ? "Phone / WhatsApp" : "Telefon / WhatsApp";
  const whatsappUrl = `https://wa.me/${contact.whatsappDigits}`;
  const text = [
    greeting, "", intro, "", ...details, "",
    questions, `E-mail: ${contact.email}`, `${phone}: ${contact.whatsappDisplay} (${whatsappUrl})`, "",
    `${statusLabel}: ${i.statusUrl}`, "", signOff, `Robert · ${siteConfig.name}`,
  ].join("\n");
  const e = escapeHtml;
  const html = `<p>${e(greeting)}</p><p>${e(intro)}</p>` +
    `<ul>${details.map((line) => `<li>${e(line)}</li>`).join("")}</ul>` +
    `<p>${e(questions)}<br>E-mail: <a href="mailto:${e(contact.email)}">${e(contact.email)}</a><br>` +
    `${e(phone)}: <a href="tel:+${e(contact.whatsappDigits)}">${e(contact.whatsappDisplay)}</a> · <a href="${e(whatsappUrl)}">WhatsApp</a></p>` +
    `<p><a href="${e(i.statusUrl)}">${e(statusLabel)}</a></p><p>${e(signOff)}<br>Robert · ${e(siteConfig.name)}</p>`;
  return { subject, text, html };
}
