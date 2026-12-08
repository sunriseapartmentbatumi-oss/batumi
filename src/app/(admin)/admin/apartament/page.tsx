import { requireAdmin } from "@/lib/admin/session";
import { TBC } from "@/lib/site";
import { addAmenity, deleteAmenity, saveProperty } from "./actions";

export const dynamic = "force-dynamic";

const messages: Record<string, string> = {
  saved: "Zapisano.",
  invalid: "Niepoprawne dane.",
  error: "Błąd zapisu.",
  noseason: "Zapisano nazwę i minimalny pobyt. Sezon nie został zapisany – najpierw zastosuj migrację 20261208130000 (docs/SETUP.md §6j).",
  noproperty: "Najpierw zapisz dane apartamentu.",
};

export default async function PropertyPage({ searchParams }: { searchParams: Promise<{ msg?: string; detail?: string }> }) {
  const { msg, detail } = await searchParams;
  const { db } = await requireAdmin();
  let res = await db.from("properties").select("id,name,minimum_stay_nights,season_start,season_end").order("created_at").limit(1).maybeSingle();
  const seasonColumns = !res.error;
  if (res.error) res = await db.from("properties").select("id,name,minimum_stay_nights").order("created_at").limit(1).maybeSingle();
  const property = res.data as { id: string; name: string; minimum_stay_nights?: number; season_start?: string | null; season_end?: string | null } | null;
  const { data: amenities } = await db.from("amenities").select("id,name").order("created_at");
  return (
    <main>
      <h1>Apartament</h1>
      {msg && messages[msg] && <p role="status" className="admin-flash">{messages[msg]}{msg === "invalid" && detail ? ` ${detail}.` : ""}</p>}
      <form action={saveProperty} className="card admin-form">
        <label className="field"><span className="field-label">Nazwa</span><input name="name" required defaultValue={property?.name ?? TBC} /></label>
        <label className="field">
          <span className="field-label">Minimalna liczba nocy</span>
          <input name="minimum_stay_nights" type="number" min={1} max={365} step={1} required defaultValue={property?.minimum_stay_nights ?? 2} />
          <small className="field-hint">Egzekwowane w formularzu, w akcji serwera i w bazie (RPC). Wartość domyślna 2 to propozycja (D012 – Open); ustaw ją tu.</small>
        </label>
        {seasonColumns ? (
          <fieldset className="form-step">
            <legend>Sezon rezerwacji (powtarza się co roku)</legend>
            <div className="field-row">
              <label className="field"><span className="field-label">Początek (MM-DD)</span><input name="season_start" placeholder="np. 10-25" pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])" defaultValue={property?.season_start ?? ""} /></label>
              <label className="field"><span className="field-label">Koniec (MM-DD)</span><input name="season_end" placeholder="np. 05-05" pattern="(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])" defaultValue={property?.season_end ?? ""} /></label>
            </div>
            <small className="field-hint">Puste oba pola = brak ograniczenia. Początek później niż koniec = sezon przez przełom roku (np. 10-25 → 05-05). Pobyt musi mieścić się w całości w sezonie: przyjazd od początku, wyjazd najpóźniej w dniu końca (ostatnia noc to noc przed dniem końca). Blokady terminów działają niezależnie. Wartości [DO POTWIERDZENIA] z Robertem.</small>
          </fieldset>
        ) : (
          <p className="field-hint">Sezon: brak kolumn w bazie – zastosuj migrację 20261208130000 (docs/SETUP.md §6j).</p>
        )}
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
