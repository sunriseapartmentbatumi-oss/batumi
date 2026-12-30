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

export type GuestReceivedInput = {
  reference: string;
  firstName: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  holdHours: number;
  statusUrl: string;
  locale: "pl" | "en" | "ru";
};

const RECEIVED = {
  pl: {
    tag: "pl-PL", subject: (r: string) => `Zgłoszenie rezerwacji przyjęte – ${r}`, greeting: (n: string) => `Dzień dobry ${n},`,
    intro: (name: string) => `Dziękujemy za zgłoszenie rezerwacji w ${name}. To jest prośba o rezerwację – oczekuje na potwierdzenie przez gospodarza.`,
    ref: "Numer zgłoszenia", dates: "Termin", guests: (a: number, c: number) => `Goście: dorośli ${a}, dzieci ${c}`,
    hold: (h: number) => `Zarezerwowaliśmy dla Ciebie ten termin na ${h} godz. na czas rozpatrzenia zgłoszenia.`,
    next: "Gdy gospodarz potwierdzi rezerwację, wyślemy kolejną wiadomość ze szczegółami pobytu (zameldowanie, kontakt).",
    questions: "Pytania? Odpowiedz na tę wiadomość lub napisz do nas:", status: "Sprawdź status zgłoszenia", phone: "Telefon / WhatsApp", sign: "Do zobaczenia w Batumi!",
  },
  en: {
    tag: "en-GB", subject: (r: string) => `Booking request received – ${r}`, greeting: (n: string) => `Hello ${n},`,
    intro: (name: string) => `Thank you for your booking request at ${name}. It is a request – it is awaiting confirmation by the host.`,
    ref: "Request reference", dates: "Dates", guests: (a: number, c: number) => `Guests: ${a} adults, ${c} children`,
    hold: (h: number) => `We are holding these dates for you for ${h} hours while we review your request.`,
    next: "Once the host confirms the booking, we will send you another email with the details of your stay (check-in, contact).",
    questions: "Questions? Reply to this email or contact us:", status: "Check your request status", phone: "Phone / WhatsApp", sign: "See you in Batumi!",
  },
  ru: {
    tag: "ru-RU", subject: (r: string) => `Заявка на бронирование получена – ${r}`, greeting: (n: string) => `Здравствуйте, ${n}!`,
    intro: (name: string) => `Спасибо за заявку на бронирование: ${name}. Это запрос – он ожидает подтверждения хозяина.`,
    ref: "Номер заявки", dates: "Даты", guests: (a: number, c: number) => `Гости: взрослых ${a}, детей ${c}`,
    hold: (h: number) => `Мы удерживаем эти даты для вас на ${h} ч на время рассмотрения заявки.`,
    next: "Когда хозяин подтвердит бронирование, мы отправим вам ещё одно письмо с деталями проживания (заселение, контакты).",
    questions: "Есть вопросы? Ответьте на это письмо или свяжитесь с нами:", status: "Проверить статус заявки", phone: "Телефон / WhatsApp", sign: "До встречи в Батуми!",
  },
} as const;

export function buildGuestReceivedEmail(i: GuestReceivedInput): { subject: string; text: string; html: string } {
  const c = RECEIVED[i.locale];
  const fmt = new Intl.DateTimeFormat(c.tag, { dateStyle: "long", timeZone: "UTC" });
  const range = `${fmt.format(new Date(i.checkIn + "T00:00:00Z"))} – ${fmt.format(new Date(i.checkOut + "T00:00:00Z"))}`;
  const greeting = c.greeting(i.firstName);
  const intro = c.intro(siteConfig.name);
  const details = [`${c.ref}: ${i.reference}`, `${c.dates}: ${range}`, c.guests(i.adults, i.children), c.hold(i.holdHours)];
  const whatsappUrl = `https://wa.me/${contact.whatsappDigits}`;
  const text = [
    greeting, "", intro, "", ...details, "", c.next, "",
    c.questions, `E-mail: ${contact.email}`, `${c.phone}: ${contact.whatsappDisplay} (${whatsappUrl})`, "",
    `${c.status}: ${i.statusUrl}`, "", c.sign, `Robert · ${siteConfig.name}`,
  ].join("\n");
  const e = escapeHtml;
  const html = `<p>${e(greeting)}</p><p>${e(intro)}</p>` +
    `<ul>${details.map((line) => `<li>${e(line)}</li>`).join("")}</ul><p>${e(c.next)}</p>` +
    `<p>${e(c.questions)}<br>E-mail: <a href="mailto:${e(contact.email)}">${e(contact.email)}</a><br>` +
    `${e(c.phone)}: <a href="tel:+${e(contact.whatsappDigits)}">${e(contact.whatsappDisplay)}</a> · <a href="${e(whatsappUrl)}">WhatsApp</a></p>` +
    `<p><a href="${e(i.statusUrl)}">${e(c.status)}</a></p><p>${e(c.sign)}<br>Robert · ${e(siteConfig.name)}</p>`;
  return { subject: c.subject(i.reference), text, html };
}
