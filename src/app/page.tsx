import Link from "next/link";
import type { ReactNode } from "react";
import { content } from "@/lib/site";
import { HeroSlider } from "./hero-slider";
import { Gallery } from "./gallery";
import { RoomTour } from "./room-tour";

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

export default function HomePage() {
  const c = content;
  return (
    <main>
      <HeroSlider>
        <div className="wrap">
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.text}</p>
          <p>{c.hero.text2}</p>
          <p>
            <Link className="btn" href="/rezerwacja">{c.hero.cta}</Link>
          </p>
          <dl className="facts">
            {c.hero.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </HeroSlider>

      <Section id="apartament" title="Apartament">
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

      <Section id="pokoje" title="Spacer po pokojach" alt>
        <RoomTour />
      </Section>

      <Section id="3d" title={c.tour.title}>
        <div className="placeholder" role="note">{c.tour.text}</div>
      </Section>

      <Section id="galeria" title={c.gallery.title} alt>
        <Gallery />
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
        <p><Link href="/przewodnik">Zobacz przewodnik po Batumi →</Link></p>
      </Section>

      <Section id="zapytanie" title={c.cta.title}>
        <p>{c.cta.text}</p>
        <p><Link className="btn" href="/rezerwacja">{c.hero.cta}</Link></p>
      </Section>
    </main>
  );
}
