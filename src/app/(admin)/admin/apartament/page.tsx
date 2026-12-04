import { requireAdmin } from "@/lib/admin/session";
import { TBC } from "@/lib/site";
import { addAmenity, deleteAmenity, saveProperty } from "./actions";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  saved: "Zapisano.",
  invalid: "Niepoprawne dane.",
  error: "Błąd zapisu.",
  noproperty: "Najpierw zapisz dane apartamentu.",
};

export default async function PropertyPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { db } = await requireAdmin();
  const { data: property } = await db.from("properties").select("id,name").order("created_at").limit(1).maybeSingle();
  const { data: amenities } = await db.from("amenities").select("id,name").order("created_at");
  return (
    <main>
      <h1>Apartament</h1>
      {msg && messages[msg] && <p role="status" className="admin-flash">{messages[msg]}</p>}
      <form action={saveProperty} className="card admin-form">
        <label className="field"><span className="field-label">Nazwa</span><input name="name" required defaultValue={property?.name ?? TBC} /></label>
        <button type="submit" className="btn btn-submit">{property ? "Zapisz" : "Utwórz apartament"}</button>
      </form>
      <h2>Udogodnienia</h2>
      <ul className="admin-list card">
        {(amenities ?? []).map((a) => (
          <li key={a.id}>
            {a.name}{" "}
            <form action={deleteAmenity} className="inline-form">
              <input type="hidden" name="id" value={a.id} />
              <button type="submit" className="btn-ghost">Usuń</button>
            </form>
          </li>
        ))}
      </ul>
      <form action={addAmenity} className="card admin-form">
        <label className="field"><span className="field-label">Nowe udogodnienie</span><input name="name" required /></label>
        <button type="submit" className="btn btn-submit" disabled={!property}>Dodaj</button>
      </form>
    </main>
  );
}
