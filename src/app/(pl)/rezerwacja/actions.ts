"use server";
import { batumiDate } from "@/lib/stay-calendar";
import { siteUrl } from "@/lib/site-url";
import { bookingSchema, makeReference } from "@/lib/booking/validation";
import { notifyByEmail, sendGuestEmail, serverClient } from "@/lib/booking/server";
import { buildGuestReceivedEmail, guestEmailEnabled } from "@/lib/booking/guest-email";
import { contact } from "@/lib/site";
import { notifyOwnerBySms } from "@/lib/booking/owner-sms";
import { loadBookingRules } from "@/lib/booking/rules-server";
import { DEFAULT_RULES } from "@/lib/booking/rules";
import { HOLD_HOURS } from "@/lib/booking/policy";
import { isAvailable, parseDateRanges } from "@/lib/booking/availability";
import { LEGAL_VERSION } from "@/content/legal";
import { logDbError, userMessage } from "@/lib/diagnostics";
import { headers } from "next/headers";
import { botVerdict, clientIp } from "@/lib/booking/guard";
import { createRateLimiter } from "@/lib/booking/status";
import { recordEvent } from "@/lib/events";
import { formatHold } from "@/lib/booking/status";
import { localeFromForm, routePath, translateServerMessage } from "@/lib/i18n";

export type BookingState = {
  ok?: boolean;
  reference?: string;
  summary?: { check_in: string; check_out: string; adults: number; children: number; holdExpiresAt: string };
  error?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
};

const GENERIC_ERROR = "Nie udało się zapisać rezerwacji. Spróbuj ponownie później.";

// Wartości do odtworzenia formularza po błędzie (React 19 czyści pola po akcji).
function echoValues(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of formData.entries()) if (typeof v === "string" && !k.startsWith("$ACTION")) out[k] = v;
  return out;
}

const HOLD_MINUTES = HOLD_HOURS * 60;
const allow = createRateLimiter(8, 10 * 60_000);

// Boty dostają zwykłe potwierdzenie (nic nie zapisujemy); zbyt szybkie wysłanie – ogólny błąd bez ujawniania powodu.
function fakeSuccess(formData: FormData): BookingState {
  const ci = String(formData.get("check_in") ?? "");
  const co = String(formData.get("check_out") ?? "");
  return {
    ok: true,
    reference: makeReference(),
    summary: { check_in: ci, check_out: co, adults: 1, children: 0, holdExpiresAt: new Date(Date.now() + HOLD_MINUTES * 60_000).toISOString() },
  };
}

