import { NextResponse } from "next/server";
import { buildPendingDigestEmail, tbilisiDate, type PendingRow } from "@/lib/booking/admin-reports";
import { isCronAuthorized } from "@/lib/booking/reminder";
import { notifyByEmail, serverClient } from "@/lib/booking/server";
import { recordEvent } from "@/lib/events";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

// Raz dziennie (22:00 UTC = 02:00 w Batumi): jeśli są pending_payment z nieupłyniętym holdem, mail do administratora.
// Brak oczekujących = brak maila. Poza Production automatyczne wywołanie jest pomijane.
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
    const now = new Date();
    const { data, error } = await db
      .from("reservations")
      .select("id, reference, check_in, check_out, hold_expires_at")
      .eq("status", "pending_payment")
      .gt("hold_expires_at", now.toISOString())
      .order("hold_expires_at", { ascending: true });
    if (error) {
      console.error("[cron-error]", JSON.stringify({ operation: "pending_digest", code: error.code ?? null }));
      await recordEvent("admin_action_error", "cron.pending_digest", { code: error.code ?? null });
      return NextResponse.json({ error: "failed" }, { status: 500 });
    }
    const rows = (data ?? []) as PendingRow[];
    if (rows.length === 0) {
      await recordEvent("cron_pending_digest", "pending_digest", { pending: 0, sent: false });
      return NextResponse.json({ pending: 0, sent: false });
    }
    const mail = buildPendingDigestEmail(rows, siteUrl());
    const result = await notifyByEmail(mail.subject, mail.text, { idempotencyKey: `pending-digest/${tbilisiDate(now)}` });
    if (result.sent) await recordEvent("cron_pending_digest", "pending_digest", { pending: rows.length, sent: true });
    else await recordEvent("email_error", "cron.pending_digest", { reason: result.reason });
    return NextResponse.json({ pending: rows.length, sent: result.sent, reason: result.reason });
  } catch (e) {
    console.error("[cron-error]", JSON.stringify({ operation: "pending_digest", message: e instanceof Error ? e.message : String(e) }));
    await recordEvent("admin_action_error", "cron.pending_digest", {});
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
