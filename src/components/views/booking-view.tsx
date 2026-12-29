import Link from "next/link";
import { serverClient } from "@/lib/booking/server";
import type { DateRange } from "@/lib/booking/availability";
import { BookingForm } from "@/app/(pl)/rezerwacja/form";
import { showUnavailableRanges } from "@/lib/booking/visibility";
import { loadBookingRules } from "@/lib/booking/rules-server";
import { DEFAULT_RULES } from "@/lib/booking/rules";
import { batumiDate, canSelectStay, type StaySelection } from "@/lib/stay-calendar";
import { getContent, getUi, routePath, type Locale } from "@/lib/i18n";

async function unavailable(): Promise<DateRange[] | null> {
  const db = serverClient();
  if (!db) return null;
  const { data, error } = await db.rpc("get_unavailable_ranges");
  return !error && Array.isArray(data) ? data as DateRange[] : null;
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
  const initialRange = fetched && requested && canSelectStay(requested.checkIn, requested.checkOut, { today, ranges, rules }) ? requested : undefined;
  return (
    <main className="page page-booking">
      <h1>{ui.title}</h1>
      {showTaken && (
      <section>
        <h2>{ui.taken}</h2>
        {ranges.length === 0 ? (
          <p>{ui.noneTaken}</p>
        ) : (
          <ul>
            {ranges.map((r) => (
              <li key={r.check_in + r.check_out}>{r.check_in} – {r.check_out}</li>
            ))}
          </ul>
        )}
      </section>
      )}
      <p>{ui.notConfirmed}</p>
      <p>{getContent(locale).arrivalNote}</p>
      <BookingForm locale={locale} today={today} unavailable={ranges} rules={rules} initialRange={initialRange} />
      <p><Link href={routePath("status", locale)}>{ui.checkStatus}</Link></p>
      <p><Link href={routePath("home", locale)}>{ui.backHome}</Link></p>
    </main>
  );
}
