import { NextResponse } from "next/server";
import { georgiaDay, nbgApi, parseNbgRates } from "@/lib/exchange-rates";

export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const now=new Date();
    const url=new URL(nbgApi);
    url.searchParams.set("date",georgiaDay(now));
    const response=await fetch(url,{
      next:{revalidate:900},
      signal:AbortSignal.timeout(8000),
      headers:{Accept:"application/json"},
    });
    if(!response.ok) throw new Error("rates-unavailable");
    const result=parseNbgRates(await response.json(),now);
    if(!result) throw new Error("rates-unavailable");
    return NextResponse.json(result,{headers:{"Cache-Control":"public, s-maxage=300"}});
  } catch {
    return NextResponse.json({error:"rates-unavailable"},{status:503,headers:{"Cache-Control":"no-store"}});
  }
}
