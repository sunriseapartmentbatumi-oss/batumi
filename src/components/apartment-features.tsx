import Image from "next/image";
import type { ReactNode } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import styles from "./apartment-features.module.css";

function FeatureCard({ id, title, image, alt, children }: {
  id: string;
  title: string;
  image: string;
  alt: string;
  children: ReactNode;
}) {
  return (
    <article id={id} className={styles.card} aria-labelledby={`${id}-heading`}>
      <header className={styles.banner}>
        <Image src={image} alt={alt} width={1280} height={720} className={styles.image}
          sizes="(max-width: 759px) 100vw, (max-width: 1200px) 50vw, 600px" unoptimized loading="lazy" />
        <h3 id={`${id}-heading`}>{title}</h3>
      </header>
      <div className={styles.body}>{children}</div>
    </article>
  );
}

export function ApartmentFeatures({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  const en = locale === "en";
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="przestrzen" title={c.space.title} image="/apartment/przestrzen.webp"
          alt={en ? "AI-enhanced photograph of the sitting and sleeping area" : "Opracowane przez AI zdjęcie strefy dziennej i sypialnianej"}>
          {c.space.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="wyposazenie" title={c.equipment.title} image="/apartment/wyposazenie.webp"
          alt={en ? "AI-enhanced photograph of the apartment kitchenette" : "Opracowane przez AI zdjęcie aneksu kuchennego"}>
          <ul>{c.equipment.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <p>{c.equipment.note}</p>
        </FeatureCard>
        <FeatureCard id="w-cenie" title={c.included.title} image="/apartment/w-cenie.webp"
          alt={en ? "Illustration of fresh bed linen, towels and a bathrobe" : "Ilustracja świeżej pościeli, ręczników i szlafroka"}>
          {c.included.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="faq" title={c.faq.title} image="/apartment/faq.webp"
          alt={en ? "Illustration of a couple planning their trip" : "Ilustracja pary planującej podróż"}>
          <div className={styles.faq}>
            {c.faq.items.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </FeatureCard>
      </div>
      <p className={styles.note}>{en
        ? "The first two images are AI-enhanced apartment photos. The other images are AI illustrations, not photographs of the apartment or its view."
        : "Dwie pierwsze grafiki opracowano na podstawie zdjęć apartamentu z użyciem AI. Pozostałe to ilustracje AI, a nie zdjęcia apartamentu ani widoku z jego okien."}</p>
    </>
  );
}
