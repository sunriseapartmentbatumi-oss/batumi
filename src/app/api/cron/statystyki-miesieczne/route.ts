import { NextResponse } from "next/server";
import { buildMonthlyStatsEmail, computeMonthStats, isLastDayOfMonth, monthBounds, tbilisiDate, tbilisiInstant } from "@/lib/booking/admin-reports";
import { isCronAuthorized } from "@/lib/booking/reminder";
import { notifyByEmail, serverClient } from "@/lib/booking/server";
import { recordEvent } from "@/lib/events";

export const dynamic = "force-dynamic";

// Schedule „0 18 28-31 * *” (UTC = 22:00 w Batumi) uruchamia się 28–31., a mail idzie tylko w ostatnim dniu miesiąca
// (czas Asia/Tbilisi). Duplikaty: znacznik w app_events (month) + Idempotency-Key Resend. Poza Production pomijane.
export async function GET(req: Request) {
  if (!isCronAuthorized(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const scheduled = (req.headers.get("user-agent") ?? "").startsWith("vercel-cron");
  if (scheduled && process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({ skipped: "non_production_schedule" });
  }
  const now = new Date();
  const force = new URL(req.url).searchParams.get("force") === "1" && !scheduled;
  if (!force && !isLastDayOfMonth(now)) return NextResponse.json({ skipped: "not_last_day" });
  const db = serverClient();
  if (!db) return NextResponse.json({ error: "config" }, { status: 500 });
  try {
    const month = tbilisiDate(now).slice(0, 7);
    const { start, end } = monthBounds(month);
    const done = await db.from("app_events").select("id").eq("kind", "cron_monthly_stats").eq("detail->>month", month).limit(1);
    if (!done.error && (done.data?.length ?? 0) > 0) return NextResponse.json({ skipped: "already_sent", month });

    const [created, stays] = await Promise.all([
      db.from("reservations").select("status").gte("created_at", tbilisiInstant(start)).lt("created_at", tbilisiInstant(end)),
      db.from("reservations").select("status, check_in, check_out").in("status", ["confirmed", "completed"]).lt("check_in", end).gt("check_out", start),
    ]);
    if (created.error || stays.error) {
      const code = created.error?.code ?? stays.error?.code ?? null;
      console.error("[cron-error]", JSON.stringify({ operation: "monthly_stats", code }));
      await recordEvent("admin_action_error", "cron.monthly_stats", { code });
      return NextResponse.json({ error: "failed" }, { status: 500 });
    }
    const stats = computeMonthStats(month, created.data ?? [], stays.data ?? []);
    const mail = buildMonthlyStatsEmail(stats);
    const result = await notifyByEmail(mail.subject, mail.text, { idempotencyKey: `monthly-stats/${month}` });
    if (result.sent) await recordEvent("cron_monthly_stats", "monthly_stats", { month, sent: true, inquiries: stats.inquiries, occupancyPercent: stats.occupancyPercent });
    else await recordEvent("email_error", "cron.monthly_stats", { reason: result.reason });
    return NextResponse.json({ month, sent: result.sent, reason: result.reason });
  } catch (e) {
    console.error("[cron-error]", JSON.stringify({ operation: "monthly_stats", message: e instanceof Error ? e.message : String(e) }));
    await recordEvent("admin_action_error", "cron.monthly_stats", {});
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
