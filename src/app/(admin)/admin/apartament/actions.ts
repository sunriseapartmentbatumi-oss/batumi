"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { amenitySchema, idSchema, propertySchema } from "@/lib/admin/logic";
import { recordEvent } from "@/lib/events";
import { logDbError } from "@/lib/diagnostics";
import { requireAdmin } from "@/lib/admin/session";

const back = (msg: string) => redirect(`/admin/apartament?msg=${msg}`);

export async function saveProperty(formData: FormData) {
  const { db } = await requireAdmin();
  const parsed = propertySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) back(`invalid&detail=${encodeURIComponent(parsed.error.issues[0]?.message ?? "")}`);
  const { data: existing } = await db.from("properties").select("id").order("created_at").limit(1).maybeSingle();
  const p = parsed.data!;
  const settings = {
    ...(p.minimum_stay_nights ? { minimum_stay_nights: p.minimum_stay_nights } : {}),
    season_start: p.season_start || null,
    season_end: p.season_end || null,
  };
  const save = (extra: Record<string, unknown>) =>
    existing ? db.from("properties").update({ name: p.name, ...extra }).eq("id", existing.id) : db.from("properties").insert({ name: p.name, ...extra });
  let res = await save(settings);
  // Przed migracją brak kolumn sezonu: zapisz nazwę i minimum, a sezon pomiń z jasnym komunikatem.
  let seasonSkipped = false;
  if (res.error && /season_/.test(res.error.message ?? "")) {
    seasonSkipped = Boolean(p.season_start);
    res = await save(p.minimum_stay_nights ? { minimum_stay_nights: p.minimum_stay_nights } : {});
  }
  if (res.error) {
    logDbError("admin.saveProperty", res.error);
    await recordEvent("admin_action_error", "admin.saveProperty", { code: res.error.code ?? null });
  }
  revalidatePath("/admin/apartament");
  back(res.error ? "error" : seasonSkipped ? "noseason" : "saved");
}

export async function addAmenity(formData: FormData) {
  const { db } = await requireAdmin();
  const parsed = amenitySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) back("invalid");
  const { data: property } = await db.from("properties").select("id").order("created_at").limit(1).maybeSingle();
  if (!property) back("noproperty");
  const res = await db.from("amenities").insert({ property_id: property!.id, name: parsed.data!.name });
  if (res.error) {
    logDbError("admin.addAmenity", res.error);
    await recordEvent("admin_action_error", "admin.addAmenity", { code: res.error.code ?? null });
  }
  revalidatePath("/admin/apartament");
  back(res.error ? "error" : "saved");
}

export async function deleteAmenity(formData: FormData) {
  const { db } = await requireAdmin();
  const id = idSchema.safeParse(formData.get("id"));
  if (!id.success) back("invalid");
  const res = await db.from("amenities").delete().eq("id", id.data!);
  if (res.error) {
    logDbError("admin.deleteAmenity", res.error);
    await recordEvent("admin_action_error", "admin.deleteAmenity", { code: res.error.code ?? null });
  }
  revalidatePath("/admin/apartament");
  back(res.error ? "error" : "saved");
}
