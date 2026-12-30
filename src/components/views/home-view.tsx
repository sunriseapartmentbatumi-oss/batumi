import { extraText } from "@/lib/extra-translations";
import Link from "next/link";
import type { ReactNode } from "react";
import { getContent, getUi, routePath, sectionPath, type Locale } from "@/lib/i18n";
import { SpecialOffer } from "../special-offer";
import { HeroSlider } from "../hero-slider";
import { Gallery } from "../gallery";
import { RoomTour } from "../room-tour";
import { BatumiNow } from "../batumi-now";
import { TravelInsurance } from "../travel-insurance";
import { ExchangePanels } from "../exchange-panels";
import { InternationalInfo } from "../international-info";
import { ApartmentReviews } from "../apartment-reviews";
import { ApartmentVideo } from "../apartment-video";
import { ApartmentFeatures, StayRules, TravelDirections } from "../apartment-features";
import { StayCalendar } from "../stay-calendar";
import { NeighbourhoodMap } from "../neighbourhood-map";
import { AttractionCards } from "../attraction-cards";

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
      <SpecialOffer locale={locale} />
      <HeroSlider key={locale} locale={locale}>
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
      <p className="wrap insurance-jump">
        <a href="#ubezpieczenie">{ui.home.insuranceNotice}</a>
      </p>

      <Section id="apartament" title={ui.home.apartment}>
        <ApartmentFeatures locale={locale} />
      </Section>

      <Section id="pokoje" title={extraText(locale,"walkthrough",locale === "ru" ? "Фототур" : locale !== "pl" ? "Photo walkthrough" : "Spacer fotograficzny")} alt>
        <p className="section-note">{locale === "ru" ? "Познакомьтесь с апартаментом по фотографиям на основе оригиналов хозяина, в том числе обработанным ИИ. Выберите комнату и просмотрите фотографии." : locale !== "pl" ? "Explore the apartment through photos based on the owner’s originals, including AI retouching. Select a room and browse its photos." : "Poznaj apartament na zdjęciach opartych na oryginałach właściciela, w tym retuszowanych z użyciem AI. Wybierz pomieszczenie i przeglądaj jego ujęcia."}</p>
        <RoomTour locale={locale} />
      </Section>

      <ApartmentVideo locale={locale} />

      <Section id="kalendarz" title={extraText(locale,"calendar",locale === "ru" ? "Календарь проживания и рейсов" : locale !== "pl" ? "Availability & travel calendar" : "Kalendarz pobytu i lotów")}>
        <StayCalendar locale={locale} />
      </Section>

      <Section id="dojazd" title={c.directions.title} alt>
        <TravelDirections locale={locale} />
      </Section>

      <Section id="galeria" title={c.gallery.title}>
        <p className="section-note">{locale === "ru" ? "Фотографии апартамента обработаны ИИ: свет, цвет и перспектива. Мелкие детали могут отличаться от оригиналов." : locale !== "pl" ? "Apartment photographs enhanced with AI retouching of light, colour and perspective. Fine details may differ from the originals." : "Zdjęcia apartamentu opracowane z użyciem AI: światło, kolor i perspektywa. Drobne detale mogą odbiegać od oryginałów."}</p>
        <Gallery locale={locale} />
      </Section>

      <Section id="zasady" title={c.rules.title} alt>
        <StayRules locale={locale} />
      </Section>

      <Section id="okolica" title={c.area.title}>
        <div className="neighbourhood-card">
          <div className="neighbourhood-copy">
            {c.area.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p><Link href={sectionPath("atrakcje", locale)}>{ui.home.seeGuide}</Link></p>
          </div>
          <NeighbourhoodMap locale={locale} />
        </div>
      </Section>

      <Section id="atrakcje" title={c.guide.title} alt>
        <p className="section-note">{c.guide.intro}</p>
        <AttractionCards locale={locale} />
      </Section>

      <TravelInsurance locale={locale} />
      <ExchangePanels locale={locale} />
      <InternationalInfo locale={locale} />
      <ApartmentReviews locale={locale} />
    </main>
  );
}
