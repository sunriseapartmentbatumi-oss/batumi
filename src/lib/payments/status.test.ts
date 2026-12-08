import { describe, expect, it } from "vitest";
import { availableOps, parsePaymentOp, paymentTotals, canPaymentTransition, paymentBadge, paymentLabel, parseAmountMinor } from "./status";

describe("przejścia płatności", () => {
  it("dopuszcza tylko zdefiniowane przejścia", () => {
    expect(canPaymentTransition("not_required", "paid")).toBe(true);
    expect(canPaymentTransition("pending", "paid")).toBe(true);
    expect(canPaymentTransition("paid", "refunded")).toBe(true);
    expect(canPaymentTransition("paid", "pending")).toBe(false);
    expect(canPaymentTransition("paid", "paid")).toBe(false);
    expect(canPaymentTransition("refunded", "paid")).toBe(false);
  });
  it("etykiety", () => {
    expect(paymentLabel("deposit", "pending")).toBe("Zaliczka: oczekuje");
    expect(paymentLabel("balance", "paid")).toBe("Całość: wpłacona");
  });
  it("plakietka: brak przed migracją i dla not_required", () => {
    expect(paymentBadge({})).toBeNull();
    expect(paymentBadge({ deposit_status: "not_required", balance_status: "not_required" })).toBeNull();
    expect(paymentBadge({ deposit_status: "paid", balance_status: "pending" })).toBe("Zaliczka: wpłacona · Całość: oczekuje");
  });
  it("parsuje kwoty", () => {
    expect(parseAmountMinor("150,5")).toBe(15050);
    expect(parseAmountMinor("20")).toBe(2000);
    expect(parseAmountMinor("0")).toBeNull();
    expect(parseAmountMinor("-5")).toBeNull();
    expect(parseAmountMinor("1.234")).toBeNull();
    expect(parseAmountMinor("abc")).toBeNull();
  });
});

describe("formularz płatności", () => {
  it("pokazuje tylko dozwolone operacje", () => {
    expect(availableOps({ deposit_status: "not_required", balance_status: "not_required" }).map((o) => o.value)).toEqual(["deposit:paid", "balance:paid"]);
    expect(availableOps({ deposit_status: "paid", balance_status: "paid" }).map((o) => o.value)).toEqual(["deposit:refunded", "balance:refunded"]);
    expect(availableOps({ deposit_status: "refunded", balance_status: "refunded" })).toEqual([]);
  });
  it("parsuje operację i liczy sumy", () => {
    expect(parsePaymentOp("deposit:paid")).toEqual({ part: "deposit", to: "paid" });
    expect(parsePaymentOp("deposit:failed")).toBeNull();
    expect(paymentTotals([{ direction: "payment", amount_minor: 500 }, { direction: "refund", amount_minor: 100 }], 1000)).toEqual({ paid: 400, remaining: 600 });
    expect(paymentTotals([], null).remaining).toBeNull();
  });
});
