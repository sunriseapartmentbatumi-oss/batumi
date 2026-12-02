import Link from "next/link";
import { applyReservationFilters } from "@/lib/admin/query";
import { parseFilters, STATUS_LABELS } from "@/lib/admin/reports";
import { requireAdmin } from "@/lib/admin/session";
import type { ReservationStatus } from "@/types/database";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  saved: "Zapisano.",
  invalid: "Niepoprawne dane.",
  transition: "Ta zmiana statusu nie jest dozwolona.",
  error: "Błąd zapisu (np. termin koliduje z inną rezerwacją).",
};

export default async function ReservationsPage({ searchParams }: { searchParams: Promise<{ status?: string; from?: string; to?: string; q?: string; msg?: string }> }) {
  const sp = await searchParams;
  const f = parseFilters(sp);
  const { db } = await requireAdmin();
  await db.rpc("expire_stale_reservations").then(() => null, () => null);
  const { data } = await applyReservationFilters(db.from("reservations").select("id,reference,status,check_in,check_out,nights_count,adults_count,children_count,guest_first_name,guest_last_name,guest_email").order("created_at", { ascending: false }).limit(200), f);
  const exportQs = new URLSearchParams(Object.entries(f).filter(([, v]) => v) as [string, string][]).toString();
  return (
    <main>
      <h1>Rezerwacje</h1>
      {sp.msg && messages[sp.msg] && <p role="status" className="admin-flash">{messages[sp.msg]}</p>}
      <form method="get" className="card admin-filters">
        <label className="field field-wide"><span className="field-label">Szukaj (numer, imię, nazwisko, e-mail)</span><input type="search" name="q" defaultValue={f.q ?? ""} /></label>
        <label className="field"><span className="field-label">Status</span>
          <select name="status" defaultValue={f.status ?? ""}>
            <option value="">Wszystkie</option>
            {(Object.keys(STATUS_LABELS) as ReservationStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </label>
        <label className="field"><span className="field-label">Pobyt od</span><input type="date" name="from" defaultValue={f.from ?? ""} /></label>
        <label className="field"><span className="field-label">Pobyt do</span><input type="date" name="to" defaultValue={f.to ?? ""} /></label>
        <div className="admin-actions field-wide"><button type="submit" className="btn btn-submit">Filtruj</button> <Link href="/admin/rezerwacje">Wyczyść</Link> <a href={`/admin/rezerwacje/export${exportQs ? `?${exportQs}` : ""}`}>Pobierz CSV</a></div>
      </form>
      {(data ?? []).length === 0 ? <p className="admin-empty">Brak rezerwacji.</p> : (
        <ul className="res-list">
          {(data ?? []).map((r) => (
            <li key={r.id} className="card res-item">
              <Link className="res-ref" href={`/admin/rezerwacje/${r.id}`}>{r.reference}</Link>
              <span className={`badge badge-${r.status}`}>{STATUS_LABELS[r.status as ReservationStatus]}</span>
              <span className="res-dates">{r.check_in} → {r.check_out} ({r.nights_count} nocy)</span>
              <span className="res-guest">{r.guest_first_name} {r.guest_last_name}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
