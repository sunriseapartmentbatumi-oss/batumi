import { siteUrl } from "@/lib/site-url";
import { NextResponse } from "next/server";
import { guestEmailEnabled } from "@/lib/booking/guest-email";
import { isCronAuthorized, parseHostAlertDays, parseReminderDays, runHostAlerts, runReminders } from "@/lib/booking/reminder";
import { notifyByEmail, sendGuestEmail, serverClient } from "@/lib/booking/server";
import { recordEvent } from "@/lib/events";
import { notifyOwnerBySms } from "@/lib/booking/owner-sms";

export const dynamic = "force-dynamic";

// Vercel Schedules (ścieżka + GET) wysyłają Authorization: Bearer $CRON_SECRET, user-agent vercel-cron/1.0.
// Automatyczne uruchomienie poza Production (Preview/staging) jest pomijane, by nie wysyłać realnych wiadomości;
// ręczne wywołanie z Bearerem (bez user-agenta vercel-cron) działa wszędzie.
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
    const base = siteUrl();
    const guest = guestEmailEnabled(process.env)
      ? await runReminders(db, sendGuestEmail, {
          now,
          days: parseReminderDays(process.env.REMINDER_DAYS_BEFORE),
          statusUrl: base ? `${base}/rezerwacja/status` : null,
        })
      : { skipped: "guest_email_disabled" };
    // Brak migracji (kolumna host_alert_sent_at) nie może zablokować wyniku przypomnień dla gości.
    const host = await runHostAlerts(
      db,
      async (m) => {
        const email = await notifyByEmail(m.subject, m.text);
        const sms = await notifyOwnerBySms(m.sms);
        return email.sent || sms?.sent === true;
      },
      { now, days: parseHostAlertDays(process.env.HOST_ALERT_DAYS_BEFORE) },
    ).catch((e: unknown) => {
      console.error("[cron-error]", JSON.stringify({ operation: "host_alerts", message: e instanceof Error ? e.message : String(e) }));
      return { error: "failed" };
    });
    await recordEvent("cron_reminders", "reminders", { guest, host });
    return NextResponse.json({ guest, host });
  } catch (e) {
    console.error("[cron-error]", JSON.stringify({ operation: "reminders", message: e instanceof Error ? e.message : String(e) }));
    await recordEvent("admin_action_error", "cron.reminders", {});
    return NextResponse.json({ error: "failed" }, { status: 500 });
  }
}