async function handle(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const verdict = botVerdict(formData);
  if (verdict !== "ok") {
    console.error("[bot-blocked]", JSON.stringify({ operation: "submitBooking", reason: verdict }));
    await recordEvent("booking_blocked", "submitBooking", { reason: verdict });
    return verdict === "honeypot" ? fakeSuccess(formData) : { error: GENERIC_ERROR, values: echoValues(formData) };
  }
  const ip = clientIp(await headers());
  if (!allow(ip)) {
    console.error("[rate-limited]", JSON.stringify({ operation: "submitBooking" }));
    await recordEvent("booking_rate_limited", "submitBooking");
    return { error: "Zbyt wiele prób. Spróbuj ponownie za kilka minut.", values: echoValues(formData) };
  }
  const today = batumiDate();
  const db = serverClient();
  // Walidacja serwerowa reguł z konfiguracji apartamentu; twarda gwarancja jest dodatkowo w RPC (min_stay / season).
  const rules = db ? await loadBookingRules(db) : DEFAULT_RULES;
  const parsed = bookingSchema(today, rules).safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    console.error("[validation-error]", JSON.stringify({ operation: "submitBooking", fields: Object.keys(fieldErrors) }));
    await recordEvent("booking_validation_error", "submitBooking", { fields: Object.keys(fieldErrors) });
    return { error: "Popraw zaznaczone pola formularza.", fieldErrors, values: echoValues(formData) };
  }
  if (!db) {
    console.error("[config-error]", JSON.stringify({
      operation: "submitBooking",
      NEXT_PUBLIC_SUPABASE_URL: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL),
      SUPABASE_SERVICE_ROLE_KEY: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
    }));
    return { error: "Rezerwacje są chwilowo niedostępne (brak konfiguracji). Skontaktuj się z nami bezpośrednio.", values: echoValues(formData) };
  }

  const v = parsed.data;
  // Ta sama kontrola co w kalendarzu; ostateczną gwarancją pozostaje ograniczenie w bazie (reservations_no_active_overlap).
  const { data: taken, error: takenError } = await db.rpc("get_unavailable_ranges");
  const unavailable = !takenError ? parseDateRanges(taken) : null;
  if (!unavailable) {
    await recordEvent("booking_db_error", "submitBooking", { kind: "availability_unavailable" });
    return { error: "Nie można teraz sprawdzić dostępności. Spróbuj ponownie później lub skontaktuj się z nami.", values: echoValues(formData) };
  }
  if (!isAvailable({ check_in: v.check_in, check_out: v.check_out }, unavailable)) {
    await recordEvent("booking_validation_error", "submitBooking", { fields: ["check_out"], reason: "unavailable" });
    return { error: "Wybrany termin jest już zajęty.", fieldErrors: { check_out: "Wybrany termin jest już zajęty." }, values: echoValues(formData) };
  }
  const locale = localeFromForm(formData);
  const reference = makeReference();
  const holdExpiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000).toISOString();
  const args = {
    p_reference: reference,
    p_check_in: v.check_in,
    p_check_out: v.check_out,
    p_adults: v.adults,
    p_children: v.children,
    p_first_name: v.first_name,
    p_last_name: v.last_name,
    p_email: v.email,
    p_phone: v.phone,
    p_message: v.message ?? null,
    p_terms_version: LEGAL_VERSION,
    p_privacy_version: LEGAL_VERSION,
    p_hold_minutes: HOLD_MINUTES,
  };
  // RU wymaga migracji 20261230130000; przed nią (naruszenie CHECK) zapisujemy EN.
  const guestLocale = locale === "pl" ? "pl" : locale === "ru" ? "ru" : "en";
  let created = await db.rpc("create_pending_reservation", { ...args, p_guest_locale: guestLocale });
  if (created.error?.code === "23514" && guestLocale === "ru") created = await db.rpc("create_pending_reservation", { ...args, p_guest_locale: "en" });
  // Przed zastosowaniem migracji działa dotychczasowe API. Ponawiamy tylko przy braku nowego podpisu.
  if (created.error?.code === "PGRST202") created = await db.rpc("create_pending_reservation", args);
  const { error } = created;
  if (error) {
    const kind = logDbError("create_pending_reservation", error, { reference });
    await recordEvent("booking_db_error", "create_pending_reservation", { kind, code: error.code ?? null });
    return { error: userMessage(kind), values: echoValues(formData) };
  }
  await recordEvent("booking_success", "submitBooking");
  const detail = typeof created.data === "string" ? `\nOtwórz zgłoszenie w panelu: ${siteUrl()}/admin/rezerwacje/${created.data}` : "";
  const [mail, sms, guestMail] = await Promise.all([
    notifyByEmail(
      `Nowe zapytanie o rezerwację ${reference}`,
      `Numer zgłoszenia: ${reference}\n${v.first_name} ${v.last_name}, ${v.email}, ${v.phone}\n${v.check_in} – ${v.check_out}, dorośli: ${v.adults}, dzieci: ${v.children}\nBlokada do ${formatHold(holdExpiresAt)}.${detail}`,
    ),
    notifyOwnerBySms(`Sunrise Batumi: nowe zapytanie ${reference}, ${v.check_in} - ${v.check_out}. Otworz e-mail lub panel rezerwacji.`),
    sendReceivedEmail({
      id: typeof created.data === "string" ? created.data : null, reference, firstName: v.first_name, email: v.email,
      checkIn: v.check_in, checkOut: v.check_out, adults: v.adults, children: v.children, locale: guestLocale,
    }),
  ]);
  if (guestMail && !guestMail.sent) {
    console.error("[email-error]", JSON.stringify({ operation: "sendReceivedEmail", reason: guestMail.reason }));
    await recordEvent("email_error", "sendReceivedEmail", { reason: guestMail.reason });
  }
  if (!mail.sent && !mail.reason.startsWith("Brak zmiennych")) await recordEvent("email_error", "notifyByEmail", { reason: mail.reason });
  if (sms && !sms.sent) {
    console.error("[sms-error]", JSON.stringify({ operation: "notifyOwnerBySms", reason: sms.reason }));
    await recordEvent("sms_error", "notifyOwnerBySms", { reason: sms.reason });
  }
  return { ok: true, reference, summary: { check_in: v.check_in, check_out: v.check_out, adults: v.adults, children: v.children, holdExpiresAt } };
}

// Błąd wysyłki nie cofa rezerwacji. Klucz idempotencji chroni przed dublem przy ponowieniu.
async function sendReceivedEmail(i: {
  id: string | null; reference: string; firstName: string; email: string; checkIn: string; checkOut: string;
  adults: number; children: number; locale: "pl" | "en" | "ru";
}) {
  if (!guestEmailEnabled(process.env)) return null;
  try {
    const mail = buildGuestReceivedEmail({
      reference: i.reference, firstName: i.firstName, checkIn: i.checkIn, checkOut: i.checkOut,
      adults: i.adults, children: i.children, holdHours: HOLD_HOURS, locale: i.locale,
      statusUrl: `${siteUrl()}${routePath("status", i.locale)}`,
    });
    return await sendGuestEmail(i.email, mail, { replyTo: contact.email, idempotencyKey: `booking-received/${i.id ?? i.reference}` });
  } catch (e) {
    return { sent: false as const, reason: e instanceof Error ? e.message : "exception" };
  }
}

function localize(state: BookingState, formData: FormData): BookingState {
  const locale = localeFromForm(formData);
  if (locale === "pl") return state;
  const fieldErrors = state.fieldErrors
    ? Object.fromEntries(Object.entries(state.fieldErrors).map(([k, m]) => [k, translateServerMessage(m, locale) ?? m]))
    : undefined;
  return { ...state, error: translateServerMessage(state.error, locale), fieldErrors };
}

export async function submitBooking(prev: BookingState, formData: FormData): Promise<BookingState> {
  try {
    return localize(await handle(prev, formData), formData);
  } catch (e) {
    console.error("[action-error]", JSON.stringify({ operation: "submitBooking", message: e instanceof Error ? e.message : String(e) }));
    await recordEvent("booking_db_error", "submitBooking", { kind: "exception" });
    return localize({ error: GENERIC_ERROR, values: echoValues(formData) }, formData);
  }
}
