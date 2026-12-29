import { NextResponse } from "next/server";
import { serverClient } from "@/lib/booking/server";
import { loadBookingRules } from "@/lib/booking/rules-server";
import { batumiDate, classifyUnavailableRanges, isIsoDate } from "@/lib/stay-calendar";
import type { DateRange } from "@/lib/booking/availability";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

function dateRanges(data: unknown): DateRange[] | null {
  if (!Array.isArray(data)) return null;
  const ranges: DateRange[] = [];
  for (const row of data) {
    if (!row || !isIsoDate(row.check_in) || !isIsoDate(row.check_out) || row.check_in >= row.check_out) return null;
    // Explicit projection; never expose references, identities, or contact details.
    ranges.push({ check_in: row.check_in, check_out: row.check_out });
  }
  return ranges;
}

export async function GET() {
  const db = serverClient();
  if (!db) return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
  try {
    const [{ data, error }, rules] = await Promise.all([db.rpc("get_unavailable_ranges"), loadBookingRules(db)]);
    const occupied = !error ? dateRanges(data) : null;
    if (!occupied) return NextResponse.json({ error: "unavailable" }, { status: 503, headers });

    // Server-only read of dates for active provisional holds; the existing RPC
    // remains the source of all blocked dates. No migration or policy change.
    const today = batumiDate();
    let pending: DateRange[] | null = null;
    try {
      const result = await db.from("reservations")
        .select("check_in,check_out")
        .eq("status", "pending_payment")
        .gt("hold_expires_at", new Date().toISOString())
        .gt("check_out", today);
      if (!result.error) pending = dateRanges(result.data);
    } catch { /* On failure keep every RPC range blocked. */ }

    return NextResponse.json({
      today,
      ranges: classifyUnavailableRanges(occupied, pending ?? []),
      rules,
      statusDetailsAvailable: pending !== null,
    }, { headers });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
  }
}
