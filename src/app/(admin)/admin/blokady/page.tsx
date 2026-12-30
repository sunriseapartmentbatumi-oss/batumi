import { requireAdmin } from "@/lib/admin/session";
import { addBlock, deleteBlock } from "./actions";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  saved: "Zapisano.",
  invalid: "Niepoprawne dane.",
  error: "Błąd zapisu.",
  noproperty: "Najpierw utwórz apartament (Apartament).",
};

export default async function BlocksPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db } = await requireAdmin();
  const { data } = await db.from("calendar_blocks").select("id,blocked_during,reason").order("created_at", { ascending: false });
  return (
    <main>
      <h1>Blokady terminów</h1>
      {msg && messages[msg] && <p role="status" className="admin-flash">{messages[msg]}</p>}
      <form action={addBlock} className="card admin-form">
        <label className="field"><span className="field-label">Od (pierwsza zablokowana noc)</span><input type="date" name="from" required /></label>
        <label className="field"><span className="field-label">Do (dzień wyjazdu)</span><input type="date" name="to" required /></label>
        <label className="field"><span className="field-label">Powód (opcjonalnie)</span><input name="reason" /></label>
        <button type="submit" className="btn btn-submit">Dodaj blokadę</button>
      </form>
      <h2>Aktywne blokady</h2>
      <ul className="admin-list card">
        {(data ?? []).map((b) => (
          <li key={b.id}>
            {String(b.blocked_during)} {b.reason ? `– ${b.reason}` : ""}{" "}
            <form action={deleteBlock} className="inline-form">
              <input type="hidden" name="id" value={b.id} />
              <button type="submit" className="btn-ghost">Usuń</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}
