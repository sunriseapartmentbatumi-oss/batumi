import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { logout } from "./login/actions";

export const metadata: Metadata = { title: "Panel administracyjny", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="page admin">
      <nav className="admin-nav" aria-label="Nawigacja panelu">
        <Link href="/admin">Panel</Link>
        <Link href="/admin/rezerwacje">Rezerwacje</Link>
        <Link href="/admin/kalendarz">Kalendarz</Link>
        <Link href="/admin/blokady">Blokady</Link>
        <Link href="/admin/apartament">Apartament</Link>
        <Link href="/admin/kopia">Kopia danych</Link>
        <Link href="/admin/diagnostyka">Diagnostyka</Link>
        <form action={logout}><button type="submit" className="btn-ghost">Wyloguj</button></form>
      </nav>
      {children}
    </div>
  );
}
