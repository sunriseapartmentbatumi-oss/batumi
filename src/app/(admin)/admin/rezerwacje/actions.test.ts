import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({ from: vi.fn(), sendGuestEmail: vi.fn(), recordEvent: vi.fn() }));

vi.mock("@/lib/admin/session", () => ({ requireAdmin: async () => ({ db: { from: mocks.from } }) }));
vi.mock("@/lib/booking/server", () => ({ sendGuestEmail: mocks.sendGuestEmail }));
vi.mock("@/lib/events", () => ({ recordEvent: mocks.recordEvent }));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("next/navigation", () => ({ redirect: (url: string) => { throw new Error(url); } }));

import { changeStatus, retryConfirmationEmail } from "./actions";

const id = "bb82a8ca-74fa-4efb-979e-60ef30ca18f1";
const detail = `/admin/rezerwacje/${id}`;
const confirmed = {
  id, status: "confirmed", reference: "BAT-1234", guest_email: "guest@example.com", guest_first_name: "Guest",
  guest_locale: "en", check_in: "2099-05-01", check_out: "2099-05-03", confirmation_email_sent_at: null,
};

function query(data: unknown, error: unknown = null) {
  const builder = {
    select: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    gt: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    is: vi.fn().mockResolvedValue({ error }),
    maybeSingle: vi.fn().mockResolvedValue({ data, error }),
  };
  return builder;
}

function form(to = "confirmed") {
  const f = new FormData();
  f.set("id", id);
  f.set("to", to);
  return f;
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("GUEST_EMAIL_ENABLED", "true");
  vi.stubEnv("BOOKING_FROM_EMAIL", "welcome@example.com");
  vi.stubEnv("RESEND_API_KEY", "example");
});

afterEach(() => vi.unstubAllEnvs());

describe("potwierdzenie rezerwacji", () => {
  it("wysyła e-mail dopiero po zapisanej zmianie i zapisuje czas wysyłki", async () => {
    const update = query(confirmed);
    const sentAt = query(null);
    mocks.from.mockReturnValueOnce(query({ status: "pending_payment" })).mockReturnValueOnce(update).mockReturnValueOnce(sentAt);
    mocks.sendGuestEmail.mockResolvedValue({ sent: true });
    await expect(changeStatus(form())).rejects.toThrow(`${detail}?msg=confirmation-sent`);
    expect(update.eq).toHaveBeenCalledWith("status", "pending_payment");
    expect(update.gt).toHaveBeenCalledWith("hold_expires_at", expect.any(String));
    expect(mocks.sendGuestEmail).toHaveBeenCalledWith("guest@example.com", expect.objectContaining({ subject: "Booking confirmed – BAT-1234" }), {
      replyTo: expect.any(String), idempotencyKey: `booking-confirmation/${id}`,
    });
    expect(sentAt.update).toHaveBeenCalledWith({ confirmation_email_sent_at: expect.any(String) });
  });

  it("pomija wysyłkę, gdy blokada wygasła lub równoległa akcja zmieniła status", async () => {
    mocks.from.mockReturnValueOnce(query({ status: "pending_payment" })).mockReturnValueOnce(query(null));
    await expect(changeStatus(form())).rejects.toThrow(`${detail}?msg=transition`);
    expect(mocks.sendGuestEmail).not.toHaveBeenCalled();
  });

  it("potwierdza rezerwację przed migracją, a panel pokazuje nieaktywną wysyłkę", async () => {
    mocks.from.mockReturnValueOnce(query({ status: "pending_payment" }))
      .mockReturnValueOnce(query({ ...confirmed, confirmation_email_sent_at: undefined }));
    await expect(changeStatus(form())).rejects.toThrow(`${detail}?msg=confirmation-inactive`);
    expect(mocks.sendGuestEmail).not.toHaveBeenCalled();
  });

  it("zgłasza błąd e-maila po zatwierdzeniu i pozwala użyć tego samego klucza przy ponowieniu", async () => {
    mocks.from.mockReturnValueOnce(query({ status: "pending_payment" })).mockReturnValueOnce(query(confirmed))
      .mockReturnValueOnce(query(confirmed)).mockReturnValueOnce(query(null));
    mocks.sendGuestEmail.mockResolvedValueOnce({ sent: false, reason: "Błąd połączenia" }).mockResolvedValueOnce({ sent: true });
    await expect(changeStatus(form())).rejects.toThrow(`${detail}?msg=confirmation-email-error`);
    await expect(retryConfirmationEmail(form())).rejects.toThrow(`${detail}?msg=confirmation-sent`);
    expect(mocks.sendGuestEmail.mock.calls[0][2]).toEqual(mocks.sendGuestEmail.mock.calls[1][2]);
  });

  it("nie ponawia wysyłki dla zapisanej wiadomości ani odwołanej rezerwacji", async () => {
    mocks.from.mockReturnValueOnce(query({ ...confirmed, confirmation_email_sent_at: "2026-12-05T12:00:00Z" }))
      .mockReturnValueOnce(query({ ...confirmed, status: "cancelled" }));
    await expect(retryConfirmationEmail(form())).rejects.toThrow(`${detail}?msg=confirmation-already-sent`);
    await expect(retryConfirmationEmail(form())).rejects.toThrow(`${detail}?msg=transition`);
    expect(mocks.sendGuestEmail).not.toHaveBeenCalled();
  });
});
