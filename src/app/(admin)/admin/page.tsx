import { expireStaleHolds } from "@/lib/admin/expire";
import { effectiveStatus } from "@/lib/admin/logic";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/session";
import { addDays, countByStatus, STATUS_LABELS } from "@/lib/admin/reports";
import type { ReservationStatus } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function AdminHome() {
  const { db, email } = await requireAdmin();
  await expireStaleHolds(db);
  const today = new Date().toISOString().slice(0, 10);
  const horizon = addDays(today, 14);
  const [all, arrivals, departures] = await Promise.all([
    db.from("reservations").select("status,hold_expires_at").limit(5000),
    db.from("reservations").select("id,reference,status,check_in,guest_last_name,hold_expires_at").in("status", ["pending_payment", "confirmed"]).gte("check_in", today).lte("check_in", horizon).order("check_in"),
    db.from("reservations").select("id,reference,status,check_out,guest_last_name,hold_expires_at").in("status", ["pending_payment", "confirmed"]).gte("check_out", today).lte("check_out", horizon).order("check_out"),
  ]);
  const nowDate = new Date();
  const live = <T extends { status: string; hold_expires_at?: string | null }>(rows: T[] | null) => (rows ?? []).filter((r) => effectiveStatus(r.status as ReservationStatus, r.hold_expires_at, nowDate) !== "expired");
  const counts = countByStatus(all.data ?? [], nowDate);
  return (
    <main>
      <h1>Panel administracyjny</h1>
      <p className="admin-sub">Zalogowano: {email}</p>
      <section aria-labelledby="counts">
        <h2 id="counts">Rezerwacje wg statusu</h2>
        <ul className="stat-grid">
          {(Object.keys(STATUS_LABELS) as ReservationStatus[]).map((s) => (
            <li key={s}><Link className="stat-card card" href={`/admin/rezerwacje?status=${s}`}><strong>{counts[s]}</strong><span>{STATUS_LABELS[s]}</span></Link></li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="arr">
        <h2 id="arr">Najbliższe przyjazdy (14 dni)</h2>
        {live(arrivals.data).length === 0 ? <p className="admin-empty">Brak.</p> : (
          <ul className="admin-list card">{live(arrivals.data).map((r) => <li key={r.id}><Link href={`/admin/rezerwacje/${r.id}`}>{r.check_in} – {r.reference} ({r.guest_last_name}, {STATUS_LABELS[r.status as ReservationStatus]})</Link></li>)}</ul>
        )}
      </section>
      <section aria-labelledby="dep">
        <h2 id="dep">Najbliższe wyjazdy (14 dni)</h2>
        {live(departures.data).length === 0 ? <p className="admin-empty">Brak.</p> : (
          <ul className="admin-list card">{live(departures.data).map((r) => <li key={r.id}><Link href={`/admin/rezerwacje/${r.id}`}>{r.check_out} – {r.reference} ({r.guest_last_name}, {STATUS_LABELS[r.status as ReservationStatus]})</Link></li>)}</ul>
        )}
      </section>
      <ul className="quick-links">
        <li><Link href="/admin/rezerwacje">Wszystkie rezerwacje</Link></li>
        <li><Link href="/admin/kalendarz">Kalendarz</Link></li>
        <li><Link href="/admin/blokady">Blokady terminów</Link></li>
        <li><Link href="/admin/apartament">Dane apartamentu i udogodnienia</Link></li>
      </ul>
    </main>
  );
}
