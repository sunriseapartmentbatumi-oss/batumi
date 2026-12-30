import { describe, expect, it } from "vitest";
import { buildMonthlyStatsEmail, buildPendingDigestEmail, computeMonthStats, isLastDayOfMonth, monthBounds, nightsInMonth } from "./admin-reports";

describe("isLastDayOfMonth (Asia/Tbilisi)", () => {
  it("ostatni dzień miesiąca wg czasu Batumi", () => {
    expect(isLastDayOfMonth(new Date("2026-12-31T18:00:00Z"))).toBe(true);
    expect(isLastDayOfMonth(new Date("2026-12-30T18:00:00Z"))).toBe(false);
    expect(isLastDayOfMonth(new Date("2027-02-28T18:00:00Z"))).toBe(true);
    expect(isLastDayOfMonth(new Date("2028-02-28T18:00:00Z"))).toBe(false);
    expect(isLastDayOfMonth(new Date("2028-02-29T18:00:00Z"))).toBe(true);
    expect(isLastDayOfMonth(new Date("2026-04-30T18:00:00Z"))).toBe(true);
  });
  it("uwzględnia strefę: 20:30 UTC 30.12 to 00:30 31.12 w Batumi", () => {
    expect(isLastDayOfMonth(new Date("2026-12-30T20:30:00Z"))).toBe(true);
  });
});

describe("monthBounds / nightsInMonth", () => {
  it("liczba dni", () => {
    expect(monthBounds("2027-02").days).toBe(28);
    expect(monthBounds("2026-12")).toEqual({ start: "2026-12-01", end: "2027-01-01", days: 31 });
  });
  it("pobyt wewnątrz miesiąca", () => {
    expect(nightsInMonth("2026-12-10", "2026-12-15", "2026-12")).toBe(5);
  });
  it("pobyt przecinający granicę miesięcy liczy noce proporcjonalnie", () => {
    expect(nightsInMonth("2026-12-29", "2027-01-03", "2026-12")).toBe(3);
    expect(nightsInMonth("2026-12-29", "2027-01-03", "2027-01")).toBe(2);
  });
  it("wymeldowanie 1. dnia nie daje nocy w nowym miesiącu", () => {
    expect(nightsInMonth("2026-12-30", "2027-01-01", "2027-01")).toBe(0);
  });
  it("pobyt poza miesiącem", () => {
    expect(nightsInMonth("2026-11-01", "2026-11-05", "2026-12")).toBe(0);
  });
});

describe("computeMonthStats", () => {
  it("liczy statusy i obłożenie tylko z potwierdzonych/zakończonych", () => {
    const created = [{ status: "confirmed" }, { status: "completed" }, { status: "expired" }, { status: "expired" }, { status: "cancelled" }, { status: "pending_payment" }];
    const stays = [
      { status: "confirmed", check_in: "2026-12-29", check_out: "2027-01-03" },
      { status: "completed", check_in: "2026-12-01", check_out: "2026-12-04" },
      { status: "expired", check_in: "2026-12-10", check_out: "2026-12-20" },
      { status: "pending_payment", check_in: "2026-12-05", check_out: "2026-12-07" },
    ];
    const s = computeMonthStats("2026-12", created, stays);
    expect(s).toMatchObject({ inquiries: 6, confirmed: 2, expired: 2, cancelled: 1, pending: 1, occupiedNights: 6, nightsInMonth: 31 });
    expect(s.occupancyPercent).toBe(19.4);
  });
  it("pusty miesiąc", () => {
    expect(computeMonthStats("2027-02", [], []).occupancyPercent).toBe(0);
  });
});

describe("maile", () => {
  it("statystyki bez danych osobowych", () => {
    const m = buildMonthlyStatsEmail(computeMonthStats("2026-12", [{ status: "confirmed" }], [{ status: "confirmed", check_in: "2026-12-01", check_out: "2026-12-04" }]));
    expect(m.subject).toContain("2026-12");
    expect(m.text).toContain("9.7%");
  });
  it("lista oczekujących z linkiem", () => {
    const m = buildPendingDigestEmail([{ id: "abc", reference: "BAT-ABCDEFGH", check_in: "2027-01-10", check_out: "2027-01-12", hold_expires_at: "2026-12-31T10:00:00Z" }], "https://x.pl");
    expect(m.subject).toBe("Oczekujące rezerwacje: 1");
    expect(m.text).toContain("https://x.pl/admin/rezerwacje/abc");
    expect(m.text).toContain("BAT-ABCDEFGH");
  });
});
