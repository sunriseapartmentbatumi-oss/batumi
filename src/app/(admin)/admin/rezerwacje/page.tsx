import { expireStaleHolds } from "@/lib/admin/expire";
import { effectiveStatus } from "@/lib/admin/logic";
import Link from "next/link";
import { redirect } from "next/navigation";
import { applyReservationFilters } from "@/lib/admin/query";
import { formatHoldShort, todayInBatumi } from "@/lib/admin/calendar-layout";
import { parseFilters, STATUS_LABELS } from "@/lib/admin/reports";
import { clampPage, listHref, pageCount, pageRange, parsePage, resolveScope, STATUS_ICONS, withActiveWindow } from "@/lib/admin/res-list";
import { requireAdmin } from "@/lib/admin/session";
import { paymentBadge } from "@/lib/payments/status";
import type { Reservation, ReservationStatus } from "@/types/database";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  saved: "Zapisano.",
  invalid: "Niepoprawne dane.",
  transition: "Ta zmiana statusu nie jest dozwolona.",
  error: "Błąd zapisu (np. termin koliduje z inną rezerwacją).",
};

type Sp = { status?: string; from?: string; to?: string; q?: string; msg?: string; page?: string };

export default async function ReservationsPage({ searchParams }: { searchParams: Promise<Sp> }) {
  const sp = await searchParams;
  const statuses = Object.keys(STATUS_LABELS);
  const scope = resolveScope(sp.status, statuses);
  const f = parseFilters({ ...sp, status: scope });
  const today = todayInBatumi();
  const effective = withActiveWindow(f, today);
  const { db } = await requireAdmin();
  await expireStaleHolds(db);
  const page = parsePage(sp.page);
  const [lo, hi] = pageRange(page);
  const baseColumns = "id,reference,status,check_in,check_out,nights_count,adults_count,children_count,guest_first_name,guest_last_name,hold_expires_at";
  const runQuery = (columns: string) => {
    const base = applyReservationFilters(db.from("reservations").select(columns, { count: "exact" }), effective);
    return (scope === "active" ? base.order("check_in", { ascending: true }) : base.order("created_at", { ascending: false })).range(lo, hi);
  };
  // Przed migracją płatności kolumn nie ma w bazie – wtedy lista działa bez plakietki.
  let result = await runQuery(`${baseColumns},deposit_status,balance_status`);
  if (result.error) result = await runQuery(baseColumns);
  const { data: rows, count } = result;
  const data = rows as unknown as (Pick<Reservation, "id" | "reference" | "status" | "check_in" | "check_out" | "nights_count" | "adults_count" | "children_count" | "guest_first_name" | "guest_last_name" | "hold_expires_at" | "deposit_status" | "balance_status">)[] | null;
  const total = count ?? 0;
  const pages = pageCount(total);
  if (total > 0 && page > pages) redirect(listHref({ status: scope, from: sp.from, to: sp.to, q: sp.q }, clampPage(page, total)));
  const params = { status: scope, from: f.from, to: f.to, q: f.q };
  const exportQs = new URLSearchParams(Object.entries(params).filter(([, v]) => v) as [string, string][]).toString();
  return (
    <main>
      <h1>Rezerwacje</h1>
      {sp.msg && messages[sp.msg] && <p role="status" className="admin-flash">{messages[sp.msg]}</p>}
      <form method="get" className="card admin-filters">
        <label className="field field-wide"><span className="field-label">Szukaj (numer, imię, nazwisko, e-mail)</span><input type="search" name="q" defaultValue={f.q ?? ""} /></label>
        <label className="field"><span className="field-label">Widok</span>
          <select name="status" defaultValue={scope}>
            <option value="active">Aktywne (oczekujące i potwierdzone)</option>
            <option value="all">Wszystkie</option>
            {(Object.keys(STATUS_LABELS) as ReservationStatus[]).map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
          </select>
        </label>
        <label className="field"><span className="field-label">Pobyt od</span><input type="date" name="from" defaultValue={f.from ?? ""} /></label>
        <label className="field"><span className="field-label">Pobyt do</span><input type="date" name="to" defaultValue={f.to ?? ""} /></label>
        <div className="admin-actions field-wide"><button type="submit" className="btn btn-submit">Filtruj</button> <Link href="/admin/rezerwacje">Wyczyść</Link> <a href={`/admin/rezerwacje/export?${exportQs}`}>Pobierz CSV (cały wynik filtra)</a></div>
      </form>
      <p className="res-count" role="status">Wyniki: <strong>{total}</strong> · strona {Math.min(page, pages)} z {pages}{scope === "active" && !f.from ? " · pobyty niezakończone, od najbliższego przyjazdu" : ""}</p>
      {(data ?? []).length === 0 ? <p className="admin-empty">Brak rezerwacji.</p> : (
        <ul className="res-list res-compact">
          {(data ?? []).map((r) => {
            const st = effectiveStatus(r.status as ReservationStatus, r.hold_expires_at);
            const decide = st === "pending_payment";
            return (
              <li key={r.id} className={`card res-row${decide ? " res-needs-decision" : ""}`}>
                <Link className="res-ref" href={`/admin/rezerwacje/${r.id}`}>{r.reference}</Link>
                <span className={`badge badge-${st}`}>{STATUS_ICONS[st]} {STATUS_LABELS[st]}{decide && r.hold_expires_at ? ` do ${formatHoldShort(r.hold_expires_at)}` : ""}{st === "expired" && r.hold_expires_at ? ` (hold minął ${formatHoldShort(r.hold_expires_at)})` : ""}</span>
                <span className="res-dates">{r.check_in} → {r.check_out} <span className="res-nights">({r.nights_count} n.)</span></span>
                <span className="res-guest">{r.guest_first_name} {r.guest_last_name}</span>
                <span className="res-pax">{r.adults_count + r.children_count} os.</span>
                {paymentBadge(r) && <span className="badge badge-payment">{paymentBadge(r)}</span>}
              </li>
            );
          })}
        </ul>
      )}
      {pages > 1 && (
        <nav className="res-pager" aria-label="Paginacja rezerwacji">
          {page > 1 ? <Link className="btn" href={listHref(params, page - 1)} rel="prev">‹ Poprzednia</Link> : <span className="btn res-pager-off" aria-disabled="true">‹ Poprzednia</span>}
          <span>Strona {page} z {pages}</span>
          {page < pages ? <Link className="btn" href={listHref(params, page + 1)} rel="next">Następna ›</Link> : <span className="btn res-pager-off" aria-disabled="true">Następna ›</span>}
        </nav>
      )}
    </main>
  );
}
