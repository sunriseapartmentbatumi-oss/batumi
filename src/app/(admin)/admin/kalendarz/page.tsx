import { expireStaleHolds } from "@/lib/admin/expire";
import { effectiveStatus } from "@/lib/admin/logic";
import { CalendarView } from "@/components/admin/calendar-view";
import { formatHoldShort, todayInBatumi } from "@/lib/admin/calendar-layout";
import { addDays, monthGrid, parseDaterange, parseMonth, type CalendarItem } from "@/lib/admin/reports";
import { requireAdmin } from "@/lib/admin/session";
import type { ReservationStatus } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m } = await searchParams;
  const today = todayInBatumi();
  const month = parseMonth(m, today);
  const grid = monthGrid(month);
  const start = grid[0][0].date;
  const end = addDays(grid[grid.length - 1][6].date, 1);
  const { db } = await requireAdmin();
  await expireStaleHolds(db);
  const [res, blocks] = await Promise.all([
    db.from("reservations").select("id,reference,status,check_in,check_out,guest_first_name,guest_last_name,adults_count,children_count,hold_expires_at").in("status", ["pending_payment", "confirmed"]).lt("check_in", end).gt("check_out", start),
    db.from("calendar_blocks").select("id,blocked_during,reason"),
  ]);
  const nowDate = new Date();
  const items: CalendarItem[] = [
    ...(res.data ?? []).filter((r) => effectiveStatus(r.status as ReservationStatus, r.hold_expires_at, nowDate) !== "expired").map((r) => {
      const name = `${r.guest_first_name ?? ""} ${r.guest_last_name ?? ""}`.trim();
      return {
        kind: "reservation" as const,
        label: name || r.reference,
        from: r.check_in,
        to: r.check_out,
        status: r.status as ReservationStatus,
        href: `/admin/rezerwacje/${r.id}`,
        guests: r.adults_count + r.children_count,
        holdLabel: r.status === "pending_payment" && r.hold_expires_at ? formatHoldShort(r.hold_expires_at) : undefined,
      };
    }),
    ...(blocks.data ?? []).flatMap((b) => {
      const p = parseDaterange(b.blocked_during);
      return p ? [{ kind: "block" as const, label: b.reason ? `Blokada: ${b.reason}` : "Blokada", from: p.from, to: p.to, href: "/admin/blokady" }] : [];
    }),
  ];
  return <CalendarView month={month} today={today} items={items} />;
}
