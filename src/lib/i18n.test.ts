import { describe, expect, it } from "vitest";
import { getContent, getUi, routePath, switchLocation, switchPath, translateServerMessage } from "./i18n";
import { extraLocales, languageInfo } from "./languages";
import { buildGuestConfirmationEmail } from "./booking/guest-email";

describe("i18n", () => {
  it("mapuje ścieżki między językami", () => {
    expect(switchPath("/rezerwacja/status", "en")).toBe("/en/booking/status");
    expect(switchPath("/en/guide", "pl")).toBe("/przewodnik");
    expect(switchPath("/nieznana", "en")).toBe("/en");
    expect(routePath("contact", "en")).toBe("/en/contact");
  });
  it("zachowuje sekcję i poprawne daty przy zmianie języka, nie dane kontaktowe", () => {
    expect(switchLocation("/", "en", "#atrakcje")).toBe("/en#atrakcje");
    expect(switchLocation("/en", "pl", "#kalendarz")).toBe("/#kalendarz");
    expect(switchLocation("/rezerwacja", "en", "", "check_in=2027-01-04&check_out=2027-01-10&email=private")).toBe("/en/booking?check_in=2027-01-04&check_out=2027-01-10");
    expect(switchLocation("/en/booking", "pl", "", "check_in=2027-02-31&check_out=2027-03-10")).toBe("/rezerwacja");
  });
  it("tłumaczy komunikat o minimalnym pobycie, a nieznane zostawia", () => {
    expect(translateServerMessage("Minimalny pobyt: 3", "en")).toBe("Minimum stay: 3");
    expect(translateServerMessage("coś", "en")).toBe("coś");
    expect(translateServerMessage("Minimalny pobyt: 3", "pl")).toBe("Minimalny pobyt: 3");
  });
  it("udostępnia komplet FAQ po polsku i angielsku", () => {
    const pl = getContent("pl").faq;
    const en = getContent("en").faq;
    expect(pl.title).toContain("FAQ");
    expect(en.title).toContain("FAQ");
    expect(pl.items).toHaveLength(10);
    expect(en.items).toHaveLength(pl.items.length);
    for (const faq of [pl, en]) {
      expect(new Set(faq.items.map((item) => item.question)).size).toBe(faq.items.length);
      expect(faq.items.every((item) => item.question.length > 0 && item.answer.length > 0)).toBe(true);
    }
  });
  it("udostępnia pełną wersję RU i przełącza trasy oraz daty", () => {
    expect(routePath("home", "ru")).toBe("/ru");
    expect(switchLocation("/en", "ru", "#atrakcje")).toBe("/ru#atrakcje");
    expect(switchLocation("/ru/booking", "pl", "", "check_in=2027-01-04&check_out=2027-01-10&email=private")).toBe("/rezerwacja?check_in=2027-01-04&check_out=2027-01-10");
    expect(getUi("ru").intlLocale).toBe("ru-RU");
    expect(getContent("ru").faq.items).toHaveLength(getContent("pl").faq.items.length);
    expect(getContent("ru").guide.items.map(i => i.id)).toEqual(getContent("pl").guide.items.map(i => i.id));
    expect(translateServerMessage("Wybrany termin jest już zajęty.", "ru")).toBe("Выбранные даты уже заняты.");
    for (const locale of ["pl", "en", "ru"] as const) {
      expect(getContent(locale).guestBenefits.items).toHaveLength(3);
      expect(getContent(locale).guestBenefits.items[0].title).toContain("SABABA");
      expect(getContent(locale).guestBenefits.items[0].title).toContain("10%");
    }
  });
  it("obsługuje czternaście języków i zachowuje daty oraz kotwice nowych języków", () => {
    for(const l of extraLocales) {
      expect(routePath("home",l)).toBe("/"+l);
      expect(switchLocation("/en/guide",l)).toBe("/"+l+"/guide");
      expect(switchLocation("/rezerwacja",l,"","check_in=2027-01-04&check_out=2027-01-10&email=private")).toBe("/"+l+"/booking?check_in=2027-01-04&check_out=2027-01-10");
      expect(switchLocation("/"+l,"pl","#kalendarz")).toBe("/#kalendarz");
      expect(getUi(l).nav.cta).not.toBe(getUi("en").nav.cta);
      expect(getContent(l).hero.text).not.toBe(getContent("en").hero.text);
    }
    expect(getUi("de").nav.cta).toBe("Verfügbarkeit anfragen");
    expect(extraLocales).toHaveLength(11);
    expect(extraLocales).toEqual(expect.arrayContaining(["fr", "ja", "zh", "nb"]));
    expect(extraLocales.map(l=>languageInfo[l].intl)).toEqual(expect.arrayContaining(["fr-FR", "ja-JP", "zh-CN", "nb-NO"]));
    expect(languageInfo.ar.dir).toBe("rtl");expect(languageInfo.he.dir).toBe("rtl");
  });
  it("każda nowa wersja ma komplet treści i UI zamiast angielskiego fallbacku", () => {
    // Porównujemy strukturę i dłuższe zdania. Nazwy własne, adresy URL, symbole i identyfikatory nie wymagają tłumaczenia.
    function check(source: unknown, target: unknown, path: string, failures: string[]) {
      if (typeof source === "string") {
        if (typeof target !== "string" || !target.trim()) failures.push(`${path}: brak tekstu`);
        else if (source.length >= 55 && /\s/.test(source) && !/^https?:/.test(source) && target === source)
          failures.push(`${path}: pozostawiono angielski tekst`);
        return;
      }
      if (typeof source === "function") {
        if (typeof target !== "function") failures.push(`${path}: brak funkcji`);
        return;
      }
      if (Array.isArray(source)) {
        if (!Array.isArray(target) || source.length !== target.length) { failures.push(`${path}: różna liczba elementów`); return; }
        source.forEach((v, i) => check(v, target[i], `${path}[${i}]`, failures));
      } else if (source && typeof source === "object") {
        if (!target || typeof target !== "object") { failures.push(`${path}: brak obiektu`); return; }
        for (const [k, v] of Object.entries(source)) check(v, (target as Record<string, unknown>)[k], `${path}.${k}`, failures);
      }
    }
    for (const locale of extraLocales) {
      const mistakes: string[] = [];
      check(getContent("en"), getContent(locale), "content", mistakes);
      check(getUi("en"), getUi(locale), "ui", mistakes);
      expect(mistakes, locale).toEqual([]);
      expect(getUi(locale).intlLocale).toBe(languageInfo[locale].intl);
      expect(getUi(locale).form.nights(3)).not.toBe(getUi("en").form.nights(3));
      expect(getContent(locale).guide.items.map(i => i.id)).toEqual(getContent("en").guide.items.map(i => i.id));
      expect(translateServerMessage("Wybrany termin jest już zajęty.", locale)).not.toBe("Wybrany termin jest już zajęty.");
    }
  });
  it("mail dla gościa w EN escapuje dane i linkuje status EN", () => {
    const m = buildGuestConfirmationEmail({
      reference: "R-1", firstName: "<b>Ann</b>", checkIn: "2027-01-01", checkOut: "2027-01-03",
      statusUrl: "https://e.x/en/booking/status", locale: "en",
    });
    expect(m.subject).toContain("Booking confirmed – R-1");
    expect(m.html).not.toContain("<b>Ann");
    expect(m.text).toContain("/en/booking/status");
  });
});
