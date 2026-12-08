import { describe, expect, it } from "vitest";
import { canPaymentTransition, paymentBadge, paymentLabel, parseAmountMinor } from "./status";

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
