import { addDays, type CalendarItem } from "./reports";

// Tydzień ma 14 półkolumn: dzień i zajmuje półkolumny 2i+1 (pierwsza połowa) i 2i+2 (druga połowa).
// Pobyt [from, to) zaczyna się w drugiej połowie dnia przyjazdu i kończy w pierwszej połowie dnia wyjazdu.
export type PlacedBar = {
  item: CalendarItem;
  startCol: number; // 1..14, włącznie
  endCol: number; // 1..14, włącznie
  lane: number;
  continuesBefore: boolean;
  continuesAfter: boolean;
};

export function layoutWeek(weekStart: string, items: CalendarItem[]): PlacedBar[] {
  const weekEnd = addDays(weekStart, 7);
  const dayIndex = (iso: string) => Math.round((Date.parse(`${iso}T00:00:00Z`) - Date.parse(`${weekStart}T00:00:00Z`)) / 86_400_000);
  const bars: Omit<PlacedBar, "lane">[] = [];
  for (const item of [...items].sort((a, b) => a.from.localeCompare(b.from) || a.to.localeCompare(b.to))) {
    if (!(item.from < weekEnd && item.to > weekStart)) continue;
    const before = item.from < weekStart;
    const after = item.to > weekEnd;
    const startCol = before ? 1 : dayIndex(item.from) * 2 + 2;
    const endCol = after ? 14 : dayIndex(item.to) * 2 + 1;
    if (endCol < startCol) continue;
    bars.push({ item, startCol, endCol, continuesBefore: before, continuesAfter: after });
  }
  const laneEnds: number[] = [];
  return bars.map((b) => {
    let lane = laneEnds.findIndex((end) => end < b.startCol);
    if (lane === -1) lane = laneEnds.length;
    laneEnds[lane] = b.endCol;
    return { ...b, lane };
  });
}

export function itemsInMonth(items: CalendarItem[], month: string): CalendarItem[] {
  const first = `${month}-01`;
  const next = `${addDays(`${month}-28`, 4).slice(0, 7)}-01`;
  return items.filter((i) => i.from < next && i.to > first).sort((a, b) => a.from.localeCompare(b.from));
}

// Krótka etykieta godziny wygaśnięcia holdu w czasie Batumi, np. „05.12, 14:30”.
export function formatHoldShort(iso: string): string {
  return new Intl.DateTimeFormat("pl-PL", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tbilisi" }).format(new Date(iso));
}

export function todayInBatumi(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tbilisi" }).format(now);
}
