export const adminLinks = [
  { href: "/admin", label: "Panel" },
  { href: "/admin/rezerwacje", label: "Rezerwacje" },
  { href: "/admin/kalendarz", label: "Kalendarz" },
  { href: "/admin/blokady", label: "Blokady" },
  { href: "/admin/apartament", label: "Apartament" },
  { href: "/admin/opinie", label: "Opinie" },
  { href: "/admin/kopia", label: "Kopia danych" },
  { href: "/admin/diagnostyka", label: "Diagnostyka" },
] as const;

export function isActive(pathname: string, href: string): boolean {
  return href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);
}
