import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { notifyOwnerBySms } from "./owner-sms";

vi.mock("server-only", () => ({}));

const fetchSms = vi.fn();
const account = "AC" + "0".repeat(32);
const service = "MG" + "1".repeat(32);
const owner = "+12025550123";

beforeEach(() => {
  fetchSms.mockReset();
  vi.stubGlobal("fetch", fetchSms);
  vi.stubEnv("BOOKING_NOTIFY_SMS_TO", owner);
  vi.stubEnv("TWILIO_ACCOUNT_SID", account);
  vi.stubEnv("TWILIO_AUTH_TOKEN", "test-token");
  vi.stubEnv("TWILIO_MESSAGING_SERVICE_SID", service);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("SMS do właściciela", () => {
  it("przekazuje alert na skonfigurowany numer przez Twilio", async () => {
    fetchSms.mockResolvedValue(new Response(null, { status: 201 }));
    const body = "Sunrise Batumi: nowe zapytanie BAT-1234.";
    await expect(notifyOwnerBySms(body)).resolves.toEqual({ sent: true });
    const [url, options] = fetchSms.mock.calls[0];
    expect(url).toBe(`https://api.twilio.com/2010-04-01/Accounts/${account}/Messages.json`);
    expect(options.method).toBe("POST");
    expect(options.body.get("To")).toBe(owner);
    expect(options.body.get("Body")).toBe(body);
    expect(options.body.get("MessagingServiceSid")).toBe(service);
  });

  it("pomija wysyłkę bez prywatnego numeru odbiorcy", async () => {
    vi.stubEnv("BOOKING_NOTIFY_SMS_TO", undefined);
    await expect(notifyOwnerBySms("Test")).resolves.toBeNull();
    expect(fetchSms).not.toHaveBeenCalled();
  });

  it("zwraca techniczny błąd bez odpowiedzi zawierającej dane odbiorcy", async () => {
    fetchSms.mockResolvedValue(new Response(owner, { status: 400 }));
    await expect(notifyOwnerBySms("Test")).resolves.toEqual({ sent: false, reason: "Twilio odpowiedział statusem 400." });
  });
});
