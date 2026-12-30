"use client";
import { languageInfo } from "@/lib/languages";
import { useMemo, useState } from "react";
import type { DateRange } from "@/lib/booking/availability";
import { addDays, checkRange, isNightBlocked } from "@/lib/booking/range";
import { DEFAULT_RULES, checkStayRules, isDateInSeason, ruleMessage, type BookingRules } from "@/lib/booking/rules";
import { getUi, type Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  today: string;
  unavailable: DateRange[];
  rules?: BookingRules;
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
};

function monthStart(iso: string) {
  return `${iso.slice(0, 7)}-01`;
}

function shiftMonth(iso: string, delta: number) {
  const d = new Date(Date.parse(iso));
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + delta, 1)).toISOString().slice(0, 10);
}

export function BookingCalendar({ locale, today, unavailable, rules = DEFAULT_RULES, checkIn, checkOut, onChange }: Props) {
  const ui = getUi(locale).form;
  const [month, setMonth] = useState(() => monthStart(checkIn || today));
  const [message, setMessage] = useState("");
  const tag = languageInfo[locale].intl;
  const monthLabel = new Intl.DateTimeFormat(tag, { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.parse(month)));
  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(tag, { weekday: "short", timeZone: "UTC" });
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(Date.UTC(2024, 0, 1 + i))));
  }, [tag]);

  const first = new Date(Date.parse(month));
  const lead = (first.getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const cells: (string | null)[] = [...Array(lead).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => addDays(month, i))];
  const dateFmt = new Intl.DateTimeFormat(tag, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const nights = checkIn && checkOut ? checkRange(checkIn, checkOut, unavailable, today) : null;
  const canGoBack = shiftMonth(month, -1) >= monthStart(today);

  function pick(date: string) {
    if (date < today) return;
    const choosingEnd = checkIn && !checkOut && date > checkIn;
    if (choosingEnd) {
      const r = checkRange(checkIn, date, unavailable, today);
      const rule = r.ok ? checkStayRules(checkIn, date, rules) : null;
      if (rule) {
        setMessage(ruleMessage(rule, locale));
        return;
      }
      if (!r.ok) {
        setMessage(ui.calConflict);
        return;
      }
      setMessage("");
      onChange(checkIn, date);
      return;
    }
    if (!isDateInSeason(date, rules) || !isDateInSeason(addDays(date, 1), rules)) {
      setMessage(ruleMessage({ kind: "season", start: rules.seasonStart!, end: rules.seasonEnd! }, locale));
      return;
    }
    if (isNightBlocked(date, unavailable)) {
      setMessage(ui.calBlocked);
      return;
    }
    setMessage("");
    onChange(date, "");
  }

  const seasonHint = rules.seasonStart && rules.seasonEnd ? ruleMessage({ kind: "season", start: rules.seasonStart, end: rules.seasonEnd }, locale) : "";
  const stayHint = [rules.minNights > 1 ? ruleMessage({ kind: "min_nights", minNights: rules.minNights }, locale) : "", seasonHint].filter(Boolean).join(". ");
  const hint = message || (checkIn && !checkOut ? ui.calPickOut : !checkIn ? ui.calHint : "");

  return (
    <div className="cal">
      <div className="cal-head">
        <button type="button" className="cal-nav" aria-label={ui.calPrev} disabled={!canGoBack} onClick={() => setMonth(shiftMonth(month, -1))}>‹</button>
        <strong className="cal-title" aria-live="polite">{monthLabel}</strong>
        <button type="button" className="cal-nav" aria-label={ui.calNext} onClick={() => setMonth(shiftMonth(month, 1))}>›</button>
      </div>
      <div className="cal-grid" role="group" aria-label={monthLabel}>
        {weekdays.map((w) => <span key={w} className="cal-wd">{w}</span>)}
        {cells.map((date, i) => {
          if (!date) return <span key={`e${i}`} />;
          const past = date < today;
          const blocked = isNightBlocked(date, unavailable);
          const choosingEnd = Boolean(checkIn && !checkOut && date > checkIn);
          const validCheckout = choosingEnd && checkRange(checkIn, date, unavailable, today).ok && !checkStayRules(checkIn, date, rules);
          const offSeason = !past && (!isDateInSeason(date, rules) || !isDateInSeason(addDays(date, 1), rules));
          const isStart = date === checkIn;
          const isEnd = date === checkOut;
          const inside = checkIn && checkOut && date > checkIn && date < checkOut;
          const cls = ["cal-day", blocked && "is-taken", (past || offSeason) && "is-past", (isStart || isEnd) && "is-edge", inside && "is-inside"].filter(Boolean).join(" ");
          return (
            <button
              key={date}
              type="button"
              className={cls}
              disabled={past}
              aria-disabled={((blocked || offSeason) && !validCheckout) || undefined}
              aria-pressed={isStart || isEnd || undefined}
              aria-label={`${dateFmt.format(new Date(Date.parse(date)))}${blocked ? `, ${ui.legendTaken}` : ""}${offSeason ? `, ${ui.calOutOfSeason}` : ""}${validCheckout && (blocked || offSeason) ? `, ${ui.calCheckoutAllowed}` : ""}`}
              onClick={() => pick(date)}
            >
              {Number(date.slice(8))}
            </button>
          );
        })}
      </div>
      <ul className="cal-legend" aria-hidden="true">
        <li><i className="sw sw-free" />{ui.legendFree}</li>
        <li><i className="sw sw-taken" />{ui.legendTaken}</li>
        <li><i className="sw sw-sel" />{ui.legendSelected}</li>
      </ul>
      <p className={message ? "cal-msg is-error" : "cal-msg"} role="status">{hint}</p>
      {stayHint && <p className="cal-msg">{stayHint}.</p>}
      {checkIn && checkOut && nights?.ok && (
        <p className="cal-summary">
          <strong>{dateFmt.format(new Date(Date.parse(checkIn)))} – {dateFmt.format(new Date(Date.parse(checkOut)))}</strong>
          {" · "}{ui.nights(nights.nights)}
          {" "}<button type="button" className="link-btn" onClick={() => { setMessage(""); onChange("", ""); }}>{ui.calClear}</button>
        </p>
      )}
    </div>
  );
}
