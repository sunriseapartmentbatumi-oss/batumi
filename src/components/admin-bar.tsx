"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLinks, isActive } from "@/lib/admin/nav";
import { logout } from "@/app/(admin)/admin/login/actions";

export function AdminBar() {
  const pathname = usePathname() ?? "";
  const loggedOut = pathname === "/admin/login";
  return (
    <header className="admin-bar">
      <Link href="/admin" className="admin-brand">Sunrise Batumi · Admin</Link>
      {!loggedOut && (
        <nav className="admin-nav" aria-label="Nawigacja panelu">
          {adminLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}>{l.label}</Link>
          ))}
        </nav>
      )}
      <div className="admin-bar-end">
        <a href="/" target="_blank" rel="noopener noreferrer" className="admin-viewsite">Zobacz stronę ↗</a>
        {!loggedOut && <form action={logout}><button type="submit" className="btn-ghost">Wyloguj</button></form>}
      </div>
    </header>
  );
}
