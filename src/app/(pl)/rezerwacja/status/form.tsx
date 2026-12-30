"use client";
import { useActionState } from "react";
import { checkStatus, type StatusState } from "./actions";
import { formatHold, formatStayDate } from "@/lib/booking/status";
import { getUi, type Locale } from "@/lib/i18n";

const initial: StatusState = {};

export function StatusForm({ locale = "pl" }: { locale?: Locale }) {
  const ui = getUi(locale).statusForm;
  const labels = getUi(locale).statusLabels;
  const [state, action, pending] = useActionState(checkStatus, initial);
  const v = state.view;
  return (
    <>
      <form action={action} style={{ display: "grid", gap: "0.75rem" }}>
        {state.error && <div role="alert" style={{ border: "2px solid #b91c1c", padding: "0.75rem" }}><strong>{state.error}</strong></div>}
        <input type="hidden" name="locale" value={locale} />
        <label>{ui.reference} <input name="reference" defaultValue={state.values?.reference ?? ""} placeholder="BAT-XXXXXXXX" required autoComplete="off" /></label>
        <label>{ui.email} <input type="email" name="email" defaultValue={state.values?.email ?? ""} required autoComplete="email" /></label>
        <button type="submit" disabled={pending}>{pending ? ui.checking : ui.submit}</button>
      </form>
      {v && (
        <section role="status" aria-live="polite">
          <h2>{ui.reservation} {v.reference}</h2>
          <p>{ui.statusLead} <strong>{labels[v.status] ?? v.label}</strong></p>
          <p>{ui.dates} {formatStayDate(v.check_in, locale)} – {formatStayDate(v.check_out, locale)}; {ui.adults}: {v.adults}, {ui.children}: {v.children}</p>
          {v.holdExpiresAt && <p>{ui.holdLead} {formatHold(v.holdExpiresAt, locale)}.</p>}
        </section>
      )}
    </>
  );
}
