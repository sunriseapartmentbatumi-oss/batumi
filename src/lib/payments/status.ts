import { z } from "zod";
import type { PaymentStatus } from "@/types/database";

export type PaymentPart = "deposit" | "balance";

export const PAYMENT_STATUSES: readonly PaymentStatus[] = ["not_required", "pending", "paid", "refunded", "failed"];

export const PART_LABELS: Record<PaymentPart, string> = { deposit: "Zaliczka", balance: "Całość" };

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  not_required: "nie dotyczy",
  pending: "oczekuje",
  paid: "wpłacona",
  refunded: "zwrócona",
  failed: "nieudana",
};

// Zgodne z funkcją SQL record_reservation_payment (supabase/migrations/20261208120000_reservation_payments.sql).
const transitions: Record<PaymentStatus, readonly PaymentStatus[]> = {
  not_required: ["pending", "paid"],
  pending: ["paid", "failed", "not_required"],
  failed: ["pending", "paid"],
  paid: ["refunded"],
  refunded: [],
};

export function canPaymentTransition(from: PaymentStatus, to: PaymentStatus): boolean {
  return transitions[from].includes(to);
}

export function paymentLabel(part: PaymentPart, status: PaymentStatus): string {
  return `${PART_LABELS[part]}: ${PAYMENT_STATUS_LABELS[status]}`;
}

type PaymentFields = { deposit_status?: PaymentStatus; balance_status?: PaymentStatus };

// Plakietka na liście: pusta, gdy migracji nie zastosowano albo płatności nie dotyczą rezerwacji.
export function paymentBadge(r: PaymentFields): string | null {
  if (!r.deposit_status || !r.balance_status) return null;
  const parts: string[] = [];
  if (r.deposit_status !== "not_required") parts.push(paymentLabel("deposit", r.deposit_status));
  if (r.balance_status !== "not_required") parts.push(paymentLabel("balance", r.balance_status));
  return parts.length ? parts.join(" · ") : null;
}

// Kwota wpisana w jednostkach głównych (np. "150,50") → jednostki mniejsze; null przy błędnym formacie.
export function parseAmountMinor(raw: string): number | null {
  const m = raw.trim().replace(/\s/g, "").match(/^(\d{1,9})(?:[.,](\d{1,2}))?$/);
  if (!m) return null;
  const minor = Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0") || 0);
  return minor > 0 ? minor : null;
}

export const paymentActionSchema = z.object({
  id: z.string().uuid(),
  part: z.enum(["deposit", "balance"]),
  to: z.enum(["pending", "paid", "failed", "not_required", "refunded"]),
  amount: z.string().max(20).optional(),
  method: z.string().trim().max(100).optional(),
  paidAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("")),
  note: z.string().trim().max(500).optional(),
});

export type PaymentOp = { value: string; part: PaymentPart; to: "paid" | "refunded"; label: string };

// Dozwolone operacje w jednym formularzu: wartość "część:cel" (np. "deposit:paid").
export function availableOps(r: { deposit_status: PaymentStatus; balance_status: PaymentStatus }): PaymentOp[] {
  const out: PaymentOp[] = [];
  for (const to of ["paid", "refunded"] as const) {
    for (const part of ["deposit", "balance"] as PaymentPart[]) {
      const st = part === "deposit" ? r.deposit_status : r.balance_status;
      if (canPaymentTransition(st, to)) out.push({ value: `${part}:${to}`, part, to, label: to === "paid" ? `${PART_LABELS[part]} wpłacona` : `Zwrot: ${PART_LABELS[part].toLowerCase()}` });
    }
  }
  return out;
}

export function parsePaymentOp(op: unknown): { part: PaymentPart; to: "paid" | "refunded" } | null {
  const m = typeof op === "string" ? /^(deposit|balance):(paid|refunded)$/.exec(op) : null;
  return m ? { part: m[1] as PaymentPart, to: m[2] as "paid" | "refunded" } : null;
}

// Suma netto z księgi (wpłaty minus zwroty) i pozostałość względem sumy rezerwacji, jeśli znana.
export function paymentTotals(ledger: { direction: string; amount_minor: number }[], total: number | null | undefined) {
  const paid = ledger.reduce((a, p) => a + (p.direction === "refund" ? -p.amount_minor : p.amount_minor), 0);
  return { paid, remaining: total == null ? null : Math.max(0, total - paid) };
}
