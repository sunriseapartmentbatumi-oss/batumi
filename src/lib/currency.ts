// Jedno miejsce konfiguracji waluty rozliczeń (D140). Kantor NBG i trasy w GEL korzystają z własnych kodów.
export const BOOKING_CURRENCY = "USD";

export function formatMoney(minor: number | null | undefined, currency: string = BOOKING_CURRENCY): string {
  return minor == null ? "—" : `${(minor / 100).toFixed(2)} ${currency}`;
}
