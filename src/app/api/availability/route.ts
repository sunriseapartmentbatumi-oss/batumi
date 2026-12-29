import { NextResponse } from "next/server";
import { serverClient } from "@/lib/booking/server";
import { loadBookingRules } from "@/lib/booking/rules-server";
import { batumiDate, isIsoDate } from "@/lib/stay-calendar";
import type { DateRange } from "@/lib/booking/availability";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };
export async function GET() {
  const db = serverClient();
  if (!db) return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
  try {
    const [{ data, error }, rules] = await Promise.all([db.rpc("get_unavailable_ranges"), loadBookingRules(db)]);
    if (error || !Array.isArray(data)) return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
    // Dates only; never expose references, identities, or contact details.
    const ranges: DateRange[] = data.map(r => ({ check_in: r.check_in, check_out: r.check_out }));
    if (!ranges.every(r => isIsoDate(r.check_in) && isIsoDate(r.check_out) && r.check_in < r.check_out)) {
      return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
    }
    return NextResponse.json({ today: batumiDate(), ranges, rules }, { headers });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503, headers });
  }
}
