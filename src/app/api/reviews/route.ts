import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { botVerdict, clientIp } from "@/lib/booking/guard";
import { serverClient } from "@/lib/booking/server";
import { publicReviewsSchema, reviewSchema } from "@/lib/reviews/contract";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };
const error = (code: string, status: number) => NextResponse.json({ error: code }, { status, headers });

export async function GET() {
  const db = serverClient();
  if (!db) return error("unavailable", 503);
  try {
    const result = await db.from("apartment_reviews")
      .select("id,display_name,rating,body,locale,published_on")
      .eq("status", "published").gt("retention_expires_at", new Date().toISOString()).order("published_on", { ascending: false }).order("created_at", { ascending: false }).limit(50);
    const parsed = publicReviewsSchema.safeParse(result.data);
    if (result.error || !parsed.success) return error("unavailable", 503);
    return NextResponse.json({ reviews: parsed.data }, { headers });
  } catch {
    return error("unavailable", 503);
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return error("invalid", 403);
  if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded")) return error("invalid", 415);
  if (Number(request.headers.get("content-length")) > 24000) return error("invalid", 413);
  let body: string;
  try { body = await request.text(); } catch { return error("invalid", 400); }
  if (body.length > 24000) return error("invalid", 413);
  const fields = new FormData();
  for (const [key, value] of new URLSearchParams(body)) fields.set(key, value);
  if (botVerdict(fields) !== "ok") return error("invalid", 400);
  const parsed = reviewSchema.safeParse(Object.fromEntries(fields.entries()));
  if (!parsed.success) return error("invalid", 400);
  const db = serverClient(), secret = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!db || !secret) return error("unavailable", 503);
  try {
    // Vercel forwarded address (platform header first); no raw IP or review body in logs.
    const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || clientIp(request.headers);
    const day = new Date().toISOString().slice(0, 10);
    const bucket = createHmac("sha256", secret).update("reviews/v1/" + day + "/" + ip).digest("hex");
    const v = parsed.data;
    const result = await db.rpc("submit_apartment_review", {
      p_bucket: bucket, p_rating: v.rating, p_display_name: v.name, p_body: v.text, p_locale: v.locale,
    });
    if (result.error || typeof result.data !== "boolean") return error("unavailable", 503);
    if (!result.data) return error("rateLimited", 429);
    return NextResponse.json({ ok: true }, { status: 201, headers });
  } catch {
    return error("unavailable", 503);
  }
}
