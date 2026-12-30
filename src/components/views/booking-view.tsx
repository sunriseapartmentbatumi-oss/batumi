import { isExtraLocale } from "@/lib/languages";
import { extraText } from "@/lib/extra-translations";
import Link from "next/link";
import { serverClient } from "@/lib/booking/server";
import { parseDateRanges, type DateRange } from "@/lib/booking/availability";
import { formatStayDate } from "@/lib/booking/status";
import { BookingForm } from "@/app/(pl)/rezerwacja/form";
import { showUnavailableRanges } from "@/lib/booking/visibility";
import { loadBookingRules } from "@/lib/booking/rules-server";
import { DEFAULT_RULES } from "@/lib/booking/rules";
import { batumiDate, canSelectStay, type StaySelection } from "@/lib/stay-calendar";
import { specialOfferSummary } from "@/lib/site";
import { getContent, getUi, routePath, type Locale } from "@/lib/i18n";

async function unavailable(): Promise<DateRange[] | null> {
  const db = serverClient();
  if (!db) return null;
  try {
    const { data, error } = await db.rpc("get_unavailable_ranges");
    return !error ? parseDateRanges(data) : null;
  } catch {
    return null;
  }
}

export async function BookingView({ locale, requested }: { locale: Locale; requested?: StaySelection }) {
  const ui = getUi(locale).booking;
  const showTaken = showUnavailableRanges();
  // Zakresy zawsze trafiają do kalendarza (blokada dat, bez danych gości); lista "Zajęte terminy" tylko poza produkcją.
  const fetched = await unavailable();
  const ranges = (fetched ?? []).sort((a, b) => a.check_in.localeCompare(b.check_in));
  const db = serverClient();
  const rules = db ? await loadBookingRules(db) : DEFAULT_RULES;
  const today = batumiDate();
  const upcoming = ranges.filter(r => r.check_out > today);
  const initialRange = fetched && requested && canSelectStay(requested.checkIn, requested.checkOut, { today, ranges, rules }) ? requested : undefined;
  return (
    <main className="page page-booking">
      <h1>{ui.title}</h1>
      {showTaken && fetched !== null && (
      <section>
        <h2>{ui.taken}</h2>
        {upcoming.length === 0 ? (
          <p>{ui.noneTaken}</p>
        ) : (
          <ul>
            {upcoming.map((r) => (
              <li key={r.check_in + r.check_out}>{formatStayDate(r.check_in, locale)} – {formatStayDate(r.check_out, locale)}</li>
            ))}
          </ul>
        )}
      </section>
      )}
      <p className="booking-offer-note">{specialOfferSummary(locale)}</p>
      <p>{ui.notConfirmed}</p>
      {isExtraLocale(locale) && <p className="form-note">{extraText(locale,"mailEN","")}</p>}
      {locale === "ru" && <p className="form-note">Когда хозяин подтвердит бронирование, письмо с окончательным подтверждением будет на английском языке.</p>}
      {fetched !== null && !rules.seasonStart && !rules.seasonEnd && <p className="form-note">{ui.seasonNotConfigured}</p>}
      <p>{getContent(locale).arrivalNote}</p>
      {fetched === null ? (
        <section className="card" role="status">
          <p>{ui.availabilityUnavailable}</p>
          <p><Link className="btn" href={routePath("contact", locale)}>{getUi(locale).nav.contact}</Link></p>
        </section>
      ) : (
        <>
          {requested && !initialRange && <p className="form-alert" role="status">{ui.requestedUnavailable}</p>}
          <BookingForm locale={locale} today={today} unavailable={ranges} rules={rules} initialRange={initialRange} />
        </>
      )}
      <p><Link href={routePath("status", locale)}>{ui.checkStatus}</Link></p>
      <p><Link href={routePath("home", locale)}>{ui.backHome}</Link></p>
    </main>
  );
}
