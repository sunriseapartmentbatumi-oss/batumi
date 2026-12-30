import { createHash, timingSafeEqual } from "node:crypto";
import { contact, content, neighbourhoodMap } from "@/lib/site";
import { contentEn } from "@/lib/content-en";
import { contentRu } from "@/lib/content-ru";
import { escapeHtml } from "./guest-email";

const TZ = "Asia/Tbilisi";
const DAY = 86_400_000;

// Parametry harmonogramu: wartości domyślne i opis w docs/KOMUNIKACJA-Z-GOSCIEM.md.
export const DEFAULT_GUEST_REMINDER_DAYS = 21;
export const DEFAULT_HOST_ALERT_DAYS = 14;

function parseDays(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= 60 ? n : fallback;
}
export const parseReminderDays = (raw: string | undefined) => parseDays(raw, DEFAULT_GUEST_REMINDER_DAYS);
export const parseHostAlertDays = (raw: string | undefined) => parseDays(raw, DEFAULT_HOST_ALERT_DAYS);

export function localDate(now: Date, offsetDays = 0): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date(now.getTime() + offsetDays * DAY));
}

// Okno: przyjazd po dzisiejszym dniu (czas Batumi) i nie później niż za N dni – nadrabia pominięte uruchomienia.
export function reminderWindow(now: Date, days: number): { from: string; to: string } {
  return { from: localDate(now, 0), to: localDate(now, days) };
}

// Porównanie w stałym czasie (skróty SHA-256 mają równą długość).
export function isCronAuthorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || !header) return false;
  const a = createHash("sha256").update(header).digest();
  const b = createHash("sha256").update(`Bearer ${secret}`).digest();
  return timingSafeEqual(a, b);
}

export type ReminderRow = {
  id: string;
  reference: string;
  guest_first_name: string;
  guest_email: string;
  check_in: string;
  check_out: string;
  adults_count: number;
  children_count: number;
  guest_locale?: string | null;
};

export type ReminderLocale = "pl" | "en" | "ru";
// Języki z gotowym szablonem; pozostałe wartości guest_locale używają EN.
export const reminderLocale = (l: string | null | undefined): ReminderLocale => (l === "pl" || l === "ru" ? l : "en");

const hotel = `${neighbourhoodMap.hotel}, ${neighbourhoodMap.address}`;
const contactLine = `${contact.email}, WhatsApp ${contact.whatsappDisplay}`;

const COPY: Record<ReminderLocale, {
  subject: (ref: string) => string; hello: (n: string) => string; intro: string; ref: string; term: string; people: (a: number, c: number) => string;
  note: string; arrival: string; status: string; statusLink: string; contact: string;
}> = {
  pl: {
    subject: (ref) => `Przypomnienie o zameldowaniu – rezerwacja ${ref}`, hello: (n) => `Dzień dobry ${n},`,
    intro: "przypominamy o zbliżającym się pobycie w apartamencie w Batumi.", ref: "Numer referencyjny", term: "Termin",
    people: (a, c) => `Liczba osób: dorośli ${a}, dzieci ${c}`, note: content.arrivalNote,
    arrival: `Dojazd i odbiór kluczy: ${hotel} (13. piętro). Kartę do apartamentu odbierasz w całodobowej recepcji po okazaniu oryginału paszportu; godzinę przyjazdu uzgodnij z gospodarzem.`,
    status: "Status rezerwacji (numer + Twój e-mail)", statusLink: "Sprawdź status rezerwacji", contact: "Kontakt",
  },
  en: {
    subject: (ref) => `Check-in reminder – booking ${ref}`, hello: (n) => `Hello ${n},`,
    intro: "this is a reminder about your upcoming stay at the apartment in Batumi.", ref: "Booking reference", term: "Dates",
    people: (a, c) => `Guests: ${a} adult(s), ${c} child(ren)`, note: contentEn.arrivalNote,
    arrival: `Directions and keys: ${hotel} (13th floor). Collect the apartment card at the 24-hour reception on presenting your original passport; agree your arrival time with the host.`,
    status: "Booking status (reference + your e-mail)", statusLink: "Check your booking status", contact: "Contact",
  },
  ru: {
    subject: (ref) => `Напоминание о заезде – бронирование ${ref}`, hello: (n) => `Здравствуйте, ${n}!`,
    intro: "напоминаем о предстоящем проживании в апартаментах в Батуми.", ref: "Номер бронирования", term: "Даты",
    people: (a, c) => `Гости: взрослых ${a}, детей ${c}`, note: contentRu.arrivalNote,
    arrival: `Как добраться и получить ключи: ${hotel} (13-й этаж). Карту от апартаментов вы получите на круглосуточной стойке регистрации при предъявлении оригинала паспорта; время приезда согласуйте с хозяином.`,
    status: "Статус бронирования (номер + ваш e-mail)", statusLink: "Проверить статус бронирования", contact: "Контакты",
  },
};

