import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const rpc = vi.fn(), from = vi.fn(), select = vi.fn(), eq = vi.fn(), gt = vi.fn(), order = vi.fn(), limit = vi.fn();
vi.mock("@/lib/booking/server", () => ({serverClient: () => ({rpc,from})}));
import { GET, POST } from "./route";

function request(patch: Record<string,string> = {}, headers: Record<string,string> = {}) {
  const values = { name: "", text: "Wpis testowy, tylko w pamięci testu", rating: "3", locale: "pl", consent: "yes", website: "", form_started: String(Date.now()-10000), ...patch };
  return new Request("https://example.test/api/reviews", {method:"POST",body:new URLSearchParams(values),headers:{"x-vercel-forwarded-for":"192.0.2.1",...headers}});
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "unit-test-key");
  from.mockReturnValue({select});
  select.mockReturnValue({eq});
  eq.mockReturnValue({gt});
  gt.mockReturnValue({order});
  order.mockReturnValue({order,limit});
});
afterEach(() => vi.unstubAllEnvs());

describe("API opinii (mock bazy)", () => {
  it("odczytuje wyłącznie opublikowane opinie i zwraca pustą listę bez przykładów", async () => {
    limit.mockResolvedValue({data:[],error:null});
    const result = await GET();
    expect(result.status).toBe(200);
    expect(await result.json()).toEqual({reviews:[]});
    expect(eq).toHaveBeenCalledWith("status","published");
    expect(gt).toHaveBeenCalledWith("retention_expires_at",expect.any(String));
    expect(select).toHaveBeenCalledWith("id,display_name,rating,body,locale,published_on");
  });
  it("odróżnia niedostępność od pustej listy", async () => {
    limit.mockResolvedValue({data:null,error:{code:"mock"}});
    expect((await GET()).status).toBe(503);
  });
  it("zapisuje wyłącznie przez RPC, bez kontaktów, surowego IP i prawa publikacji", async () => {
    rpc.mockResolvedValue({data:true,error:null});
    expect((await POST(request())).status).toBe(201);
    expect(rpc).toHaveBeenCalledWith("submit_apartment_review", {
      p_bucket:expect.stringMatching(/^[0-9a-f]{64}$/),
      p_rating:3,p_display_name:"",p_body:"Wpis testowy, tylko w pamięci testu",p_locale:"pl",
    });
    expect(JSON.stringify(rpc.mock.calls)).not.toContain("192.0.2.1");
  });
  it("nie zapisuje bota, błędnej oceny, danych kontaktowych ani żądania cross-site", async () => {
    for (const req of [request({website:"spam"}),request({rating:"6"}),request({text:"Kontakt: x@example.org"}),request({form_started:String(Date.now())}),request({},{"sec-fetch-site":"cross-site"})]) {
      expect((await POST(req)).status).toBeGreaterThanOrEqual(400);
    }
    expect(rpc).not.toHaveBeenCalled();
  });
  it("obsługuje wspólny limit transakcyjny", async () => {
    rpc.mockResolvedValue({data:false,error:null});
    expect((await POST(request())).status).toBe(429);
  });
  it("nie daje fałszywego potwierdzenia po błędzie bazy", async () => {
    rpc.mockResolvedValue({data:null,error:{code:"mock"}});
    expect((await POST(request())).status).toBe(503);
  });
});
