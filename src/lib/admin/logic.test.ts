import { describe, expect, it } from "vitest";
import { blockSchema, canTransition, effectiveStatus, statusTimestampColumn, toDateRange } from "./logic";

describe("admin logic", () => {
  it("pozwala potwierdzić i anulować oczekującą", () => {
    expect(canTransition("pending_payment", "confirmed")).toBe(true);
    expect(canTransition("pending_payment", "cancelled")).toBe(true);
  });
  it("nie wskrzesza wygasłych i anulowanych", () => {
    expect(canTransition("expired", "confirmed")).toBe(false);
    expect(canTransition("cancelled", "confirmed")).toBe(false);
    expect(canTransition("pending_payment", "completed")).toBe(false);
  });
  it("mapuje znaczniki czasu", () => {
    expect(statusTimestampColumn("confirmed")).toBe("confirmed_at");
    expect(statusTimestampColumn("expired")).toBeNull();
  });
  it("waliduje blokadę i buduje daterange", () => {
    expect(blockSchema.safeParse({ from: "2027-01-10", to: "2027-01-10" }).success).toBe(false);
    expect(blockSchema.safeParse({ from: "2027-01-10", to: "2027-01-12" }).success).toBe(true);
    expect(toDateRange("2027-01-10", "2027-01-12")).toBe("[2027-01-10,2027-01-12)");
  });
});

describe("effectiveStatus", () => {
  const now = new Date("2026-12-30T10:00:00Z");
  it("pending po holdzie → expired", () => {
    expect(effectiveStatus("pending_payment", "2026-12-05T21:26:00Z", now)).toBe("expired");
  });
  it("pending przed końcem holdu i inne statusy bez zmian", () => {
    expect(effectiveStatus("pending_payment", "2026-12-31T00:00:00Z", now)).toBe("pending_payment");
    expect(effectiveStatus("confirmed", "2026-12-05T21:26:00Z", now)).toBe("confirmed");
    expect(effectiveStatus("pending_payment", null, now)).toBe("pending_payment");
  });
});
