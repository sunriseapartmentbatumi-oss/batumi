import { describe, expect, it } from "vitest";
import { canAddGuest, checkRange, guestsAllowed, isNightBlocked } from "@/lib/booking/range";

const ranges = [{ check_in: "2027-06-10", check_out: "2027-06-15" }];
const today = "2027-01-01";

describe("checkRange", () => {
  it("dopuszcza wyjazd w dniu przyjazdu następnego gościa i przyjazd w dniu jego wyjazdu", () => {
    expect(checkRange("2027-06-08", "2027-06-10", ranges, today)).toEqual({ ok: true, nights: 2 });
    expect(checkRange("2027-06-15", "2027-06-17", ranges, today)).toEqual({ ok: true, nights: 2 });
  });
  it("odrzuca zakres z zajętą nocą w środku", () => {
    expect(checkRange("2027-06-08", "2027-06-12", ranges, today)).toEqual({ ok: false, reason: "conflict" });
    expect(checkRange("2027-06-05", "2027-06-20", ranges, today)).toEqual({ ok: false, reason: "conflict" });
  });
  it("odrzuca przeszłość i odwrotną kolejność", () => {
    expect(checkRange("2026-12-30", "2027-01-02", ranges, today)).toEqual({ ok: false, reason: "past" });
    expect(checkRange("2027-02-05", "2027-02-05", ranges, today)).toEqual({ ok: false, reason: "order" });
  });
  it("zajęta jest noc przyjazdu, nie dzień wyjazdu", () => {
    expect(isNightBlocked("2027-06-10", ranges)).toBe(true);
    expect(isNightBlocked("2027-06-15", ranges)).toBe(false);
  });
});

describe("limity gości", () => {
  it("3 dorosłych albo 2 dorosłych z 2 dzieci", () => {
    expect(guestsAllowed(3, 0)).toBe(true);
    expect(guestsAllowed(2, 2)).toBe(true);
    expect(guestsAllowed(4, 0)).toBe(false);
    expect(guestsAllowed(3, 1)).toBe(false);
    expect(guestsAllowed(2, 3)).toBe(false);
    expect(guestsAllowed(0, 0)).toBe(false);
  });
  it("liczniki respektują limit", () => {
    expect(canAddGuest("adults", 3, 0)).toBe(false);
    expect(canAddGuest("children", 3, 0)).toBe(false);
    expect(canAddGuest("children", 2, 1)).toBe(true);
  });
});
