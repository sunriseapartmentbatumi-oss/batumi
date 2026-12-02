import { login } from "./actions";

const messages: Record<string, string> = {
  invalid: "Niepoprawny e-mail lub hasło.",
  denied: "To konto nie ma uprawnień administratora.",
  config: "Brak konfiguracji Supabase (zmienne środowiskowe).",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  return (
    <main className="admin-login">
      <h1>Logowanie administratora</h1>
      {msg && messages[msg] && <p role="alert" className="form-alert">{messages[msg]}</p>}
      <form action={login} className="booking-form card">
        <label className="field"><span className="field-label">E-mail</span><input type="email" name="email" required autoComplete="username" /></label>
        <label className="field"><span className="field-label">Hasło</span><input type="password" name="password" required autoComplete="current-password" /></label>
        <button type="submit" className="btn btn-submit">Zaloguj</button>
      </form>
    </main>
  );
}
