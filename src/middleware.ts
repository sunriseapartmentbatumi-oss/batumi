import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { isLocale } from "@/lib/languages";

const PL_ROUTES = new Set(["kontakt", "przewodnik", "rezerwacja", "zdjecia"]);

// Język strony błędu 404 wykrywamy z pierwszego segmentu adresu (pl = brak prefiksu).
function withLocale(request: NextRequest) {
  const first = request.nextUrl.pathname.split("/")[1] ?? "";
  const headers = new Headers(request.headers);
  headers.set("x-locale", isLocale(first) ? first : "pl");
  // Segment [lang] łapie każdy pierwszy segment, a w produkcji notFound() z niego nie renderuje naszej strony 404;
  // nieznany prefiks kierujemy więc na ścieżkę bez dopasowania, którą obsługuje global-not-found.
  if (first && !isLocale(first) && !PL_ROUTES.has(first)) {
    const url = request.nextUrl.clone();
    url.pathname = "/_nf/_/_/_";
    return NextResponse.rewrite(url, { request: { headers } });
  }
  return NextResponse.next({ request: { headers } });
}

// Odświeża sesję Supabase i odsyła niezalogowanych z /admin na logowanie. Autoryzacja admina jest dodatkowo sprawdzana w requireAdmin().
export async function middleware(request: NextRequest) {
  if (!request.nextUrl.pathname.startsWith("/admin")) return withLocale(request);
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return response;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  const { data } = await supabase.auth.getUser();
  if (!data.user && request.nextUrl.pathname !== "/admin/login") {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return response;
}

export const config = { matcher: ["/((?!_next/|api/|.*\\..*).*)"] };
