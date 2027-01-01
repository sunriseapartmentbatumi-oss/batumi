// Rozkład orientacyjny, nie dostępność miejsc. Każda reguła ma ograniczony okres ważności.
// Godziny lokalne obu lotnisk. Styczeń 2027 zweryfikowany ponownie 01.01.2027; pozostałe miesiące: 29.12.2026.
type FlightRule = { route: string; number: string; departure: string; arrival: string; nextDay?: true; from: string; to: string; weekdays: number[]; source: string };
const flyteam = (number: string) => "https://flyteam.jp/en/flightnumber/" + number;
const flightInfo = (number: string) => "https://www.flight.info/" + number;
function rule(route: string, number: string, departure: string, arrival: string, from: string, to: string, weekdays: number[], source = flyteam(number), nextDay?: true): FlightRule {
  return { route, number, departure, arrival, from, to, weekdays, source, nextDay };
}
const RULES: FlightRule[] = [
  rule("KTW-KUT", "W61199", "06:10", "12:35", "2026-12-29", "2027-03-27", [6]),
  rule("KTW-KUT", "W61199", "05:45", "12:10", "2026-12-29", "2027-01-12", [2,4]),
  rule("KTW-KUT", "W61199", "05:45", "12:10", "2027-01-19", "2027-03-23", [2]),
  rule("KTW-KUT", "W61199", "05:45", "12:10", "2027-03-18", "2027-03-25", [4]),
  rule("POZ-KUT", "W67942", "07:45", "14:25", "2026-12-29", "2027-03-27", [2,6]),
  rule("WAW-KUT", "W61575", "12:50", "19:20", "2026-12-29", "2027-03-26", [0,1,3,5]),
  rule("WAW-KUT", "W61575", "08:30", "15:00", "2026-12-29", "2027-02-25", [4]),
  rule("WAW-KUT", "W61575", "08:30", "15:00", "2027-03-25", "2027-03-25", [4]),
  rule("WAW-KUT", "W61451", "09:10", "14:35", "2027-03-28", "2027-10-30", [0,1,2,3,4,5,6]),
  rule("GDN-KUT", "W61711", "06:20", "12:05", "2027-03-30", "2027-10-30", [2,6], "https://flyteam.jp/en/airline_route/gdn_kut/flight_schedule/2027/04"),
  rule("POZ-KUT", "W65822", "08:45", "14:20", "2027-04-01", "2027-08-07", [2,4,6], "https://www.flightlist.io/pl/loty/poznan-poz-do-kutaisi-kut/"),
  rule("WRO-KUT", "W61809", "15:40", "21:10", "2027-03-28", "2027-10-27", [0,3]),
  rule("KTW-KUT", "W61111", "05:30", "10:45", "2027-03-28", "2027-07-20", [0,2,4,6]),
  rule("KTW-KUT", "W61111", "09:20", "14:35", "2027-05-03", "2027-10-29", [1,5]),
  rule("KTW-KUT", "W61111", "05:30", "10:45", "2027-07-21", "2027-09-28", [0,2,3,4,6]),
  rule("KTW-KUT", "W61111", "05:30", "10:45", "2027-09-30", "2027-10-30", [0,2,4,6]),
  rule("KTW-KUT", "W65818", "09:20", "14:35", "2027-09-29", "2027-09-29", [3], "https://flyteam.jp/en/airline_route/ktw_kut/flight_schedule/2027/09"),
  ...([
    ["LO723", "21:35", "04:20", "2027-01-01", "2027-02-06", [5,6]],
    ["LO723", "21:35", "04:20", "2027-02-12", "2027-02-12", [5]],
    ["LO723", "21:35", "04:20", "2027-02-13", "2027-02-27", [5,6]],
    ["LO723", "21:35", "04:20", "2027-03-05", "2027-03-06", [5,6]],
    ["LO723", "21:35", "04:20", "2027-03-12", "2027-03-20", [5,6]],
    ["LO723", "21:35", "04:20", "2027-03-26", "2027-03-27", [5,6]],
    ["LO723", "21:30", "03:10", "2027-03-28", "2027-04-06", [0,2,4]],
    ["LO725", "23:00", "05:40", "2027-01-03", "2027-01-10", [0,1,4]],
    ["LO725", "23:00", "05:40", "2027-01-14", "2027-01-21", [0,4]],
    ["LO725", "23:00", "05:40", "2027-01-18", "2027-01-25", [1]],
    ["LO725", "23:00", "05:40", "2027-01-31", "2027-02-25", [0,1,4]],
    ["LO725", "23:00", "05:40", "2027-02-28", "2027-03-07", [0,1,4]],
    ["LO725", "23:00", "05:40", "2027-03-25", "2027-03-25", [4]],
    ["LO725", "22:45", "04:25", "2027-03-29", "2027-04-05", [1,5,6]],
    ["LO725", "22:45", "04:25", "2027-04-07", "2027-04-23", [1,3,5,6]],
  ] as [string,string,string,string,string,number[]][]).map(([number, dep, arr, from, to, days]) => rule("WAW-TBS", number, dep, arr, from, to, days, flightInfo(number), true)),
];
export const FLIGHT_CHECKED = "2026-12-29";
const JANUARY_2027 = "2027-01";
const JANUARY_SOURCES: Record<string, string> = {
  "KTW-KUT": "https://flyteam.jp/en/airline_route/ktw_kut/flight_schedule/2027/01",
  "WAW-KUT": "https://flyteam.jp/en/airline_route/waw_kut/flight_schedule/2027/01",
  "POZ-KUT": "https://www.flightinformation.com/W67942-POZ-KUT",
};
export function flightCheckedForMonth(date: string) {
  return date.slice(0, 7) === JANUARY_2027 ? "2027-01-01" : FLIGHT_CHECKED;
}
export const ESKY_LINK = "https://www.esky.pl/tanie-loty/co/pl/co/ge/polska-gruzja";
export function flightsForDay(date: string) {
  const day = new Date(date).getUTCDay();
  return RULES.filter(r => r.from <= date && date <= r.to && r.weekdays.includes(day)).map(r => date.slice(0, 7) === JANUARY_2027 && JANUARY_SOURCES[r.route] ? { ...r, source: JANUARY_SOURCES[r.route] } : r).sort((a,b) => a.departure.localeCompare(b.departure));
}
