"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { batumiDate, canSelectStay, holidaysForYear, isCheckout, monthCells, monthStart, seasonFor, shiftMonth, stayDayStatus, type AvailabilitySnapshot, type StaySelection } from "@/lib/stay-calendar";
import { flightsForDay, ESKY_LINK } from "@/lib/flight-calendar";
import { routePath, getUi, type Locale } from "@/lib/i18n";
import { stayPriceText } from "@/lib/booking/offer";
import { specialOffer } from "@/lib/site";
import { ruleMessage, checkStayRules } from "@/lib/booking/rules";

const LANGS = ["pl", "ru", "en", "tr"] as const;
const DAYS = Array.from({length: 7}, (_, i) => new Date(Date.UTC(2024, 0, i+1)));
const EMPTY = { checkIn: "", checkOut: "" };
const SEASONS = { winter: ["Zima", "Winter"], spring: ["Wiosna", "Spring"], summer: ["Lato", "Summer"], autumn: ["Jesień", "Autumn"] };

export function StayCalendar({ locale }: { locale: Locale }) {
  const en = locale === "en";
  const t = (pl: string, english: string) => en ? english : pl;
  const [snapshot, setSnapshot] = useState<AvailabilitySnapshot | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [month, setMonth] = useState("");
  const [selection, setSelection] = useState<StaySelection>(EMPTY);
  const [focus, setFocus] = useState("");
  const [message, setMessage] = useState("");
  const [showFlights, setShowFlights] = useState(true);
  useEffect(() => {
    let alive = true;
    let active = false;
    const controller = new AbortController();
    const refresh = async () => {
      if (active) return;
      active = true;
      try {
        const response = await fetch("/api/availability", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("unavailable");
        const data = await response.json() as AvailabilitySnapshot;
        if (!alive) return;
        setSnapshot(data);
        setLoadError(false);
      } catch {
        if (alive) { setSnapshot(null); setLoadError(true); }
      } finally { active = false; }
    };
    setMonth(monthStart(batumiDate()));
    void refresh();
    const interval = window.setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => { alive = false; controller.abort(); window.clearInterval(interval); window.removeEventListener("focus", refresh); };
  }, []);
  const current = month || monthStart(snapshot?.today || "2000-01-01");
  const season = seasonFor(current);
  const monthLabel = new Intl.DateTimeFormat(en ? "en-GB" : "pl-PL", {month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(current));
  const dateLabel = (date: string) => new Intl.DateTimeFormat(en ? "en-GB" : "pl-PL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
  const holidays = useMemo(() => holidaysForYear(Number(current.slice(0,4))), [current]);
  const cells = monthCells(current);
  const today = snapshot?.today || (month ? batumiDate() : "");
  const firstAllowed = today ? monthStart(today) : current;
  const ready = Boolean(snapshot && selection.checkIn && selection.checkOut && canSelectStay(selection.checkIn, selection.checkOut, snapshot));
  const statuses = {
    free: t("Wolny", "Available"), taken: t("Zajęty / blokada", "Booked / blocked"),
    pending: t("Rezerwacja niepotwierdzona", "Awaiting confirmation"), past: t("Minął", "Past"),
    "off-season": t("Poza sezonem", "Outside season"), unknown: t("Brak danych", "Unknown"),
  };
  function choose(date: string) {
    setFocus(date);
    setMessage("");
    if (!snapshot) return;
    if (selection.checkIn && !selection.checkOut && date > selection.checkIn) {
      if (canSelectStay(selection.checkIn, date, snapshot)) {
        setSelection({ checkIn: selection.checkIn, checkOut: date }); return;
      }
      const error = checkStayRules(selection.checkIn, date, snapshot.rules);
      setMessage(error ? ruleMessage(error, locale) : t("Ten pobyt obejmuje zajęte lub niedostępne noce.", "This stay includes booked or unavailable nights."));
      return;
    }
    if (stayDayStatus(date, snapshot) !== "free") {
      setMessage(t("Tego dnia nie można rozpocząć pobytu.", "You cannot check in on this date."));
      return;
    }
    setSelection({ checkIn: date, checkOut: "" });
  }
  function navigate(delta: number) {
    setMonth(shiftMonth(current, delta)); setFocus(""); setMessage("");
  }
  const focusedFlights = focus ? flightsForDay(focus) : [];
  const countFlights = cells.reduce((n, d) => n + (d ? flightsForDay(d).length : 0), 0);
  if (!month) return <p role="status">{t("Wczytuję kalendarz…","Loading calendar…")}</p>;
  return (
    <div className={`stay-calendar stay-season-${season}`}>
      <div className="stay-cal-top">
        <div>
          <span className="stay-season-label">{SEASONS[season][en ? 1 : 0]} · Batumi</span>
          <div className="stay-month-controls">
            <button type="button" aria-label={t("Poprzedni miesiąc","Previous month")} disabled={current <= firstAllowed} onClick={() => navigate(-1)}>‹</button>
            <h3 aria-live="polite">{monthLabel}</h3>
            <button type="button" aria-label={t("Następny miesiąc","Next month")} disabled={current >= "2099-12-01"} onClick={() => navigate(1)}>›</button>
          </div>
          <button type="button" className="stay-current" onClick={() => {setMonth(firstAllowed);setFocus("");}}>{t("Bieżący miesiąc","Current month")}</button>
        </div>
        <div className="stay-controls">
          <label><input type="checkbox" checked={showFlights} onChange={e => setShowFlights(e.target.checked)} /> {t("Pokaż loty z Polski","Show flights from Poland")}</label>
          <span role="status">{snapshot ? t("Dostępność na żywo · co 30 s","Live availability · every 30 s") : loadError ? t("Brak połączenia z bazą dostępności","Availability service unavailable") : t("Sprawdzam dostępność…","Checking availability…")}</span>
        </div>
      </div>
      <div className="stay-cal-legend">
        <span><i className="stay-swatch free" />{t("Wolna noc","Available night")}</span>
        <span><i className="stay-swatch pending" />{t("Rezerwacja niepotwierdzona","Awaiting confirmation")}</span>
        <span><i className="stay-swatch taken" />{t("Zajęta noc / blokada","Booked / blocked night")}</span>
        <span><i className="stay-swatch off-season" />{t("Poza sezonem / minione","Outside season / past")}</span>
        <span><i className="stay-swatch selected" />{t("Twój termin","Your dates")}</span>
        <span><b className="holiday-pl">PL</b> {t("Święto w Polsce","Polish holiday")}</span>
        <span><b className="holiday-ge">GE</b> {t("Święto w Gruzji","Georgian holiday")}</span>
        <span><b className="holiday-admin">GE*</b> {t("Wolne w administracji","Public administration day off")}</span>
      </div>
      {snapshot && !snapshot.rules.seasonStart && !snapshot.rules.seasonEnd && <p className="stay-status-note" role="status">{getUi(locale).booking.seasonNotConfigured}</p>}
      {snapshot?.statusDetailsAvailable === false && <p className="stay-status-note" role="status">{t("Nie można teraz rozróżnić statusów rezerwacji. Wszystkie zajęte terminy pozostają zablokowane.", "Booking status details are temporarily unavailable. All occupied dates remain blocked.")}</p>}
      <p className="stay-scroll-hint">{t("Przesuń kalendarz w bok, by zobaczyć wszystkie dni i godziny lotów.","Swipe the calendar to see all days and flight times.")}</p>
      <div className="stay-cal-scroll" tabIndex={0} role="region" aria-label={t("Kalendarz miesięczny", "Monthly calendar")}>
        <div className="stay-cal-grid" role="group" aria-label={monthLabel}>
          {DAYS.map((day, i) => (
            <div className={`stay-weekday ${i >= 5 ? "weekend" : ""}`} key={i}>
              {LANGS.map(lang => <span lang={lang} key={lang}>{new Intl.DateTimeFormat(lang, { weekday:"long",timeZone:"UTC" }).format(day)}</span>)}
            </div>
          ))}
          {cells.map((date,i) => {
            if (!date) return <div key={`blank-${i}`} className="stay-blank" aria-hidden="true" />;
            const status = stayDayStatus(date, snapshot);
            const dayHolidays = holidays[date] || [];
            const countries = [...new Set(dayHolidays.map(h => h.country))];
            const plHoliday = countries.includes("PL");
            const geHoliday = countries.includes("GE");
            const adminHoliday = countries.includes("GE-admin");
            const selected = date === selection.checkIn || date === selection.checkOut || Boolean(selection.checkIn && selection.checkOut && date > selection.checkIn && date < selection.checkOut);
            const ending = date === selection.checkOut;
            const checkout = isCheckout(date,snapshot);
            const weekday = new Date(date).getUTCDay();
            const flights = showFlights ? flightsForDay(date) : [];
            const holidayClass = plHoliday && geHoliday ? "holiday-both" : plHoliday ? "holiday-pl" : geHoliday ? "holiday-ge" : adminHoliday ? "holiday-admin" : weekday === 0 || weekday === 6 ? "weekend" : "";
            return (
              <button type="button" key={date} className={`stay-day ${status} ${selected ? "selected" : ""} ${focus === date ? "focused" : ""}`}
                aria-label={`${dateLabel(date)}, ${statuses[status]}${checkout ? t(", wyjazd gości",", guest checkout") : ""}${dayHolidays.map(h => ", " + h.country + ": " + h[locale]).join("")}${flights.map(f => ", " + f.route + " " + f.departure + " – " + f.arrival + (f.nextDay ? " +1" : "")).join("")}`}
                aria-pressed={selected} aria-current={date === today ? "date" : undefined} onClick={() => choose(date)}>
                <span className="stay-day-top">
                  <strong className={`stay-date-number ${holidayClass}`}>{Number(date.slice(8))}</strong>
                  {date === today && <span className="stay-today">{t("dziś","today")}</span>}
                  {!!countries.length && <span className="stay-holiday-flag">{countries.map(c => c === "GE-admin" ? "GE*" : c).join(" · ")}</span>}
                </span>
                <span className="stay-night-label">{status === "pending" ? (ending ? t("Twój wyjazd / oczekuje","Your checkout / pending") : t("Oczekuje","Pending")) : status === "taken" ? (ending ? t("Twój wyjazd / zajęte","Your checkout / booked") : t("Zajęte","Booked")) : ending ? t("Twój wyjazd","Your checkout") : status === "free" ? checkout ? t("Wyjazd / wolna noc","Checkout / free night") : t("Wolne","Free") : statuses[status]}</span>
                {dayHolidays.length > 0 && <span className="stay-holiday-name">{dayHolidays.map(h => h[locale]).join(" · ")}</span>}
                {flights.map(f => <span className="stay-flight" key={f.number + f.departure}>
                  <strong>{f.route}</strong>
                  <span>{f.departure}–{f.arrival}{f.nextDay ? " +1" : ""}</span>
                </span>)}
              </button>
            );
          })}
        </div>
      </div>
      <div className="stay-cal-bottom">
        <div className="stay-selection">
          <strong>{selection.checkIn ? `${dateLabel(selection.checkIn)}${selection.checkOut ? " – " + dateLabel(selection.checkOut) : ""}` : t("Wybierz termin pobytu","Choose your stay")}</strong>
          <p role="status">{message || (ready ? t("Termin wybrany. Wyślij formularz, aby wstępnie zablokować pobyt.","Dates selected. Submit the booking form to place a provisional hold.") : selection.checkOut ? t("Dostępność wybranego terminu uległa zmianie lub jest niedostępna.","Availability changed or cannot be verified.") : selection.checkIn ? t("Wybierz dzień wyjazdu.","Select a checkout date.") : t("Kliknij datę przyjazdu i wyjazdu. Zajęte noce i niepotwierdzone rezerwacje nie mogą należeć do pobytu.","Select arrival and departure. Booked and provisionally held nights cannot be included."))}</p>
          {ready && <p className="stay-promo-price" aria-live="polite">{stayPriceText(selection.checkIn, selection.checkOut, locale)}</p>}
          {!selection.checkIn && <p>{t(`Minimum ${specialOffer.minimumNights} noclegi.`, `Minimum ${specialOffer.minimumNights} nights.`)}</p>}
          <div className="stay-actions">
            {ready || !selection.checkIn ? (
              <Link className="btn stay-booking-cta" href={ready ? `${routePath("booking", locale)}?check_in=${selection.checkIn}&check_out=${selection.checkOut}` : routePath("booking", locale)}>{t("Zarezerwuj pobyt","Book your stay")}</Link>
            ) : (
              <button type="button" className="btn stay-booking-cta" disabled>{t("Zarezerwuj pobyt","Book your stay")}</button>
            )}
            {selection.checkIn && <button type="button" className="stay-clear" onClick={() => {setSelection(EMPTY);setMessage("");}}>{t("Wyczyść wybór","Clear dates")}</button>}
          </div>
        </div>
        <div className="stay-details">
          <strong>{focus ? dateLabel(focus) : t("Loty i dni świąteczne","Flights and public holidays")}</strong>
          {focus && (holidays[focus] || []).map(h => <p key={h.country+h.pl}>{h.country} · {h[locale]}</p>)}
          {focus && showFlights && focusedFlights.map(f => <p key={f.number+f.departure}><a href={f.source} target="_blank" rel="noreferrer">{f.route} · {f.number}</a> <strong>{f.departure}–{f.arrival}{f.nextDay ? " (+1)" : ""}</strong></p>)}
          {focus && showFlights && !focusedFlights.length && <p>{t("Brak potwierdzonego wpisu w rozkładzie na ten dzień.","No verified schedule entry for this date.")}</p>}
          {!focus && <p>{countFlights ? t(`${countFlights} wpisów lotów bezpośrednich w tym miesiącu.`,`${countFlights} scheduled direct-flight entries this month.`) : t("Brak zweryfikowanego rozkładu dla tego miesiąca.","No verified schedule for this month.")}</p>}
          <a href={ESKY_LINK} target="_blank" rel="noreferrer">{t("Sprawdź aktualne loty w eSky","Check current flights on eSky")} ↗</a>
        </div>
      </div>
      <div className="stay-cal-notes">
        <p>{t("Rozkład orientacyjny (wybrane zweryfikowane loty bezpośrednie z Polski; stan na 29.12.2026). Godziny lokalne, +1 oznacza przylot kolejnego dnia. Brak wpisu nie oznacza braku lotu. Przed zakupem sprawdź u przewoźnika.", "Indicative timetable (selected verified direct flights from Poland; checked 29 Dec 2026). Local airport times, +1 means next-day arrival. No entry does not imply no flights. Check the airline before booking.")} <a href="https://flyteam.jp/en/" target="_blank" rel="noreferrer">FlyTeam</a> · <a href="https://www.flight.info/" target="_blank" rel="noreferrer">Flight.info</a> · <a href="https://www.flightlist.io/pl/loty/poznan-poz-do-kutaisi-kut/" target="_blank" rel="noreferrer">FlightList</a>.</p>
        <p>{t("Święta ustawowe: ", "Statutory holidays: ")}<a href="https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU20250000296/O/D20250296.pdf" target="_blank" rel="noreferrer">PL</a> · <a href="https://matsne.gov.ge/en/document/view/1155567" target="_blank" rel="noreferrer">GE</a> · <a href="https://manage.matsne.gov.ge/ka/document/view/7090519" target="_blank" rel="noreferrer">GE*</a>. {t("Weekendy wyróżniono oddzielnie; dodatkowe dni wolne mogą być ogłoszone później. Tła sezonowe: ilustracje AI, inspirowane Batumi.", "Weekends are marked separately; additional holidays may be announced later. Seasonal backgrounds: AI illustrations inspired by Batumi.")}</p>
        <p>{t("Rezerwacja niepotwierdzona to wstępnie zablokowany termin po wysłaniu formularza. Sam wybór dat nie blokuje pobytu. Po potwierdzeniu przez gospodarza termin jest zajęty; po wygaśnięciu blokady wraca do dostępności, jeśli nie ma innej rezerwacji lub blokady.", "An unconfirmed booking is a provisional hold after submitting the form. Selecting dates alone does not reserve them. Once confirmed by the host, the dates are booked; once the hold expires, they become available unless another booking or block applies.")}</p>
        <p>{t("Kalendarz pokazuje zajęte noce; dzień wyjazdu może być dniem przyjazdu kolejnego gościa. Ostateczne potwierdzenie dostępności następuje w formularzu.", "Calendar shows occupied nights; checkout can be the next guest's arrival day. Final availability is checked in the booking form.")}</p>
      </div>
    </div>
  );
}
