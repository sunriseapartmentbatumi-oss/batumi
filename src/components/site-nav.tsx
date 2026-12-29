"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { getUi, routePath, sectionPath, switchLocation, locales, type Locale } from "@/lib/i18n";

function Flag({ lang }: { lang: string }) {
  return (
    <svg className="flag" viewBox="0 0 24 16" width="22" height="15" aria-hidden="true" focusable="false">
      {lang === "pl" ? (
        <>
          <rect width="24" height="8" fill="#fff" />
          <rect y="8" width="24" height="8" fill="#dc143c" />
        </>
      ) : lang === "ru" ? (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect y="5.33" width="24" height="5.34" fill="#0039a6" />
          <rect y="10.67" width="24" height="5.33" fill="#d52b1e" />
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

function LanguageLink({ locale, pathname, hash, onClick, query = "" }: { locale: Locale; pathname: string; hash: string; onClick: () => void; query?: string }) {
  const names = { pl: "Polski", en: "English", ru: "Русский" };
  return <>{locales.filter((target) => target !== locale).map((target) => (
    <Link key={target} href={switchLocation(pathname, target, hash, query)} className="nav-lang" hrefLang={target} lang={target} aria-label={names[target]} onClick={onClick}><Flag lang={target} />{target.toUpperCase()}</Link>
  ))}</>;
}
function CurrentLanguageLink(props: Omit<Parameters<typeof LanguageLink>[0], "query">) {
  const params = useSearchParams();
  return <LanguageLink {...props} query={params.toString()} />;
}

export function SiteNav({ locale, hasVideo = false }: { locale: Locale; hasVideo?: boolean }) {
  const pathname = usePathname();
  const ui = getUi(locale);
  const links = [
    { href: routePath("home", locale), label: ui.nav.home },
    { href: sectionPath("batumi-teraz", locale), label: ui.nav.now },
    { href: sectionPath("apartament", locale), label: ui.nav.apartment },
    { href: sectionPath("pokoje", locale), label: ui.nav.tour },
    ...(hasVideo ? [{ href: sectionPath("film", locale), label: ui.nav.video }] : []),
    { href: sectionPath("kalendarz", locale), label: ui.nav.calendar },
    { href: sectionPath("dojazd", locale), label: ui.nav.directions },
    { href: sectionPath("galeria", locale), label: ui.nav.gallery },
    { href: sectionPath("zasady", locale), label: ui.nav.rules },
    { href: sectionPath("okolica", locale), label: ui.nav.area },
    { href: sectionPath("atrakcje", locale), label: ui.nav.guide },
    { href: sectionPath("ubezpieczenie", locale), label: ui.nav.insurance },
    { href: routePath("contact", locale), label: ui.nav.contact },
  ];
  const bookingHref = routePath("booking", locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState("");
  const rootRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHash(window.location.hash);
  }, [pathname]);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const update = () => document.documentElement.style.setProperty("--site-nav-height", `${Math.ceil(root.getBoundingClientRect().height)}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--site-nav-height");
    };
  }, []);

  // Przy wejściu w kotwicę (np. po zmianie PL/EN), kalendarz i inne
  // asynchroniczne sekcje powyżej mogą zmienić wysokość już po przewinięciu.
  // Wyrównuj tylko podczas krótkiego rozruchu, nigdy po interakcji przewijającego gościa.
  useEffect(() => {
    if (!/^#[a-z0-9-]+$/.test(hash)) return;
    let stopped = false;
    let frame = 0;
    const targetId = hash.slice(1);
    const align = () => {
      if (stopped || window.location.hash !== hash) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      const margin = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      if (Math.abs(target.getBoundingClientRect().top - margin) > 2) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
      }
    };
    const schedule = () => {
      if (stopped) return;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(align);
    };
    const observer = new ResizeObserver(schedule);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    if (rootRef.current) observer.observe(rootRef.current);
    const stop = () => {
      stopped = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    const timer = window.setTimeout(stop, 6000);
    schedule();
    return () => { window.clearTimeout(timer); stop(); };
  }, [pathname, hash]);

  function selectLink(href: string) {
    setOpen(false);
    const anchor = href.indexOf("#");
    setHash(anchor >= 0 ? href.slice(anchor) : "");
  }

  function currentLink(href: string) {
    const anchor = href.indexOf("#");
    if (anchor < 0) return pathname === href && !hash ? "page" as const : undefined;
    const path = href.slice(0, anchor).replace(/\/$/, "") || "/";
    return pathname === path && hash === href.slice(anchor) ? "location" as const : undefined;
  }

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
        <div className="nav-brand-group"><Link href={routePath("home", locale)} className="nav-brand" onClick={() => selectLink(routePath("home", locale))}><span>{ui.nav.brand}</span></Link>
        <a className="nav-partner" href="https://gruzjadlaciebie.pl" target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Партнёр" : "Partner"} GruzjadlaCiebie.pl</a></div>
        <div className="nav-utilities">
          <Link href={bookingHref} className="nav-cta" aria-current={pathname === bookingHref ? "page" : undefined} onClick={() => selectLink(bookingHref)}>{ui.nav.cta}</Link>
          <Suspense fallback={<LanguageLink locale={locale} pathname={pathname} hash={hash} onClick={() => setOpen(false)} />}>
            <CurrentLanguageLink locale={locale} pathname={pathname} hash={hash} onClick={() => setOpen(false)} />
          </Suspense>
        </div>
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
              <Link href={l.href} aria-current={currentLink(l.href)} onClick={() => selectLink(l.href)}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
