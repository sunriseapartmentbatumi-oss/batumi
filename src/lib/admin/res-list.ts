import type { ReservationStatus } from "@/types/database";
import type { ReservationFilters } from "./reports";

export const PAGE_SIZE = 25;

export const STATUS_ICONS: Record<ReservationStatus, string> = {
  pending_payment: "⏳",
  confirmed: "✓",
  cancelled: "✕",
  expired: "⌛",
  completed: "✔",
};

// Domyślny widok listy = aktywne (oczekujące + potwierdzone); "all" i pojedyncze statusy są jawnie wybierane.
export function resolveScope(raw: string | undefined, valid: string[]): string {
  if (!raw) return "active";
  return raw === "all" || raw === "active" || valid.includes(raw) ? raw : "active";
}

export function parsePage(raw: string | undefined): number {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= 100000 ? n : 1;
}

export function pageCount(total: number, size = PAGE_SIZE): number {
  return Math.max(1, Math.ceil(total / size));
}

export function clampPage(page: number, total: number, size = PAGE_SIZE): number {
  return Math.min(page, pageCount(total, size));
}

export function pageRange(page: number, size = PAGE_SIZE): [number, number] {
  return [(page - 1) * size, page * size - 1];
}

// Widok „aktywne" bez jawnego zakresu dat pokazuje tylko pobyty, które się jeszcze nie zakończyły.
export function withActiveWindow(f: ReservationFilters, today: string): ReservationFilters {
  return f.statuses && !f.from ? { ...f, from: today } : f;
}

export function listHref(params: Record<string, string | undefined>, page: number): string {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v) qs.set(k, v);
  if (page > 1) qs.set("page", String(page));
  const s = qs.toString();
  return `/admin/rezerwacje${s ? `?${s}` : ""}`;
}
