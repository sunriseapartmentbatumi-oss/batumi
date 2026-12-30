import { describe, expect, it } from "vitest";
import { clampPage, listHref, pageCount, pageRange, parsePage, resolveScope, withActiveWindow } from "./res-list";
import { parseFilters } from "./reports";

describe("lista rezerwacji", () => {
  it("domyślny zakres to aktywne", () => {
    const valid = ["confirmed", "expired"];
    expect(resolveScope(undefined, valid)).toBe("active");
    expect(resolveScope("all", valid)).toBe("all");
    expect(resolveScope("expired", valid)).toBe("expired");
    expect(resolveScope("zzz", valid)).toBe("active");
  });
  it("status active daje filtr statuses", () => {
    expect(parseFilters({ status: "active" }).statuses).toEqual(["pending_payment", "confirmed"]);
    expect(parseFilters({ status: "all" })).toEqual({});
  });
  it("paginacja", () => {
    expect(parsePage("0")).toBe(1);
    expect(parsePage("abc")).toBe(1);
    expect(parsePage("3")).toBe(3);
    expect(pageCount(0)).toBe(1);
    expect(pageCount(25)).toBe(1);
    expect(pageCount(26)).toBe(2);
    expect(clampPage(9, 60)).toBe(3);
    expect(pageRange(2)).toEqual([25, 49]);
  });
  it("okno aktywnych tylko bez jawnego from", () => {
    const f = parseFilters({ status: "active" });
    expect(withActiveWindow(f, "2026-12-04").from).toBe("2026-12-04");
    expect(withActiveWindow({ ...f, from: "2026-01-01" }, "2026-12-04").from).toBe("2026-01-01");
    expect(withActiveWindow({ status: "expired" }, "2026-12-04").from).toBeUndefined();
  });
  it("listHref zachowuje filtry i pomija page=1", () => {
    expect(listHref({ status: "all", q: "ab" }, 1)).toBe("/admin/rezerwacje?status=all&q=ab");
    expect(listHref({ status: "active", q: undefined }, 3)).toBe("/admin/rezerwacje?status=active&page=3");
  });
});
