import { expireStaleHolds } from "@/lib/admin/expire";
import Link from "next/link";
import { notFound } from "next/navigation";
import { canTransition, effectiveStatus, idSchema } from "@/lib/admin/logic";
import { STATUS_LABELS } from "@/lib/admin/reports";
import { requireAdmin } from "@/lib/admin/session";
import { guestEmailEnabled } from "@/lib/booking/guest-email";
import { formatDateTime } from "@/lib/format-datetime";
import type { ReservationStatus } from "@/types/database";
import { PaymentsSection } from "@/components/admin/payments-section";
import type { ReservationPayment } from "@/types/database";
import { changeStatus, recordPayment, retryConfirmationEmail } from "../actions";

export const dynamic = "force-dynamic";


const messages: Record<string, string> = {
  "confirmation-sent": "Rezerwacja jest potwierdzona. E-mail został przekazany do wysyłki.",
  "confirmation-already-sent": "E-mail potwierdzający został już przekazany do wysyłki.",
  "confirmation-inactive": "Rezerwacja jest potwierdzona. Wysyłka e-maila wymaga konfiguracji nadawcy i bazy.",
  "confirmation-email-error": "Rezerwacja jest potwierdzona. Wysyłka e-maila się nie powiodła. Możesz ponowić próbę.",
  "confirmation-not-recorded": "E-mail przekazano do wysyłki. Sprawdź jego status w Resend przed ponowieniem, ponieważ zapis wysyłki w panelu się nie powiódł.",
  "confirmation-load-error": "Nie udało się odczytać rezerwacji. Spróbuj ponownie.",
  "payment-saved": "Zapisano zmianę płatności.",
  "payment-transition": "Ta zmiana statusu płatności jest niedostępna.",
  "payment-amount": "Podaj kwotę większą od zera (np. 150 lub 150,50).",
  "payment-unavailable": "Płatności wymagają migracji bazy (docs/SETUP.md §6i). Do czasu jej zastosowania akcje są niedostępne.",
  "payment-error": "Nie udało się zapisać płatności. Spróbuj ponownie.",
  transition: "Ta zmiana jest już niedostępna. Sprawdź aktualny status i czas blokady.",
};

export default async function ReservationDetail({ params, searchParams }: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ msg?: string }>;
}) {
  const { id } = await params;
  if (!idSchema.safeParse(id).success) notFound();
  const { db } = await requireAdmin();
  await expireStaleHolds(db);
  const { data: r } = await db.from("reservations").select("*").eq("id", id).maybeSingle();
  if (!r) notFound();
  const status = effectiveStatus(r.status as ReservationStatus, r.hold_expires_at);
  const paymentsReady = r.deposit_status !== undefined && r.balance_status !== undefined;
  const ledger: ReservationPayment[] = paymentsReady
    ? ((await db.from("reservation_payments").select("*").eq("reservation_id", id).order("paid_at", { ascending: true })).data ?? [])
    : [];
  const { msg } = await searchParams;
  const canSendConfirmation = r.confirmation_email_sent_at !== undefined && guestEmailEnabled(process.env);
  const rows: [string, string][] = [
    ["Numer", r.reference],
    ["Status", STATUS_LABELS[status]],
    ["Termin", `${r.check_in} – ${r.check_out} (${r.nights_count} nocy)`],
    ["Osoby", `dorośli: ${r.adults_count}, dzieci: ${r.children_count}`],
    ["Gość", `${r.guest_first_name} ${r.guest_last_name}`],
    ["E-mail", r.guest_email],
    ["Telefon", r.guest_phone],
    ["Wiadomość", r.guest_message ?? "—"],
    ["Zgody (wersje regulaminu / polityki)", `${r.terms_version} / ${r.privacy_version}; zaakceptowano: ${formatDateTime(r.terms_accepted_at)}`],
    ["Blokada terminu do", formatDateTime(r.hold_expires_at)],
    ["Utworzono", formatDateTime(r.created_at)],
    ["Potwierdzono", formatDateTime(r.confirmed_at)],
    ["E-mail potwierdzający", r.confirmation_email_sent_at ? formatDateTime(r.confirmation_email_sent_at) : status === "confirmed" ? (canSendConfirmation ? "Do wysłania" : "Wysyłka nieaktywna") : "—"],
    ["Anulowano", formatDateTime(r.cancelled_at)],
    ["Zakończono", formatDateTime(r.completed_at)],
  ];
  return (
    <main>
      <h1>Rezerwacja {r.reference}</h1>
      {msg && Object.hasOwn(messages, msg) && <p role="status" className="admin-flash">{messages[msg]}</p>}
      <div className="status-actions">
        {(["confirmed", "cancelled", "completed"] as ReservationStatus[]).filter((to) => canTransition(status, to)).map((to) => (
          <form key={to} action={changeStatus} className="inline-form">
            <input type="hidden" name="id" value={r.id} />
            <input type="hidden" name="to" value={to} />
            <button type="submit" className={to === "confirmed" || to === "completed" ? "btn btn-submit" : "btn btn-danger"}>{to === "confirmed" ? "Potwierdź" : to === "cancelled" ? "Anuluj" : "Zakończ"}</button>
          </form>
        ))}
      {status === "confirmed" && canSendConfirmation && !r.confirmation_email_sent_at && msg !== "confirmation-not-recorded" && (
        <form action={retryConfirmationEmail} className="inline-form">
          <input type="hidden" name="id" value={r.id} />
          <button type="submit" className="btn btn-submit">Wyślij e-mail potwierdzający</button>
        </form>
      )}
      </div>
      <dl className="card detail-list">
        {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{k === "Status" ? <span className={`badge badge-${status}`}>{v}</span> : v}</dd></div>))}
      </dl>
      <PaymentsSection r={r} ledger={ledger} paymentsReady={paymentsReady} action={recordPayment} />
      <p>Cena i opłaty: [DO POTWIERDZENIA]. Historia zmian statusu i notatki nie są jeszcze zapisywane (wymagałyby migracji).</p>
      <p><Link href="/admin/rezerwacje">← Lista rezerwacji</Link></p>
    </main>
  );
}
