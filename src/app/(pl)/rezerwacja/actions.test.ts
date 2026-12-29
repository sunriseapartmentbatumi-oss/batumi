import { beforeEach, describe, expect, it, vi } from "vitest";

const rpc = vi.fn();
vi.mock("server-only", () => ({}));
let ipCounter = 0;
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": `10.0.0.${++ipCounter}` }) }));
vi.mock("@/lib/booking/server", () => ({
  serverClient: () => ({ rpc }),
  notifyByEmail: vi.fn(async () => ({ sent: true, reason: "ok" })),
  sendGuestEmail: vi.fn(async () => ({ sent: true, reason: "ok" })),
}));
vi.mock("@/lib/booking/owner-sms", () => ({ notifyOwnerBySms: vi.fn(async () => ({ sent: false, reason: "Timeout" })) }));

import { submitBooking } from "./actions";
import { notifyByEmail, sendGuestEmail } from "@/lib/booking/server";
import { notifyOwnerBySms } from "@/lib/booking/owner-sms";

function browserForm(over: Record<string, string> = {}, omit: string[] = []) {
  const f = new FormData();
  const base: Record<string, string> = {
    $ACTION_ID_abc: "",
    check_in: "2099-01-10", check_out: "2099-01-12", adults: "2", children: "0",
    first_name: "Jan", last_name: "Kowalski", email: "jan@example.com", phone: "+48123456789",
    message: "", website: "", form_started: String(Date.now() - 10_000), accept_terms: "on", accept_privacy: "on",
  };
  for (const [k, v] of Object.entries({ ...base, ...over })) if (!omit.includes(k)) f.set(k, v);
  return f;
}

beforeEach(() => {
  rpc.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("submitBooking", () => {
  it("zapisuje blokadę na 48 godzin i powiadamia właściciela, nawet gdy SMS się nie uda", async () => {
    rpc.mockResolvedValueOnce({ data: [], error: null }).mockResolvedValue({ data: "id", error: null });
    const r = await submitBooking({}, browserForm({ locale: "en" }));
    expect(r.ok).toBe(true);
    expect(r.reference).toMatch(/^BAT-/);
    expect(rpc).toHaveBeenCalledWith("create_pending_reservation", expect.objectContaining({ p_hold_minutes: 2880, p_guest_locale: "en" }));
    expect(Date.parse(r.summary!.holdExpiresAt) - Date.now()).toBeGreaterThan(48 * 3600000 - 2000);
    expect(notifyByEmail).toHaveBeenCalledWith(expect.stringContaining("Nowe zapytanie"), expect.stringContaining(r.reference!));
    expect(notifyOwnerBySms).toHaveBeenCalledWith(expect.stringContaining(r.reference!));
    expect(vi.mocked(notifyOwnerBySms).mock.calls.at(-1)?.[0]).not.toContain("jan@example.com");
    expect(sendGuestEmail).not.toHaveBeenCalled();
  });
  it("zapisuje nowe zgłoszenie także przed migracją", async () => {
    rpc.mockResolvedValueOnce({ data: [], error: null })
      .mockResolvedValueOnce({ error: { code: "PGRST202" } })
      .mockResolvedValueOnce({ data: "id", error: null });
    expect((await submitBooking({}, browserForm())).ok).toBe(true);
    expect(rpc).toHaveBeenCalledTimes(3);
    expect(rpc.mock.calls[2][1]).toHaveProperty("p_hold_minutes", 2880);
    expect(rpc.mock.calls[2][1]).not.toHaveProperty("p_guest_locale");
  });
  it("odrzuca zakres nachodzący na zajętą noc, nie wywołując zapisu", async () => {
    rpc.mockResolvedValue({ data: [{ check_in: "2099-01-11", check_out: "2099-01-13" }], error: null });
    const r = await submitBooking({}, browserForm());
    expect(r.ok).toBeFalsy();
    expect(r.fieldErrors?.check_out).toBe("Wybrany termin jest już zajęty.");
    expect(rpc).not.toHaveBeenCalledWith("create_pending_reservation", expect.anything());
  });
  it.each([
    { data: null, error: { code: "503" } },
    { data: "invalid", error: null },
    { data: [{ check_in: "2099-02-31", check_out: "2099-03-03" }], error: null },
  ])("nie zapisuje ani nie potwierdza, gdy odczyt zajętości jest niewiarygodny", async (result) => {
    rpc.mockResolvedValue(result);
    const r = await submitBooking({}, browserForm({ locale: "en" }));
    expect(r.ok).toBeFalsy();
    expect(r.error).toMatch(/availability/i);
    expect(rpc).not.toHaveBeenCalledWith("create_pending_reservation", expect.anything());
  });
  it("odrzuca jedną noc w publicznym formularzu, również gdy konfiguracji nie da się odczytać", async () => {
    const r = await submitBooking({}, browserForm({ check_out: "2099-01-11" }));
    expect(r.fieldErrors?.check_out).toBe("Minimalny pobyt to 2 noce");
    expect(rpc).not.toHaveBeenCalledWith("create_pending_reservation", expect.anything());
  });
  it("odrzuca przekroczony limit gości", async () => {
    const r = await submitBooking({}, browserForm({ adults: "3", children: "1" }));
    expect(r.fieldErrors?.adults).toMatch(/3 dorosłych/);
  });
  it("zawsze zwraca komunikat przy błędzie walidacji", async () => {
    const r = await submitBooking({}, browserForm({}, ["accept_terms"]));
    expect(r.fieldErrors?.accept_terms).toBeTruthy();
    expect(r.error).toBeTruthy();
    expect(r.values?.email).toBe("jan@example.com");
  });
  it("zwraca ogólny błąd gdy rpc rzuca wyjątek", async () => {
    rpc.mockRejectedValue(new Error("boom"));
    const r = await submitBooking({}, browserForm());
    expect(r.error).toBeTruthy();
  });
  it("mapuje zajęty termin", async () => {
    rpc.mockResolvedValueOnce({ data: [], error: null }).mockResolvedValue({ error: { code: "P0001", message: "dates_unavailable" } });
    const r = await submitBooking({}, browserForm());
    expect(r.error).toMatch(/zajęty/);
  });
  it("honeypot: udaje sukces, ale nic nie zapisuje", async () => {
    const r = await submitBooking({}, browserForm({ website: "http://spam" }));
    expect(r.ok).toBe(true);
    expect(rpc).not.toHaveBeenCalled();
  });
  it("zbyt szybkie wysłanie: ogólny błąd, bez zapisu", async () => {
    const r = await submitBooking({}, browserForm({ form_started: String(Date.now()) }));
    expect(r.ok).toBeUndefined();
    expect(r.error).toBeTruthy();
    expect(rpc).not.toHaveBeenCalled();
  });
  it("brak znacznika czasu traktowany jak bot", async () => {
    const r = await submitBooking({}, browserForm({}, ["form_started"]));
    expect(r.ok).toBeUndefined();
    expect(rpc).not.toHaveBeenCalled();
  });
});
