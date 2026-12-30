import { formatMoney } from "@/lib/currency";
import { formatDate, formatDateTime } from "@/lib/format-datetime";
import { availableOps, paymentTotals, PART_LABELS, PAYMENT_STATUS_LABELS, type PaymentPart } from "@/lib/payments/status";
import type { PaymentStatus, Reservation, ReservationPayment } from "@/types/database";

const PAY_ICON: Record<PaymentStatus, string> = { not_required: "–", pending: "◔", paid: "✓", refunded: "↩", failed: "✕" };

export function PaymentsSection({ r, ledger, paymentsReady, action }: {
  r: Reservation;
  ledger: ReservationPayment[];
  paymentsReady: boolean;
  action: (formData: FormData) => void | Promise<void>;
}) {
  const money = (minor: number | null | undefined) => formatMoney(minor, r.currency);
  const ops = paymentsReady ? availableOps({ deposit_status: r.deposit_status as PaymentStatus, balance_status: r.balance_status as PaymentStatus }) : [];
  const priceKnown = r.total_amount_minor != null && r.total_amount_minor > 0;
  const totals = paymentTotals(ledger, priceKnown ? r.total_amount_minor : null);
  const today = new Date().toISOString().slice(0, 10);
  const recordPayment = action;
  return (
      <section className="card pay-section" aria-labelledby="payments-h">
        <h2 id="payments-h">Płatności</h2>
        {!paymentsReady ? <p>Moduł płatności nieaktywny: brak migracji <code>20261208120000_reservation_payments</code>.</p> : (
          <>
            <div className="pay-cards">
              {(["deposit", "balance"] as PaymentPart[]).map((part) => {
                const st = (part === "deposit" ? r.deposit_status : r.balance_status) as PaymentStatus;
                const due = part === "deposit" ? r.deposit_due_at : r.balance_due_at;
                const paidAt = part === "deposit" ? r.deposit_paid_at : r.balance_paid_at;
                const amt = part === "deposit" ? r.deposit_amount_minor : r.balance_amount_minor;
                return (
                  <article key={part} className="pay-card">
                    <header><h3>{PART_LABELS[part]}</h3><span className={`badge badge-pay-${st}`}><span aria-hidden="true">{PAY_ICON[st]} </span>{PAYMENT_STATUS_LABELS[st]}</span></header>
                    <dl>
                      <div><dt>Kwota</dt><dd>{money(amt)}</dd></div>
                      <div><dt>Termin</dt><dd>{formatDateTime(due)}</dd></div>
                      <div><dt>Data wpłaty</dt><dd>{formatDate(paidAt)}</dd></div>
                    </dl>
                  </article>
                );
              })}
            </div>
            <p className="pay-totals">
              Całość rezerwacji: <strong>{priceKnown ? money(r.total_amount_minor) : "— (cena do ustalenia)"}</strong> · Wpłacono: <strong>{money(totals.paid)}</strong>
              {priceKnown && totals.remaining != null && <> · Pozostało: <strong>{money(totals.remaining)}</strong></>}
            </p>
            {ops.length > 0 ? (
              <details className="pay-form-wrap" open={ops.some((o) => o.to === "paid")}>
                <summary>Zapisz wpłatę lub zwrot</summary>
                <form action={recordPayment} className="pay-form">
                  <input type="hidden" name="id" value={r.id} />
                  <fieldset className="pay-seg">
                    <legend>Operacja</legend>
                    {ops.map((o, i) => (
                      <label key={o.value}><input type="radio" name="op" value={o.value} defaultChecked={i === 0} required /><span>{o.label}</span></label>
                    ))}
                  </fieldset>
                  <div className="pay-grid">
                    <label>Kwota ({r.currency})<input name="amount" inputMode="decimal" required placeholder="np. 150,50" /></label>
                    <label>Data<input name="paidAt" type="date" defaultValue={today} /></label>
                    <label>Metoda<input name="method" list="pay-methods" maxLength={100} placeholder="np. przelew" /></label>
                    <label>Notatka (bez danych wrażliwych)<input name="note" maxLength={500} /></label>
                  </div>
                  <datalist id="pay-methods"><option value="przelew" /><option value="gotówka" /><option value="karta" /><option value="inne" /></datalist>
                  <button type="submit" className="btn btn-submit">Zapisz wpłatę</button>
                </form>
              </details>
            ) : <p className="field-hint">Brak operacji do wykonania dla obecnych statusów.</p>}
            <h3>Historia wpłat</h3>
            {ledger.length === 0 ? <p className="field-hint">Brak zapisanych wpłat.</p> : (
              <div className="table-wrap">
                <table className="pay-table">
                  <thead><tr><th>Data</th><th>Typ</th><th>Kwota</th><th>Metoda</th><th>Notatka</th></tr></thead>
                  <tbody>
                    {ledger.map((p) => (
                      <tr key={p.id}>
                        <td>{formatDate(p.paid_at)}</td>
                        <td>{PART_LABELS[p.part]} · {p.direction === "refund" ? "zwrot" : "wpłata"}</td>
                        <td>{p.direction === "refund" ? "−" : ""}{money(p.amount_minor)}</td>
                        <td>{p.method ?? "—"}</td>
                        <td>{p.note ?? "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </section>
  );
}
