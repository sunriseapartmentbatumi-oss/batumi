import { NextResponse } from "next/server";
import { isCronAuthorized } from "@/lib/booking/reminder";
import { serverClient } from "@/lib/booking/server";

export const dynamic = "force-dynamic";

// Osobny harmonogram; brak zmian w harmonogramach rezerwacji. Preview nie uruchamia usuwania automatycznie.
export async function GET(req: Request) {
  if (!isCronAuthorized(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return new NextResponse("Unauthorized", {status: 401});
  }
  if ((req.headers.get("user-agent") ?? "").startsWith("vercel-cron") && process.env.VERCEL_ENV !== "production") {
    return NextResponse.json({skipped: "non_production_schedule"});
  }
  const db = serverClient();
  if (!db) return NextResponse.json({error: "config"}, {status: 500});
  try {
    const {data, error} = await db.rpc("purge_expired_apartment_reviews");
    if (error || typeof data !== "number") {
      console.error("[cron-error]", JSON.stringify({operation: "review_retention", code: error?.code ?? null}));
      return NextResponse.json({error: "failed"}, {status: 500});
    }
    return NextResponse.json({deleted: data}, {headers: {"Cache-Control": "no-store"}});
  } catch {
    console.error("[cron-error]", JSON.stringify({operation: "review_retention"}));
    return NextResponse.json({error: "failed"}, {status: 500});
  }
}
