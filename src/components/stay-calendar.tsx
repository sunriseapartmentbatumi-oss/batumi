"use client";
import { useEffect, useMemo, useState } from "react";
import { CountryFlag } from "./country-flag";
import { holidayCountries, holidaySources, holidaysForFilter, holidayName, countryForHoliday, type HolidayCountry } from "@/lib/holiday-data";
import { languageInfo } from "@/lib/languages";
import { extraText, type ExtraText } from "@/lib/extra-translations";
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
const SEASONS = { winter: ["Zima", "Winter", "Зима"], spring: ["Wiosna", "Spring", "Весна"], summer: ["Lato", "Summer", "Лето"], autumn: ["Jesień", "Autumn", "Осень"] };

export function StayCalendar({ locale }: { locale: Locale }) {
  const en = (locale !== "pl" && locale !== "ru");
  const t = (pl: string, english: string, ru: string) => locale === "ru" ? ru : en ? english : pl;
  const x = (k: ExtraText, v: string) => extraText(locale,k,v);
  const [holidayFilter, setHolidayFilter] = useState<HolidayCountry|"all"|"none">("all");
  const names = new Intl.DisplayNames([languageInfo[locale].intl],{type:"region"});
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
  const monthLabel = new Intl.DateTimeFormat(languageInfo[locale].intl, {month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(current));
  const dateLabel = (date: string) => new Intl.DateTimeFormat(languageInfo[locale].intl, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(date));
  const holidays = useMemo(() => holidaysForYear(Number(current.slice(0,4))), [current]);
  const cells = monthCells(current);
  const today = snapshot?.today || (month ? batumiDate() : "");
  const firstAllowed = today ? monthStart(today) : current;
  const ready = Boolean(snapshot && selection.checkIn && selection.checkOut && canSelectStay(selection.checkIn, selection.checkOut, snapshot));
  const statuses = {
    free: x("free",t("Wolny", "Available", "Свободно")), taken: x("taken",t("Zajęty / blokada", "Booked / blocked", "Занято / заблокировано")),
    pending: x("pending",t("Rezerwacja niepotwierdzona", "Awaiting confirmation", "Ожидает подтверждения")), past: x("past",t("Minął", "Past", "Прошедшая дата")),
    "off-season": x("offSeason",t("Poza sezonem", "Outside season", "Вне сезона")), unknown: x("unknown",t("Brak danych", "Unknown", "Нет данных")),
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
      setMessage(error ? ruleMessage(error, locale) : t("Ten pobyt obejmuje zajęte lub niedostępne noce.", "This stay includes booked or unavailable nights.", "В этот период есть занятые или недоступные ночи."));
      return;
    }
    if (stayDayStatus(date, snapshot) !== "free") {
      setMessage(t("Tego dnia nie można rozpocząć pobytu.", "You cannot check in on this date.", "В эту дату заезд невозможен."));
      return;
    }
    setSelection({ checkIn: date, checkOut: "" });
  }
  function navigate(delta: number) {
    setMonth(shiftMonth(current, delta)); setFocus(""); setMessage("");
  }
  const focusedFlights = focus ? flightsForDay(focus) : [];
  const countFlights = cells.reduce((n, d) => n + (d ? flightsForDay(d).length : 0), 0);
  if (!month) return <p role="status">{x("loading",t("Wczytuję kalendarz…","Loading calendar…", "Загрузка календаря…"))}</p>;
  return (
    <div className={`stay-calendar stay-season-${season}`}>
      <div className="stay-cal-top">
        <div>
          <span className="stay-season-label">{SEASONS[season][locale === "ru" ? 2 : en ? 1 : 0]} · Batumi</span>
          <div className="stay-month-controls">
            <button type="button" aria-label={x("previous",t("Poprzedni miesiąc","Previous month", "Предыдущий месяц"))} disabled={current <= firstAllowed} onClick={() => navigate(-1)}>‹</button>
            <h3 aria-live="polite">{monthLabel}</h3>
            <button type="button" aria-label={x("next",t("Następny miesiąc","Next month", "Следующий месяц"))} disabled={current >= "2099-12-01"} onClick={() => navigate(1)}>›</button>
          </div>
          <button type="button" className="stay-current" onClick={() => {setMonth(firstAllowed);setFocus("");}}>{x("current",t("Bieżący miesiąc","Current month", "Текущий месяц"))}</button>
        </div>
        <div className="stay-controls">
          <label><input type="checkbox" checked={showFlights} onChange={e => setShowFlights(e.target.checked)} /> {x("flights",t("Pokaż loty z Polski","Show flights from Poland", "Показать рейсы из Польши"))}</label>
          <label className="stay-holiday-filter"><span>{x("holidayFilter",t("Święta – wybierz kraj","Holidays – choose country","Праздники – выберите страну"))}</span>
            <select value={holidayFilter} onChange={e=>setHolidayFilter(e.target.value as HolidayCountry|"all"|"none")}>
              <option value="all">{x("allCountries",t("Wszystkie kraje","All countries","Все страны"))}</option>
              {holidayCountries.map(c=><option key={c} value={c}>{names.of(c)} ({c})</option>)}
              <option value="none">{x("hideHolidays",t("Ukryj święta","Hide holidays","Скрыть праздники"))}</option>
            </select>
          </label>
          <span role="status">{snapshot ? t("Dostępność na żywo · co 30 s","Live availability · every 30 s", "Доступность онлайн · каждые 30 с") : loadError ? t("Brak połączenia z bazą dostępności","Availability service unavailable", "Сервис доступности недоступен") : t("Sprawdzam dostępność…","Checking availability…", "Проверка доступности…")}</span>
        </div>
      </div>
      <div className="stay-cal-legend">
        <span><i className="stay-swatch free" />{x("free",t("Wolna noc","Available night", "Свободная ночь"))}</span>
        <span><i className="stay-swatch pending" />{x("pending",t("Rezerwacja niepotwierdzona","Awaiting confirmation", "Ожидает подтверждения"))}</span>
        <span><i className="stay-swatch taken" />{x("taken",t("Zajęta noc / blokada","Booked / blocked night", "Занятая / заблокированная ночь"))}</span>
        <span><i className="stay-swatch off-season" />{t("Poza sezonem / minione","Outside season / past", "Вне сезона / прошедшие")}</span>
        <span><i className="stay-swatch selected" />{x("selected",t("Twój termin","Your dates", "Ваши даты"))}</span>
        <span><CountryFlag country="PL"/> {x("holidayPL",t("Święto w Polsce","Polish holiday", "Праздник в Польше"))}</span>
        <span><CountryFlag country="GE"/> {x("holidayGE",t("Święto w Gruzji","Georgian holiday", "Праздник в Грузии"))}</span>
        <span><CountryFlag country="GE"/> <b>GE*</b> {x("holidayAdmin",t("Wolne w administracji","Public administration day off", "Выходной в госучреждениях"))}</span>
      </div>
      {snapshot && !snapshot.rules.seasonStart && !snapshot.rules.seasonEnd && <p className="stay-status-note" role="status">{getUi(locale).booking.seasonNotConfigured}</p>}
      {snapshot?.statusDetailsAvailable === false && <p className="stay-status-note" role="status">{t("Nie można teraz rozróżnić statusów rezerwacji. Wszystkie zajęte terminy pozostają zablokowane.", "Booking status details are temporarily unavailable. All occupied dates remain blocked.", "Подробные статусы бронирования временно недоступны. Все занятые даты остаются заблокированными.")}</p>}
      <p className="stay-scroll-hint">{t("Przesuń kalendarz w bok, by zobaczyć wszystkie dni i godziny lotów.","Swipe the calendar to see all days and flight times.", "Прокрутите календарь в сторону, чтобы увидеть все дни и часы рейсов.")}</p>
      <div className="stay-cal-scroll" tabIndex={0} role="region" aria-label={t("Kalendarz miesięczny", "Monthly calendar", "Календарь на месяц")}>
        <div className="stay-cal-grid" role="group" aria-label={monthLabel}>
          {DAYS.map((day, i) => (
            <div className={`stay-weekday ${i >= 5 ? "weekend" : ""}`} key={i}>
              {[...new Set([locale,...LANGS])].map(lang => <span lang={lang} key={lang}>{new Intl.DateTimeFormat(lang, { weekday:"long",timeZone:"UTC" }).format(day)}</span>)}
            </div>
          ))}
          {cells.map((date,i) => {
            if (!date) return <div key={`blank-${i}`} className="stay-blank" aria-hidden="true" />;
            const status = stayDayStatus(date, snapshot);
            const dayHolidays = holidaysForFilter(holidays[date] || [],holidayFilter);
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
                aria-label={`${dateLabel(date)}, ${statuses[status]}${checkout ? t(", wyjazd gości",", guest checkout", ", выезд гостей") : ""}${dayHolidays.map(h => ", " + h.country + ": " + holidayName(h,locale)).join("")}${flights.map(f => ", " + f.route + " " + f.departure + " – " + f.arrival + (f.nextDay ? " +1" : "")).join("")}`}
                aria-pressed={selected} aria-current={date === today ? "date" : undefined} onClick={() => choose(date)}>
                <span className="stay-day-top">
                  <strong className={`stay-date-number ${holidayClass}`}>{Number(date.slice(8))}</strong>
                  {date === today && <span className="stay-today">{x("today",t("dziś","today", "сегодня"))}</span>}
                  
                </span>
                <span className="stay-night-label">{status === "pending" ? (ending ? t("Twój wyjazd / oczekuje","Your checkout / pending", "Ваш выезд / ожидает") : x("pending",t("Oczekuje","Pending", "Ожидает"))) : status === "taken" ? (ending ? t("Twój wyjazd / zajęte","Your checkout / booked", "Ваш выезд / занято") : x("taken",t("Zajęte","Booked", "Занято"))) : ending ? t("Twój wyjazd","Your checkout", "Ваш выезд") : status === "free" ? checkout ? t("Wyjazd / wolna noc","Checkout / free night", "Выезд / свободная ночь") : x("free",t("Wolne","Free", "Свободно")) : statuses[status]}</span>
                {dayHolidays.map(h=><span className="stay-holiday-name" key={h.country+h.en}><CountryFlag country={h.country}/><span><b>{h.country === "GE-admin" ? "GE*" : h.country}</b> {holidayName(h,locale)}</span></span>)}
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
          <strong>{selection.checkIn ? `${dateLabel(selection.checkIn)}${selection.checkOut ? " – " + dateLabel(selection.checkOut) : ""}` : x("select",t("Wybierz termin pobytu","Choose your stay", "Выберите даты проживания"))}</strong>
          <p role="status">{message || (ready ? t("Termin wybrany. Wyślij formularz, aby wstępnie zablokować pobyt.","Dates selected. Submit the booking form to place a provisional hold.", "Даты выбраны. Отправьте форму, чтобы временно заблокировать период.") : selection.checkOut ? t("Dostępność wybranego terminu uległa zmianie lub jest niedostępna.","Availability changed or cannot be verified.", "Доступность изменилась или её невозможно проверить.") : selection.checkIn ? t("Wybierz dzień wyjazdu.","Select a checkout date.", "Выберите дату выезда.") : t("Kliknij datę przyjazdu i wyjazdu. Zajęte noce i niepotwierdzone rezerwacje nie mogą należeć do pobytu.","Select arrival and departure. Booked and provisionally held nights cannot be included.", "Выберите заезд и выезд. Занятые и временно заблокированные ночи нельзя включить в период."))}</p>
          {ready && <p className="stay-promo-price" aria-live="polite">{stayPriceText(selection.checkIn, selection.checkOut, locale)}</p>}
          {!selection.checkIn && <p>{t(`Minimum ${specialOffer.minimumNights} noclegi.`, `Minimum ${specialOffer.minimumNights} nights.`, `Минимум ${specialOffer.minimumNights} ночи.`)}</p>}
          <div className="stay-actions">
            {ready || !selection.checkIn ? (
              <Link className="btn stay-booking-cta" href={ready ? `${routePath("booking", locale)}?check_in=${selection.checkIn}&check_out=${selection.checkOut}` : routePath("booking", locale)}>{x("book",t("Zarezerwuj pobyt","Book your stay", "Забронировать проживание"))}</Link>
            ) : (
              <button type="button" className="btn stay-booking-cta" disabled>{x("book",t("Zarezerwuj pobyt","Book your stay", "Забронировать проживание"))}</button>
            )}
            {selection.checkIn && <button type="button" className="stay-clear" onClick={() => {setSelection(EMPTY);setMessage("");}}>{x("clear",t("Wyczyść wybór","Clear dates", "Очистить даты"))}</button>}
          </div>
        </div>
        <div className="stay-details">
          <strong>{focus ? dateLabel(focus) : t("Loty i dni świąteczne","Flights and public holidays", "Рейсы и праздничные дни")}</strong>
          {focus && holidaysForFilter(holidays[focus] || [],holidayFilter).map(h => <p key={h.country+h.pl}><CountryFlag country={countryForHoliday(h)}/> {names.of(countryForHoliday(h))} · {holidayName(h,locale)}</p>)}
          {focus && showFlights && focusedFlights.map(f => <p key={f.number+f.departure}><a href={f.source} target="_blank" rel="noreferrer">{f.route} · {f.number}</a> <strong>{f.departure}–{f.arrival}{f.nextDay ? " (+1)" : ""}</strong></p>)}
          {focus && showFlights && !focusedFlights.length && <p>{t("Brak potwierdzonego wpisu w rozkładzie na ten dzień.","No verified schedule entry for this date.", "Нет проверенной записи расписания на эту дату.")}</p>}
          {!focus && <p>{countFlights ? t(`${countFlights} wpisów lotów bezpośrednich w tym miesiącu.`,`${countFlights} scheduled direct-flight entries this month.`, `${countFlights} записей прямых рейсов в этом месяце.`) : t("Brak zweryfikowanego rozkładu dla tego miesiąca.","No verified schedule for this month.", "Нет проверенного расписания на этот месяц.")}</p>}
          <a href={ESKY_LINK} target="_blank" rel="noreferrer">{t("Sprawdź aktualne loty w eSky","Check current flights on eSky", "Проверить актуальные рейсы на eSky")} ↗</a>
        </div>
      </div>
      <div className="stay-cal-notes">
        <p>{t("Rozkład orientacyjny (wybrane zweryfikowane loty bezpośrednie z Polski; stan na 29.12.2026). Godziny lokalne, +1 oznacza przylot kolejnego dnia. Brak wpisu nie oznacza braku lotu. Przed zakupem sprawdź u przewoźnika.", "Indicative timetable (selected verified direct flights from Poland; checked 29 Dec 2026). Local airport times, +1 means next-day arrival. No entry does not imply no flights. Check the airline before booking.", "Ориентировочное расписание (избранные проверенные прямые рейсы из Польши; проверено 29.12.2026). Время местное, +1 означает прилёт на следующий день. Отсутствие записи не означает отсутствия рейса. Перед покупкой уточните у авиакомпании.")} <a href="https://flyteam.jp/en/" target="_blank" rel="noreferrer">FlyTeam</a> · <a href="https://www.flight.info/" target="_blank" rel="noreferrer">Flight.info</a> · <a href="https://www.flightlist.io/pl/loty/poznan-poz-do-kutaisi-kut/" target="_blank" rel="noreferrer">FlightList</a>.</p>
        <p>{t("Święta ustawowe: ", "Statutory holidays: ", "Государственные праздники: ")}<a href="https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU20250000296/O/D20250296.pdf" target="_blank" rel="noreferrer">PL</a> · <a href="https://matsne.gov.ge/en/document/view/1155567" target="_blank" rel="noreferrer">GE</a> · {holidayCountries.filter(c=>c!=="PL"&&c!=="GE").map(c=><span key={c}><a href={holidaySources[c]} target="_blank" rel="noreferrer">{c}</a> · </span>)}<a href="https://manage.matsne.gov.ge/ka/document/view/7090519" target="_blank" rel="noreferrer">GE*</a>. {t("Weekendy wyróżniono oddzielnie; dodatkowe dni wolne mogą być ogłoszone później. Tła sezonowe: ilustracje AI, inspirowane Batumi.", "Weekends are marked separately; additional holidays may be announced later. Seasonal backgrounds: AI illustrations inspired by Batumi.", "Выходные выделены отдельно; дополнительные выходные могут объявляться позднее. Сезонные фоны — иллюстрации ИИ, вдохновлённые Батуми.")}</p>
        <p>{t("Wykaz międzynarodowy dotyczy 2027 r.; PL i GE mają też obliczane święta innych lat. W Ukrainie podczas stanu wojennego święta nie oznaczają dni wolnych; w Niemczech, Wielkiej Brytanii i Hiszpanii obowiązują różnice regionalne (lokalne święta Hiszpanii nie są ujęte). W Izraelu wykaz obejmuje główne święta i wybrane dni bankowe. SA i AE: daty świąt islamskich są orientacyjne i zależą od oficjalnych ogłoszeń; dodatkowe dni wolne mogą się różnić.", "International listings cover 2027; PL and GE also have calculated holidays for other years. Ukrainian holidays do not guarantee days off during martial law. Germany, the UK and Spain have regional differences (Spanish local holidays are not included). Israel includes major holidays and selected bank holidays. SA and AE: Islamic dates are estimates pending official announcements; additional days off may vary.", "Международный список на 2027 год; PL и GE — также расчёт праздников других лет. На Украине в период военного положения праздники не гарантируют выходные. В Германии, Великобритании и Испании есть региональные различия (местные праздники Испании не включены). Израиль: основные праздники и некоторые банковские выходные. SA и AE: даты исламских праздников ориентировочные, дополнительные выходные зависят от официальных решений.")}</p>
        <p>{t("Rezerwacja niepotwierdzona to wstępnie zablokowany termin po wysłaniu formularza. Sam wybór dat nie blokuje pobytu. Po potwierdzeniu przez gospodarza termin jest zajęty; po wygaśnięciu blokady wraca do dostępności, jeśli nie ma innej rezerwacji lub blokady.", "An unconfirmed booking is a provisional hold after submitting the form. Selecting dates alone does not reserve them. Once confirmed by the host, the dates are booked; once the hold expires, they become available unless another booking or block applies.", "Неподтверждённое бронирование — временная блокировка после отправки формы. Сам выбор дат не блокирует период. После подтверждения хозяином даты заняты; по истечении блокировки они освобождаются, если нет другой брони или блокировки.")}</p>
        <p>{t("Kalendarz pokazuje zajęte noce; dzień wyjazdu może być dniem przyjazdu kolejnego gościa. Ostateczne potwierdzenie dostępności następuje w formularzu.", "Calendar shows occupied nights; checkout can be the next guest's arrival day. Final availability is checked in the booking form.", "Календарь показывает занятые ночи; день выезда может быть днём заезда следующего гостя. Окончательная доступность проверяется в форме бронирования.")}</p>
      </div>
    </div>
  );
}
