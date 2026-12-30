import Link from "next/link";
import { itemsInMonth, layoutWeek } from "@/lib/admin/calendar-layout";
import { monthGrid, shiftMonth, type CalendarItem } from "@/lib/admin/reports";

const DAYS = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

function variant(it: CalendarItem): "block" | "confirmed" | "pending" {
  return it.kind === "block" ? "block" : it.status === "confirmed" ? "confirmed" : "pending";
}

function badge(it: CalendarItem): string {
  const v = variant(it);
  if (v === "block") return "⛔ Blokada";
  if (v === "confirmed") return "✓ Potwierdzona";
  return `⏳ Oczekująca${it.holdLabel ? ` do ${it.holdLabel}` : ""}`;
}

function summary(it: CalendarItem): string {
  return `${it.label}${it.guests ? ` · ${it.guests} os.` : ""}`;
}

export function CalendarView({ month, today, items }: { month: string; today: string; items: CalendarItem[] }) {
  const grid = monthGrid(month);
  const monthItems = itemsInMonth(items, month);

  return (
    <main>
      <h1>Kalendarz {month}</h1>
      <nav className="admin-actions" aria-label="Nawigacja miesięcy">
        <Link className="btn-ghost" href={`/admin/kalendarz?m=${shiftMonth(month, -1)}`} aria-label="Poprzedni miesiąc">← Poprzedni</Link>
        <Link className="btn-ghost" href="/admin/kalendarz" aria-label="Bieżący miesiąc">Bieżący</Link>
        <Link className="btn-ghost" href={`/admin/kalendarz?m=${shiftMonth(month, 1)}`} aria-label="Następny miesiąc">Następny →</Link>
      </nav>

      <ul className="acal-legend" aria-label="Legenda">
        <li><span className="acal-sw acal-pending" aria-hidden="true" /> ⏳ Oczekująca (hold – termin zablokowany do wygaśnięcia)</li>
        <li><span className="acal-sw acal-confirmed" aria-hidden="true" /> ✓ Potwierdzona</li>
        <li><span className="acal-sw acal-block" aria-hidden="true" /> ⛔ Blokada</li>
      </ul>
      <p className="admin-sub">Pasek zaczyna się w dniu przyjazdu, a kończy w dniu wyjazdu (dzień wyjazdu jest wolny dla kolejnego gościa). Wygasłe i anulowane nie są pokazywane.</p>

      <div className="acal-desktop" role="group" aria-label={`Kalendarz ${month}`}>
        <div className="acal-wd">{DAYS.map((d) => <span key={d}>{d}</span>)}</div>
        {grid.map((w) => {
          const bars = layoutWeek(w[0].date, items);
          const lanes = Math.max(1, ...bars.map((b) => b.lane + 1));
          return (
            <div key={w[0].date} className="acal-week" style={{ gridTemplateRows: `auto repeat(${lanes}, minmax(2rem, auto))` }}>
              {w.map((c, i) => (
                <span
                  key={c.date}
                  className={`acal-day${c.inMonth ? "" : " is-out"}${c.date === today ? " is-today" : ""}`}
                  style={{ gridColumn: `${i * 2 + 1} / span 2`, gridRow: 1 }}
                  aria-current={c.date === today ? "date" : undefined}
                >
                  {Number(c.date.slice(8))}
                </span>
              ))}
              {bars.map((b, j) => {
                const v = variant(b.item);
                return (
                  <Link
                    key={j}
                    href={b.item.href ?? "/admin/blokady"}
                    className={`acal-bar acal-${v}${b.continuesBefore ? " is-cont-before" : ""}${b.continuesAfter ? " is-cont-after" : ""}`}
                    style={{ gridColumn: `${b.startCol} / ${b.endCol + 1}`, gridRow: b.lane + 2 }}
                    title={`${badge(b.item)} · ${b.item.from} → ${b.item.to}`}
                  >
                    {summary(b.item)}<span className="acal-bar-meta"> · {badge(b.item)}</span>
                  </Link>
                );
              })}
            </div>
          );
        })}
      </div>

      <section className="acal-mobile" aria-label="Lista pozycji miesiąca">
        {monthItems.length === 0 ? <p className="admin-empty">Brak rezerwacji i blokad w tym miesiącu.</p> : (
          <ul className="acal-list">
            {monthItems.map((it, i) => (
              <li key={i}>
                <Link href={it.href ?? "/admin/blokady"} className={`acal-item acal-${variant(it)}`}>
                  <strong>{summary(it)}</strong>
                  <span>{it.from} → {it.to}</span>
                  <span>{badge(it)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <p><Link href="/admin/blokady">Zarządzaj blokadami</Link></p>
    </main>
  );
}
