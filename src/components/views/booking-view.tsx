import Link from "next/link";
import { serverClient } from "@/lib/booking/server";
import type { DateRange } from "@/lib/booking/availability";
import { BookingForm } from "@/app/(pl)/rezerwacja/form";
import { showUnavailableRanges } from "@/lib/booking/visibility";
import { getUi, routePath, type Locale } from "@/lib/i18n";

async function unavailable(): Promise<DateRange[]> {
  const db = serverClient();
  if (!db) return [];
  const { data } = await db.rpc("get_unavailable_ranges");
  return (data as DateRange[] | null) ?? [];
}

export async function BookingView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).booking;
  const showTaken = showUnavailableRanges();
  const ranges = showTaken ? (await unavailable()).sort((a, b) => a.check_in.localeCompare(b.check_in)) : [];
  return (
    <main className="page">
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
      <BookingForm locale={locale} />
      <p><Link href={routePath("status", locale)}>{ui.checkStatus}</Link></p>
      <p><Link href={routePath("home", locale)}>{ui.backHome}</Link></p>
    </main>
  );
}
