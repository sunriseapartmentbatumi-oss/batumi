import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const rpc = vi.fn();
vi.mock("@/lib/booking/server", () => ({serverClient: () => ({rpc})}));
import { GET } from "./route";

const request = (authorization?: string, userAgent?: string) => new Request("https://example.test/api/cron/retencja-opinii", {headers: {
  ...(authorization ? {authorization} : {}),
  ...(userAgent ? {"user-agent": userAgent} : {}),
}});
beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("CRON_SECRET", "test-secret");
  vi.stubEnv("VERCEL_ENV", "production");
});
afterEach(() => vi.unstubAllEnvs());

describe("retencja opinii (mock bazy)", () => {
  it("odmawia bez autoryzacji i nie uruchamia usuwania", async () => {
    expect((await GET(request())).status).toBe(401);
    expect((await GET(request("Bearer wrong"))).status).toBe(401);
    expect(rpc).not.toHaveBeenCalled();
  });
  it("nie uruchamia harmonogramu na preview", async () => {
    vi.stubEnv("VERCEL_ENV", "preview");
    expect(await (await GET(request("Bearer test-secret", "vercel-cron"))).json()).toEqual({skipped:"non_production_schedule"});
    expect(rpc).not.toHaveBeenCalled();
  });
  it("usuwa tylko przez dedykowane RPC, zwraca licznik", async () => {
    rpc.mockResolvedValue({data:2,error:null});
    expect(await (await GET(request("Bearer test-secret", "vercel-cron"))).json()).toEqual({deleted:2});
    expect(rpc).toHaveBeenCalledExactlyOnceWith("purge_expired_apartment_reviews");
  });
  it("nie deklaruje sukcesu po błędzie bazy", async () => {
    rpc.mockResolvedValue({data:null,error:{code:"mock"}});
    expect((await GET(request("Bearer test-secret"))).status).toBe(500);
  });
});
