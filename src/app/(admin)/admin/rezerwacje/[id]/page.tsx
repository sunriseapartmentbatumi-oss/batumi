import Link from "next/link";
import { notFound } from "next/navigation";
import { canTransition, idSchema } from "@/lib/admin/logic";
import { STATUS_LABELS } from "@/lib/admin/reports";
import { requireAdmin } from "@/lib/admin/session";
import { guestEmailEnabled } from "@/lib/booking/guest-email";
import { formatHold } from "@/lib/booking/status";
import type { ReservationStatus } from "@/types/database";
import { canPaymentTransition, PART_LABELS, PAYMENT_STATUS_LABELS, type PaymentPart } from "@/lib/payments/status";
import type { PaymentStatus, ReservationPayment } from "@/types/database";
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
  await db.rpc("expire_stale_reservations").then(() => null, () => null);
  const { data: r } = await db.from("reservations").select("*").eq("id", id).maybeSingle();
  if (!r) notFound();
  const status = r.status as ReservationStatus;
  const paymentsReady = r.deposit_status !== undefined && r.balance_status !== undefined;
  const ledger: ReservationPayment[] = paymentsReady
    ? ((await db.from("reservation_payments").select("*").eq("reservation_id", id).order("paid_at", { ascending: true })).data ?? [])
    : [];
  const money = (minor: number | null | undefined) => (minor == null ? "—" : `${(minor / 100).toFixed(2)} ${r.currency}`);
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
    ["Zgody (wersje regulaminu / polityki)", `${r.terms_version} / ${r.privacy_version}; zaakceptowano: ${r.terms_accepted_at}`],
    ["Blokada terminu do", r.hold_expires_at ? formatHold(r.hold_expires_at) : "—"],
    ["Utworzono", r.created_at],
    ["Potwierdzono", r.confirmed_at ?? "—"],
    ["E-mail potwierdzający", r.confirmation_email_sent_at ? formatHold(r.confirmation_email_sent_at) : status === "confirmed" ? (canSendConfirmation ? "Do wysłania" : "Wysyłka nieaktywna") : "—"],
    ["Anulowano", r.cancelled_at ?? "—"],
    ["Zakończono", r.completed_at ?? "—"],
  ];
  return (
    <main>
      <h1>Rezerwacja {r.reference}</h1>
      {msg && Object.hasOwn(messages, msg) && <p role="status" className="admin-flash">{messages[msg]}</p>}
      <dl className="card detail-list">
        {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{k === "Status" ? <span className={`badge badge-${status}`}>{v}</span> : v}</dd></div>))}
      </dl>
      <section className="card" aria-labelledby="payments-h">
        <h2 id="payments-h">Płatności</h2>
        {!paymentsReady ? <p>Moduł płatności nieaktywny: brak migracji <code>20261208120000_reservation_payments</code>.</p> : (
          <>
            <dl className="detail-list">
              {(["deposit", "balance"] as PaymentPart[]).map((part) => {
                const st = (part === "deposit" ? r.deposit_status : r.balance_status) as PaymentStatus;
                const due = part === "deposit" ? r.deposit_due_at : r.balance_due_at;
                const paidAt = part === "deposit" ? r.deposit_paid_at : r.balance_paid_at;
                const amt = part === "deposit" ? r.deposit_amount_minor : r.balance_amount_minor;
                return (
                  <div key={part}>
                    <dt>{PART_LABELS[part]}</dt>
                    <dd>{PAYMENT_STATUS_LABELS[st]} · kwota: {money(amt)} · termin: {due ? formatHold(due) : "—"} · wpłata: {paidAt ? formatHold(paidAt) : "—"}</dd>
                  </div>
                );
              })}
            </dl>
            {(["deposit", "balance"] as PaymentPart[]).map((part) => {
              const st = (part === "deposit" ? r.deposit_status : r.balance_status) as PaymentStatus;
              const actions = (["paid", "refunded"] as const).filter((to) => canPaymentTransition(st, to));
              return actions.map((to) => (
                <form key={`${part}-${to}`} action={recordPayment} className="inline-form payment-form">
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="part" value={part} />
                  <input type="hidden" name="to" value={to} />
                  <strong>{to === "paid" ? (part === "deposit" ? "Oznacz zaliczkę jako wpłaconą" : "Oznacz całość jako wpłaconą") : `Zwrot: ${PART_LABELS[part].toLowerCase()}`}</strong>
                  <label>Kwota ({r.currency})<input name="amount" inputMode="decimal" required /></label>
                  <label>Data<input name="paidAt" type="date" /></label>
                  <label>Metoda<input name="method" maxLength={100} /></label>
                  <label>Notatka (bez danych wrażliwych)<input name="note" maxLength={500} /></label>
                  <button type="submit" className="btn btn-submit">Zapisz</button>
                </form>
              ));
            })}
            {ledger.length > 0 && (
              <ul>{ledger.map((p) => <li key={p.id}>{p.paid_at.slice(0, 10)} · {PART_LABELS[p.part]} · {p.direction === "refund" ? "zwrot" : "wpłata"} {money(p.amount_minor)}{p.method ? ` · ${p.method}` : ""}</li>)}</ul>
            )}
          </>
        )}
      </section>
      <p>Cena i opłaty: [DO POTWIERDZENIA]. Historia zmian statusu i notatki nie są jeszcze zapisywane (wymagałyby migracji).</p>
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
      <p><Link href="/admin/rezerwacje">← Lista rezerwacji</Link></p>
    </main>
  );
}
