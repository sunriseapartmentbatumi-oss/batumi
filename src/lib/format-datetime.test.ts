import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime } from "./format-datetime";

describe("formatDateTime", () => {
  it("UTC → Asia/Tbilisi (UTC+4), bez sekund i mikrosekund", () => {
    expect(formatDateTime("2026-12-04T18:26:36.969213+00:00")).toBe("2026-12-04 22:26");
  });
  it("przechodzi na kolejny dzień", () => {
    expect(formatDateTime("2026-12-04T21:30:00Z")).toBe("2026-12-05 01:30");
  });
  it("strefa bez czasu letniego – to samo przesunięcie latem", () => {
    expect(formatDateTime("2026-07-01T10:00:00Z")).toBe("2026-07-01 14:00");
  });
  it("północ to 00:00, nie 24:00", () => {
    expect(formatDateTime("2026-12-04T20:00:00Z")).toBe("2026-12-05 00:00");
  });
  it("null/undefined/pusty/błędny → —", () => {
    expect(formatDateTime(null)).toBe("—");
    expect(formatDateTime(undefined)).toBe("—");
    expect(formatDateTime("")).toBe("—");
    expect(formatDateTime("nie-data")).toBe("—");
  });
});

describe("formatDate", () => {
  it("zwraca YYYY-MM-DD w strefie admina", () => {
    expect(formatDate("2026-12-04T12:00:00Z")).toBe("2026-12-04");
    expect(formatDate("2026-12-04T21:00:00Z")).toBe("2026-12-05");
    expect(formatDate(null)).toBe("—");
  });
});
