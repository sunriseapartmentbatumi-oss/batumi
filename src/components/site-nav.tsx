"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getUi, routePath, sectionPath, switchPath, type Locale } from "@/lib/i18n";

function Flag({ lang }: { lang: string }) {
  return (
    <svg className="flag" viewBox="0 0 24 16" width="22" height="15" aria-hidden="true" focusable="false">
      {lang === "pl" ? (
        <>
          <rect width="24" height="8" fill="#fff" />
          <rect y="8" width="24" height="8" fill="#dc143c" />
        </>
      ) : (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="3" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.2" />
          <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5" />
          <path d="M12 0v16M0 8h24" stroke="#c8102e" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

export function SiteNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const ui = getUi(locale);
  const links = [
    { href: routePath("home", locale), label: ui.nav.home },
    { href: sectionPath("apartament", locale), label: ui.nav.apartment },
    { href: routePath("guide", locale), label: ui.nav.guide },
    { href: routePath("contact", locale), label: ui.nav.contact },
  ];
  const bookingHref = routePath("booking", locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = rootRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>("a, button")).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (toggleRef.current?.contains(t) || root?.querySelector("#nav-links")?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <nav ref={rootRef} className={`site-nav${scrolled ? " scrolled" : ""}`} aria-label={ui.nav.aria}>
      <div className="nav-inner">
        <Link href={routePath("home", locale)} className="nav-brand">{ui.nav.brand}</Link>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? ui.nav.close : ui.nav.open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <ul id="nav-links" className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>{l.label}</Link>
            </li>
          ))}
          <li>
            <Link href={bookingHref} className="nav-cta" aria-current={pathname === bookingHref ? "page" : undefined}>{ui.nav.cta}</Link>
          </li>
          <li>
            <Link href={switchPath(pathname, locale === "en" ? "pl" : "en")} className="nav-lang" hrefLang={ui.nav.switchLang} lang={ui.nav.switchLang} aria-label={ui.nav.switchAria}><Flag lang={ui.nav.switchLang} />{ui.nav.switchShort}</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
