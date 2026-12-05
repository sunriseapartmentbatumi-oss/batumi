import "server-only";

export async function notifyOwnerBySms(body: string): Promise<{ sent: boolean; reason?: string } | null> {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_MESSAGING_SERVICE_SID, BOOKING_NOTIFY_SMS_TO } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_MESSAGING_SERVICE_SID || !BOOKING_NOTIFY_SMS_TO) return null;
  if (!/^AC[\da-f]{32}$/i.test(TWILIO_ACCOUNT_SID) || !/^\+[1-9]\d{6,14}$/.test(BOOKING_NOTIFY_SMS_TO)) {
    return { sent: false, reason: "Nieprawidłowy identyfikator konta Twilio lub numer odbiorcy." };
  }
  try {
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ To: BOOKING_NOTIFY_SMS_TO, MessagingServiceSid: TWILIO_MESSAGING_SERVICE_SID, Body: body }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return { sent: false, reason: `Twilio odpowiedział statusem ${res.status}.` };
    return { sent: true };
  } catch {
    return { sent: false, reason: "Błąd połączenia z Twilio." };
  }
}
