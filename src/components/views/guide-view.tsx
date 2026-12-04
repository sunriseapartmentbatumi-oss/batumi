import Image from "next/image";
import Link from "next/link";
import { getHeroArt } from "@/lib/hero-art";
import { getContent, getUi, routePath, type Locale } from "@/lib/i18n";

export function GuideView({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const ui = getUi(locale).guide;
  const g = content.guide;
  const bg = getHeroArt(locale)[2];
  return (
    <main className="guide-page">
      <header className="hero hero-photo">
        <Image className="hero-photo-img" src={`/batumi-ai/${bg.file}`} alt="" aria-hidden="true" fill sizes="100vw" priority />
        <div className="wrap">
          <h1>{g.title}</h1>
          <p className="lead">{g.intro}</p>
        </div>
      </header>
      <section className="band">
        <div className="wrap grid2">
          {g.items.map((i, n) => (
            <article className="card" key={i.title}>
              <h2>{n + 1}. {i.title}</h2>
              <p>{i.text}</p>
              <p><a href={i.source} rel="noopener noreferrer" target="_blank">{ui.source}</a></p>
            </article>
          ))}
        </div>
        <div className="wrap">
          <p>{g.more}</p>
          <p><Link className="btn" href={routePath("booking", locale)}>{content.hero.cta}</Link></p>
        </div>
      </section>
    </main>
  );
}
