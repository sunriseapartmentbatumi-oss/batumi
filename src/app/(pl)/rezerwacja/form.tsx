"use client";
import { useActionState, useState, type ReactNode } from "react";
import { submitBooking, type BookingState } from "./actions";
import Link from "next/link";
import { getUi, routePath, type Locale } from "@/lib/i18n";
import { formatHold, formatStayDate } from "@/lib/booking/status";
import { HONEYPOT_FIELD, STARTED_FIELD } from "@/lib/booking/guard";
import { stayPriceText } from "@/lib/booking/offer";
import { canAddGuest, checkRange } from "@/lib/booking/range";
import { isIsoDate } from "@/lib/booking/availability";
import type { DateRange } from "@/lib/booking/availability";
import { LegalDialog } from "@/components/legal-dialog";
import { DEFAULT_RULES, checkStayRules, type BookingRules } from "@/lib/booking/rules";
import type { StaySelection } from "@/lib/stay-calendar";
import { BookingCalendar } from "@/components/booking-calendar";

const initial: BookingState = {};

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="field">
      <span className="field-label">{label}</span>
      {children}
      {error && <small className="field-error" role="alert">{error}</small>}
    </label>
  );
}

function Counter({ label, value, name, more, less, canMore, canLess, onChange }: {
  label: string; value: number; name: string; more: string; less: string; canMore: boolean; canLess: boolean; onChange: (n: number) => void;
}) {
  return (
    <div className="counter">
      <span className="field-label" id={`${name}-label`}>{label}</span>
      <div className="counter-ctl" role="group" aria-labelledby={`${name}-label`}>
        <button type="button" aria-label={less} disabled={!canLess} onClick={() => onChange(value - 1)}>−</button>
        <output aria-live="polite">{value}</output>
        <button type="button" aria-label={more} disabled={!canMore} onClick={() => onChange(value + 1)}>+</button>
      </div>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

export function BookingForm({ locale = "pl", today, unavailable = [], rules = DEFAULT_RULES, initialRange }: { locale?: Locale; today: string; unavailable?: DateRange[]; rules?: BookingRules; initialRange?: StaySelection }) {
  const ui = getUi(locale).form;
  const [state, action, pending] = useActionState(submitBooking, initial);
  const [started] = useState(() => String(Date.now()));
  const v = (k: string, d = "") => state.values?.[k] ?? d;
  const [range, setRange] = useState({ checkIn: v("check_in", initialRange?.checkIn), checkOut: v("check_out", initialRange?.checkOut) });
  const [adults, setAdults] = useState(Number(v("adults", "2")) || 2);
  const [children, setChildren] = useState(Number(v("children", "0")) || 0);

  function changeDates(checkIn: string, checkOut: string) {
    setRange({ checkIn, checkOut });
    // Daty to jedyna część szkicu przechowywana w adresie; bez nazwisk, e-maila i telefonu.
    const url = new URL(window.location.href);
    if (isIsoDate(checkIn) && isIsoDate(checkOut) && checkIn < checkOut) {
      url.searchParams.set("check_in", checkIn);
      url.searchParams.set("check_out", checkOut);
    } else {
      url.searchParams.delete("check_in");
      url.searchParams.delete("check_out");
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  if (state.ok) {
    const sm = state.summary;
    const nights = sm ? checkRange(sm.check_in, sm.check_out, [], "0000-01-01") : null;
    return (
      <section className="confirm card" role="status" aria-live="polite">
        <span className="confirm-badge" aria-hidden="true">✓</span>
        <h2>{ui.thanks}</h2>
        <p className="confirm-ref">{ui.referenceLead} <strong>{state.reference}</strong></p>
        <p>{ui.referenceNote}</p>
        <p>{ui.statusLead} <span className="status-pill">{ui.statusPending}</span></p>
        {sm && (
          <>
            <p>{ui.dates} <strong>{formatStayDate(sm.check_in, locale)} – {formatStayDate(sm.check_out, locale)}</strong>{nights?.ok ? ` (${ui.nights(nights.nights)})` : ""}; {ui.adults}: {sm.adults}, {ui.children}: {sm.children}</p>
            <p>{ui.holdLead} {formatHold(sm.holdExpiresAt, locale)}{ui.holdTail}</p>
          </>
        )}
        {sm && <p className="stay-promo-price">{stayPriceText(sm.check_in, sm.check_out, locale)}</p>}
        <p>{ui.priceTbc}</p>
        <p><Link className="btn" href={routePath("status", locale)}>{ui.checkStatus}</Link></p>
      </section>
    );
  }
  const errors = Object.values(state.fieldErrors ?? {});
  const fe = (k: string) => state.fieldErrors?.[k];
  const rangeOk = Boolean(range.checkIn && range.checkOut && checkRange(range.checkIn, range.checkOut, unavailable, today).ok && !checkStayRules(range.checkIn, range.checkOut, rules));
  return (
    <form action={action} className="booking-form card">
      {state.error && (
        <div role="alert" className="form-alert">
          <strong>{state.error}</strong>
          {errors.length > 0 && <ul>{errors.map((e, i) => <li key={i}>{e}</li>)}</ul>}
        </div>
      )}
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name={STARTED_FIELD} value={started} suppressHydrationWarning />
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label>{ui.honeypot} <input name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" /></label>
      </div>

      <fieldset className="form-step">
        <legend>{ui.datesTitle}</legend>
        <BookingCalendar locale={locale} today={today} unavailable={unavailable} rules={rules} checkIn={range.checkIn} checkOut={range.checkOut} onChange={changeDates} />
        {rangeOk && <p className="stay-promo-price" aria-live="polite">{stayPriceText(range.checkIn, range.checkOut, locale)}</p>}
        <input type="hidden" name="check_in" value={range.checkIn} />
        <input type="hidden" name="check_out" value={range.checkOut} />
        {(fe("check_in") || fe("check_out")) && <small className="field-error" role="alert">{fe("check_in") ?? fe("check_out")}</small>}
      </fieldset>

      <fieldset className="form-step">
        <legend>{ui.guestsTitle}</legend>
        <div className="counters">
          <Counter label={ui.adultsLabel} name="adults" value={adults} more={ui.adultsMore} less={ui.adultsLess}
            canMore={canAddGuest("adults", adults, children)} canLess={adults > 1} onChange={setAdults} />
          <Counter label={ui.childrenLabel} name="children" value={children} more={ui.childrenMore} less={ui.childrenLess}
            canMore={canAddGuest("children", adults, children)} canLess={children > 0} onChange={setChildren} />
        </div>
        <small className="field-hint">{ui.guestsLimit}</small>
        {fe("adults") && <small className="field-error" role="alert">{fe("adults")}</small>}
        {fe("children") && <small className="field-error" role="alert">{fe("children")}</small>}
      </fieldset>

      <fieldset className="form-step">
        <legend>{ui.contactTitle}</legend>
        <div className="field-row">
          <Field label={ui.firstName} error={fe("first_name")}><input name="first_name" defaultValue={v("first_name")} required autoComplete="given-name" /></Field>
          <Field label={ui.lastName} error={fe("last_name")}><input name="last_name" defaultValue={v("last_name")} required autoComplete="family-name" /></Field>
        </div>
        <div className="field-row">
          <Field label={ui.email} error={fe("email")}><input type="email" name="email" defaultValue={v("email")} required autoComplete="email" /></Field>
          <Field label={ui.phone} error={fe("phone")}><input type="tel" name="phone" defaultValue={v("phone")} required autoComplete="tel" /></Field>
        </div>
        <Field label={ui.message} error={fe("message")}><textarea name="message" rows={3} defaultValue={v("message")} /></Field>
      </fieldset>

      <label className="check"><input type="checkbox" name="accept_terms" defaultChecked={v("accept_terms") === "on"} /> <span>{ui.termsPre} <LegalDialog kind="terms" locale={locale} label={ui.termsLink} closeLabel={ui.legalClose} /></span></label>
      {fe("accept_terms") && <small className="field-error" role="alert">{fe("accept_terms")}</small>}
      <label className="check"><input type="checkbox" name="accept_privacy" defaultChecked={v("accept_privacy") === "on"} /> <span>{ui.privacyPre} <LegalDialog kind="privacy" locale={locale} label={ui.privacyLink} closeLabel={ui.legalClose} /></span></label>
      {fe("accept_privacy") && <small className="field-error" role="alert">{fe("accept_privacy")}</small>}
      <p className="form-note">{ui.priceTbc}</p>
      <button type="submit" className="btn btn-submit" disabled={pending || !rangeOk}>{pending ? ui.sending : ui.submit}</button>
      {!rangeOk && <small className="field-hint">{ui.needDates}</small>}
    </form>
  );
}
