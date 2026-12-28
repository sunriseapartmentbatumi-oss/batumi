import Link from "next/link";
import type { ReactNode } from "react";
import { getContent, getUi, routePath, type Locale } from "@/lib/i18n";
import { HeroSlider } from "../hero-slider";
import { Gallery } from "../gallery";
import { RoomTour } from "../room-tour";
import { BatumiNow } from "../batumi-now";
import { TravelInsurance } from "../travel-insurance";
import { ApartmentVideo } from "../apartment-video";

function Section({ id, title, children, alt }: { id: string; title: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} className={alt ? "band band-alt" : "band"} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <h2 id={`${id}-h`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const ui = getUi(locale);
  const booking = routePath("booking", locale);
  return (
    <main>
      <HeroSlider locale={locale}>
        <div className="wrap">
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.text}</p>
          <p>{c.hero.text2}</p>
          <div className="hero-row">
            <dl className="facts">
              {c.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <Link className="btn" href={booking}>{c.hero.cta}</Link>
          </div>
        </div>
      </HeroSlider>
      <BatumiNow locale={locale} />
      <TravelInsurance locale={locale} />

      <Section id="apartament" title={ui.home.apartment}>
        <div className="grid2">
          <div className="card">
            <h3>{c.space.title}</h3>
            {c.space.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="card">
            <h3>{c.equipment.title}</h3>
            <ul>{c.equipment.items.map((i) => <li key={i}>{i}</li>)}</ul>
            <p>{c.equipment.note}</p>
          </div>
          <div className="card">
            <h3>{c.included.title}</h3>
            {c.included.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </Section>

      <Section id="pokoje" title={locale === "en" ? "Photo walkthrough" : "Spacer fotograficzny"} alt>
        <p className="section-note">{locale === "en" ? "Explore the apartment through real photographs. Select a room and browse its photos." : "Poznaj apartament na prawdziwych zdjęciach. Wybierz pomieszczenie i przeglądaj jego ujęcia."}</p>
        <RoomTour locale={locale} />
      </Section>

      <ApartmentVideo locale={locale} />

      <Section id="galeria" title={c.gallery.title} alt>
        <p className="section-note">{locale === "en" ? "Apartment photographs enhanced with AI retouching of light, colour and perspective. Fine details may differ from the originals." : "Zdjęcia apartamentu opracowane z użyciem AI: światło, kolor i perspektywa. Drobne detale mogą odbiegać od oryginałów."}</p>
        <Gallery locale={locale} />
      </Section>

      <Section id="zasady" title={c.rules.title} alt>
        <div className="grid2">
          {c.rules.sections.map((s) => (
            <div className="card" key={s.title}>
              <h3>{s.title}</h3>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="dojazd" title={c.directions.title}>
        <div className="grid2">
          {c.directions.sections.map((s) => (
            <div className="card" key={s.title}>
              <h3>{s.title}</h3>
              {s.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="okolica" title={c.area.title} alt>
        {c.area.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <p><Link href={routePath("guide", locale)}>{ui.home.seeGuide}</Link></p>
      </Section>

      <Section id="zapytanie" title={c.cta.title}>
        <p>{c.cta.text}</p>
        <p><Link className="btn" href={booking}>{c.hero.cta}</Link></p>
      </Section>
    </main>
  );
}
