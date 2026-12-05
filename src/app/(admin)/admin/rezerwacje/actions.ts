"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canTransition, idSchema, reservationStatusSchema, statusTimestampColumn } from "@/lib/admin/logic";
import { recordEvent } from "@/lib/events";
import { logDbError } from "@/lib/diagnostics";
import { requireAdmin } from "@/lib/admin/session";
import { buildGuestConfirmationEmail, guestEmailEnabled } from "@/lib/booking/guest-email";
import { sendGuestEmail } from "@/lib/booking/server";
import { routePath } from "@/lib/i18n";
import { contact } from "@/lib/site";
import { siteUrl } from "@/lib/site-url";
import type { Reservation } from "@/types/database";

type AdminDb = Awaited<ReturnType<typeof requireAdmin>>["db"];
type ConfirmationRow = Pick<Reservation, "id" | "reference" | "status" | "guest_email" | "guest_first_name" | "guest_locale" | "check_in" | "check_out"> & {
  confirmation_email_sent_at?: string | null;
};

async function sendConfirmation(db: AdminDb, booking: ConfirmationRow) {
  if (booking.status !== "confirmed") return "transition";
  if (booking.confirmation_email_sent_at) return "confirmation-already-sent";
  if (booking.confirmation_email_sent_at === undefined || !guestEmailEnabled(process.env)) return "confirmation-inactive";

  try {
    const locale = booking.guest_locale === "en" ? "en" : "pl";
    const mail = buildGuestConfirmationEmail({
      reference: booking.reference, firstName: booking.guest_first_name,
      checkIn: booking.check_in, checkOut: booking.check_out, locale,
      statusUrl: `${siteUrl()}${routePath("status", locale)}`,
    });
    const sent = await sendGuestEmail(booking.guest_email, mail, {
      replyTo: contact.email,
      idempotencyKey: `booking-confirmation/${booking.id}`,
    });
    if (!sent.sent) {
      await recordEvent("email_error", "admin.sendConfirmation", { reason: sent.reason });
      return "confirmation-email-error";
    }
  } catch {
    await recordEvent("email_error", "admin.sendConfirmation", { reason: "exception" });
    return "confirmation-email-error";
  }

  try {
    const { error } = await db.from("reservations")
      .update({ confirmation_email_sent_at: new Date().toISOString() })
      .eq("id", booking.id).is("confirmation_email_sent_at", null);
    if (!error) return "confirmation-sent";
    await recordEvent("admin_action_error", "admin.markConfirmationSent", { code: error.code ?? null });
  } catch {
    await recordEvent("admin_action_error", "admin.markConfirmationSent", { reason: "exception" });
  }
  return "confirmation-not-recorded";
}

function finishConfirmation(id: string, message: string): never {
  const detail = `/admin/rezerwacje/${id}`;
  revalidatePath("/admin/rezerwacje");
  revalidatePath(detail);
  redirect(`${detail}?msg=${message}`);
}

export async function changeStatus(formData: FormData) {
  const { db } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  const to = reservationStatusSchema.safeParse(formData.get("to"));
  if (!id.success || !to.success) redirect("/admin/rezerwacje?msg=invalid");
  const { data: current } = await db.from("reservations").select("status").eq("id", id.data).maybeSingle();
  if (!current || !canTransition(current.status, to.data)) redirect("/admin/rezerwacje?msg=transition");
  const now = new Date().toISOString();
  const patch: Record<string, string | null> = { status: to.data };
  const col = statusTimestampColumn(to.data);
  if (col) patch[col] = now;
  if (to.data !== "pending_payment") patch.hold_expires_at = null;
  const update = db.from("reservations").update(patch).eq("id", id.data).eq("status", current.status);
  const filtered = to.data === "confirmed" ? update.gt("hold_expires_at", now) : update;
  const { data: updated, error } = await filtered.select("*").maybeSingle();
  if (error) {
    logDbError("admin.changeStatus", error, { to: to.data });
    await recordEvent("admin_action_error", "admin.changeStatus", { code: error.code ?? null });
    redirect("/admin/rezerwacje?msg=error");
  }
  if (!updated) {
    if (to.data === "confirmed") finishConfirmation(id.data, "transition");
    redirect("/admin/rezerwacje?msg=transition");
  }
  if (to.data === "confirmed") finishConfirmation(id.data, await sendConfirmation(db, updated));
  revalidatePath("/admin/rezerwacje");
  redirect("/admin/rezerwacje?msg=saved");
}

export async function retryConfirmationEmail(formData: FormData) {
  const { db } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  if (!id.success) redirect("/admin/rezerwacje?msg=invalid");
  const { data: booking, error } = await db.from("reservations").select("*").eq("id", id.data).maybeSingle();
  if (error) {
    await recordEvent("admin_action_error", "admin.retryConfirmationEmail", { code: error.code ?? null });
    finishConfirmation(id.data, "confirmation-load-error");
  }
  if (!booking) finishConfirmation(id.data, "transition");
  finishConfirmation(id.data, await sendConfirmation(db, booking));
}
