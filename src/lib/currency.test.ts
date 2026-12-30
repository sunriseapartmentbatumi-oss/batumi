import { describe, expect, it } from "vitest";
import { BOOKING_CURRENCY, formatMoney } from "./currency";

describe("currency", () => {
  it("domyślnie USD", () => expect(BOOKING_CURRENCY).toBe("USD"));
  it("formatuje kwoty w jednostkach mniejszych", () => {
    expect(formatMoney(5000)).toBe("50.00 USD");
    expect(formatMoney(15050, "PLN")).toBe("150.50 PLN");
    expect(formatMoney(null)).toBe("—");
  });
});
