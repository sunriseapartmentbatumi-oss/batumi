import Link from "next/link";
import { requireAdmin } from "@/lib/admin/session";
import { reviewStatuses, type ReviewStatus } from "@/lib/reviews/contract";
import { deleteRejectedReview, moderateReview } from "./actions";

export const dynamic = "force-dynamic";
const labels: Record<ReviewStatus, string> = { pending: "Oczekujące", published: "Opublikowane", rejected: "Odrzucone" };
const messages: Record<string, string> = {
  saved: "Zapisano zmianę.",
  deleted: "Usunięto opinię.",
  invalid: "Niepoprawne dane lub brak potwierdzenia.",
  error: "Nie udało się zmienić opinii. Odśwież stronę i spróbuj ponownie.",
};
const pageSize = 25;
type Review = {
  id: string; display_name: string | null; rating: number; body: string; locale: string; status: ReviewStatus; created_at: string;
};

export default async function ReviewsAdminPage({ searchParams }: {searchParams: Promise<{status?: string; msg?: string; page?: string}>}) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const status = reviewStatuses.find(s => s === sp.status) ?? "pending";
  const page = Math.max(1, Math.min(10000, Math.trunc(Number(sp.page)) || 1));
  const result = await db.from("apartment_reviews").select("id,display_name,rating,body,locale,status,created_at", { count: "exact" })
    .eq("status", status).order("created_at", { ascending: false }).range((page-1)*pageSize, page*pageSize-1);
  const items = (result.data ?? []) as Review[];
  const pages = Math.ceil((result.count ?? 0)/pageSize);
  return (
    <main>
      <h1>Opinie</h1>
      <p>Nowe wpisy nie są widoczne na stronie, dopóki administrator ich nie opublikuje. Nie weryfikujemy autorów według rezerwacji.</p>
      <p>Weryfikuj spam, dane prywatne i treści niezwiązane z apartamentem. Ocena negatywna sama w sobie nie jest powodem odrzucenia.</p>
      {sp.msg && messages[sp.msg] && <p role="status" className="admin-flash">{messages[sp.msg]}</p>}
      <nav aria-label="Status opinii" style={{display:"flex", gap:"0.6rem", flexWrap:"wrap"}}>
        {reviewStatuses.map(s => <Link className="btn-ghost" key={s} href={`/admin/opinie?status=${s}`} aria-current={status === s ? "page" : undefined}>{labels[s]}</Link>)}
      </nav>
      {result.error ? <p role="alert">Nie można odczytać opinii. Sprawdź migrację i konfigurację Supabase.</p> :
        items.length === 0 ? <p>Brak opinii w tym widoku.</p> : items.map(item =>
          <article key={item.id} className="card" style={{marginBlock:"1rem", overflowWrap:"anywhere"}}>
            <h2 dir="auto">{item.display_name || "Anonim"}</h2>
            <p><strong>{item.rating}/5</strong> · {item.locale.toUpperCase()} · <time dateTime={item.created_at}>{new Date(item.created_at).toLocaleString("pl-PL",{timeZone:"Asia/Tbilisi"})}</time> (Batumi)</p>
            <p dir="auto" style={{whiteSpace:"pre-wrap"}}>{item.body}</p>
            <form action={moderateReview} style={{display:"flex",flexWrap:"wrap",alignItems:"center",gap:"0.5rem"}}>
              <input type="hidden" name="id" value={item.id} />
              <input type="hidden" name="from" value={item.status} />
              {item.status !== "published" && <button name="to" value="published" type="submit">Opublikuj</button>}
              {item.status !== "rejected" && <button className="btn-ghost" name="to" value="rejected" type="submit">{item.status === "published" ? "Wycofaj i odrzuć" : "Odrzuć"}</button>}
              {item.status !== "pending" && <button className="btn-ghost" name="to" value="pending" type="submit">Przenieś do oczekujących</button>}
            </form>
            {item.status === "rejected" && <form action={deleteRejectedReview} style={{marginTop:"1rem"}}>
              <input type="hidden" name="id" value={item.id} />
              <label style={{display:"flex",alignItems:"center",gap:".4rem"}}><input type="checkbox" name="confirm" value="yes" required /> Potwierdzam trwałe usunięcie opinii</label>
              <button type="submit" className="btn-ghost">Usuń trwale</button>
            </form>}
          </article>)}
      {pages > 1 && <nav aria-label="Strony opinii" style={{display:"flex",gap:"1rem"}}>
        {page > 1 && <Link href={`/admin/opinie?status=${status}&page=${page-1}`}>← Poprzednia</Link>}
        <span>{page} / {pages}</span>
        {page < pages && <Link href={`/admin/opinie?status=${status}&page=${page+1}`}>Następna →</Link>}
      </nav>}
    </main>
  );
}
