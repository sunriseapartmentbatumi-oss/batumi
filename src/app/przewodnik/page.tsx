import type { Metadata } from "next";
import Link from "next/link";
import { content } from "@/lib/site";

export const metadata: Metadata = { title: "Przewodnik", description: "Co robić w Batumi – rekomendacje gospodarza." };

export default function GuidePage() {
  const g = content.guide;
  return (
    <main>
      <header className="hero">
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
              <p><a href={i.source} rel="noopener noreferrer" target="_blank">Źródło (dostęp 29.11.2026)</a></p>
            </article>
          ))}
        </div>
        <div className="wrap">
          <p>{g.more}</p>
          <p><Link className="btn" href="/rezerwacja">{content.hero.cta}</Link></p>
        </div>
      </section>
    </main>
  );
}