export function buildReminderEmail(r: ReminderRow, statusUrl: string | null): { subject: string; text: string; html: string } {
  const c = COPY[reminderLocale(r.guest_locale)];
  const text = [
    c.hello(r.guest_first_name), "", c.intro, "",
    `${c.ref}: ${r.reference}`, `${c.term}: ${r.check_in} – ${r.check_out}`, c.people(r.adults_count, r.children_count),
    c.note, c.arrival,
    ...(statusUrl ? ["", `${c.status}: ${statusUrl}`] : []),
    "", `${c.contact}: ${contactLine}`,
  ].join("\n");
  const e = escapeHtml;
  const html =
    `<p>${e(c.hello(r.guest_first_name))}</p><p>${e(c.intro)}</p>` +
    `<ul><li>${e(c.ref)}: <strong>${e(r.reference)}</strong></li>` +
    `<li>${e(c.term)}: ${e(r.check_in)} – ${e(r.check_out)}</li>` +
    `<li>${e(c.people(r.adults_count, r.children_count))}</li>` +
    `<li>${e(c.note)}</li>` +
    `<li>${e(c.arrival)}</li></ul>` +
    (statusUrl ? `<p><a href="${e(statusUrl)}">${e(c.statusLink)}</a></p>` : "") +
    `<p>${e(c.contact)}: <a href="mailto:${e(contact.email)}">${e(contact.email)}</a> · <a href="https://wa.me/${e(contact.whatsappDigits)}">WhatsApp ${e(contact.whatsappDisplay)}</a></p>`;
  return { subject: c.subject(r.reference), text, html };
}

type Mail = { subject: string; text: string; html: string };
type Db = {
  from: (t: string) => any; // eslint-disable-line @typescript-eslint/no-explicit-any
};

export type ReminderRun = { due: number; sent: number; failed: number };

// Idempotencja: znacznik reminder_sent_at ustawiany po udanej wysyłce, aktualizacja tylko gdy nadal pusty.
export async function runReminders(
  db: Db,
  send: (to: string, mail: Mail) => Promise<{ sent: boolean }>,
  opts: { now: Date; days: number; statusUrl: string | null },
): Promise<ReminderRun> {
  const { from, to } = reminderWindow(opts.now, opts.days);
  const { data, error } = await db
    .from("reservations")
    .select("id,reference,guest_first_name,guest_email,check_in,check_out,adults_count,children_count,guest_locale")
    .eq("status", "confirmed")
    .is("reminder_sent_at", null)
    .gt("check_in", from)
    .lte("check_in", to)
    .limit(200);
  if (error) throw new Error(`query_failed:${error.code ?? ""}`);
  const rows = (data ?? []) as ReminderRow[];
  const run: ReminderRun = { due: rows.length, sent: 0, failed: 0 };
  for (const r of rows) {
    try {
      const res = await send(r.guest_email, buildReminderEmail(r, opts.statusUrl));
      if (!res.sent) {
        run.failed++;
        continue;
      }
      const upd = await db.from("reservations").update({ reminder_sent_at: opts.now.toISOString() }).eq("id", r.id).is("reminder_sent_at", null);
      if (upd.error) console.error("[cron-error]", JSON.stringify({ operation: "mark_reminder", code: upd.error.code ?? null }));
      run.sent++;
    } catch {
      run.failed++;
    }
  }
  return run;
}

export type HostAlertRun = { due: number; sent: number; failed: number };

export function buildHostAlert(r: Pick<ReminderRow, "reference" | "guest_first_name" | "check_in" | "check_out" | "adults_count" | "children_count">, days: number) {
  const subject = `Za ${days} dni przyjazd gościa – rezerwacja ${r.reference}`;
  const text = [
    `Zbliża się przyjazd potwierdzonego gościa (okno alertu: ${days} dni przed przyjazdem).`,
    `Numer: ${r.reference}`, `Gość: ${r.guest_first_name}`, `Termin: ${r.check_in} – ${r.check_out}`,
    `Osoby: dorośli ${r.adults_count}, dzieci ${r.children_count}`,
    "Szczegóły i dane kontaktowe: panel /admin.",
  ].join("\n");
  return { subject, text, sms: `Przyjazd ${r.check_in}: ${r.reference} (${r.guest_first_name}), ${r.adults_count}+${r.children_count} os. Szczegóły w panelu.` };
}

// Alert dla gospodarza (e-mail + opcjonalnie SMS wg konfiguracji #76). Znacznik host_alert_sent_at ustawiany po udanym wysłaniu kanału.
export async function runHostAlerts(
  db: Db,
  notify: (m: { subject: string; text: string; sms: string }) => Promise<boolean>,
  opts: { now: Date; days: number },
): Promise<HostAlertRun> {
  const { from, to } = reminderWindow(opts.now, opts.days);
  const { data, error } = await db
    .from("reservations")
    .select("id,reference,guest_first_name,check_in,check_out,adults_count,children_count")
    .eq("status", "confirmed")
    .is("host_alert_sent_at", null)
    .gt("check_in", from)
    .lte("check_in", to)
    .limit(200);
  if (error) throw new Error(`query_failed:${error.code ?? ""}`);
  const rows = (data ?? []) as ReminderRow[];
  const run: HostAlertRun = { due: rows.length, sent: 0, failed: 0 };
  for (const r of rows) {
    try {
      if (!(await notify(buildHostAlert(r, opts.days)))) {
        run.failed++;
        continue;
      }
      const upd = await db.from("reservations").update({ host_alert_sent_at: opts.now.toISOString() }).eq("id", r.id).is("host_alert_sent_at", null);
      if (upd.error) console.error("[cron-error]", JSON.stringify({ operation: "mark_host_alert", code: upd.error.code ?? null }));
      run.sent++;
    } catch {
      run.failed++;
    }
  }
  return run;
}
