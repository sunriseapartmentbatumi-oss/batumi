import { logDbError } from "@/lib/diagnostics";

type Rpc = { rpc: (fn: string) => PromiseLike<{ data: unknown; error: { code?: string; message?: string; details?: string; hint?: string } | null }> };

// Leniwe wygasanie holdów (D063) wołane przy odczycie w adminie; błąd jest logowany, a UI i tak pokazuje „Wygasła" (effectiveStatus).
export async function expireStaleHolds(db: Rpc) {
  try {
    const { error } = await db.rpc("admin_expire_stale_reservations");
    if (error) logDbError("admin_expire_stale_reservations", error);
  } catch (e) {
    logDbError("admin_expire_stale_reservations", { message: e instanceof Error ? e.message : "unknown" });
  }
}
