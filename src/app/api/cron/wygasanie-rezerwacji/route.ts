import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/booking/reminder";
import { serverClient } from "@/lib/booking/server";
import { recordEvent } from "@/lib/events";

export const dynamic = "force-dynamic";

// Vercel Schedules (GET) wysyłają Authorization: Bearer $CRON_SECRET. Uzupełnienie leniwego wygasania (D063):
// pending_payment po hold_expires_at → expired. Bez maili do gości. Poza Production pomijane (jak przypomnienia).
export async function GET(req: Request) {
  if (!isCronAuthorized(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const scheduled = (req.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (scheduled && process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ skipped: "non_production_schedule" });
  }
  const db = serverClient();
  if (!db) return NextResponse.json({ error: "config" }, { status: 500 });
  try {
    const { data, error } = await db.rpc("expire_stale_reservations");
    if (error) {
      console.error("[cron-error]", JSON.stringify({ operation: "expire_stale_reservations", code: error.code ?? null }));
      await recordEvent("admin_action_error", "cron.expire", { code: error.code ?? null });
      return NextResponse.json({ error: "failed" }, { status: 500 });
    }
    const expired = typeof data === "number" ? data : 0;
    await recordEvent("cron_expire", "expire", { expired });
    return NextResponse.json({ expired });
  } catch (e) {
    console.error("[cron-error]", JSON.stringify({ operation: "expire", message: e instanceof Error ? e.message : String(e) }));
    await recordEvent("admin_action_error", "cron.expire", {});
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
