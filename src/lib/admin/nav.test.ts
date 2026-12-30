import { describe, expect, it } from "vitest";
import { adminLinks, isActive } from "./nav";

describe("admin bar", () => {
  it("Panel jest aktywny tylko na /admin; podstrony podświetlają swoją pozycję", () => {
    expect(isActive("/admin", "/admin")).toBe(true);
    expect(isActive("/admin/rezerwacje", "/admin")).toBe(false);
    expect(isActive("/admin/rezerwacje/abc", "/admin/rezerwacje")).toBe(true);
    expect(isActive("/admin/blokady", "/admin/rezerwacje")).toBe(false);
  });
  it("zawiera wszystkie pozycje nawigacji", () => {
    expect(adminLinks.map((l) => l.label)).toEqual(["Panel", "Rezerwacje", "Kalendarz", "Blokady", "Apartament", "Opinie", "Kopia danych", "Diagnostyka"]);
  });
});
