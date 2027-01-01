import Image from "next/image";
import Link from "next/link";
import { getHeroArt } from "@/lib/hero-art";
import { getContent, routePath, type Locale } from "@/lib/i18n";
import { AttractionCards } from "../attraction-cards";

export function GuideView({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const g = content.guide;
  const bg = getHeroArt(locale)[2];
  return (
    <main className="guide-page">
      <header className="hero hero-photo">
        <Image className="hero-photo-img" src={`/sunrise-media/batumi-ai/${bg.file}?v=20270101-40`} alt="" aria-hidden="true" fill sizes="100vw" priority />
        <div className="wrap">
          <h1>{g.title}</h1>
          <p className="lead">{g.intro}</p>
        </div>
      </header>
      <section className="band">
        <div className="wrap">
          <AttractionCards locale={locale} headingLevel={2} />
          <p><Link className="btn" href={routePath("booking", locale)}>{content.hero.cta}</Link></p>
        </div>
      </section>
    </main>
  );
}
