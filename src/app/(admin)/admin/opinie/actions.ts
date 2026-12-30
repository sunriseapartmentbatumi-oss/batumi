"use server";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/session";
import { idSchema } from "@/lib/admin/logic";
import { reviewStatuses } from "@/lib/reviews/contract";
import { z } from "zod";

const statusSchema = z.enum(reviewStatuses);
const back = (status: string, msg: string): never => redirect(`/admin/opinie?status=${status}&msg=${msg}`);

export async function moderateReview(form: FormData) {
  const { db } = await requireAdmin();
  const id = idSchema.safeParse(form.get("id"));
  const from = statusSchema.safeParse(form.get("from"));
  const to = statusSchema.safeParse(form.get("to"));
  if (!id.success || !from.success || !to.success) return back("pending", "invalid");
  const { data, error } = await db.from("apartment_reviews").update({
    status: to.data,
    published_on: to.data === "published" ? new Date().toISOString().slice(0,10) : null,
  }).eq("id", id.data).eq("status", from.data).gt("retention_expires_at", new Date().toISOString()).select("id").maybeSingle();
  if (error || !data) return back(from.data, "error");
  return back(from.data, "saved");
}

export async function deleteRejectedReview(form: FormData) {
  const { db } = await requireAdmin();
  const id = idSchema.safeParse(form.get("id"));
  if (!id.success || form.get("confirm") !== "yes") return back("rejected", "invalid");
  const { data, error } = await db.from("apartment_reviews").delete()
    .eq("id", id.data).eq("status", "rejected").select("id").maybeSingle();
  if (error || !data) return back("rejected", "error");
  return back("rejected", "deleted");
}
