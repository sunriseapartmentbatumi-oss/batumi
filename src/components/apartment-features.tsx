import Image from "next/image";
import type { ReactNode } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import styles from "./apartment-features.module.css";
import { tileText } from "@/lib/home-tile-copy";

function FeatureCard({ id, title, image, imageHeight = 720, alt, watermarked = false, children }: {
  id: string;
  title: string;
  image: string;
  imageHeight?: number;
  alt: string;
  watermarked?: boolean;
  children: ReactNode;
}) {
  return (
    <article id={id} className={styles.card} aria-labelledby={`${id}-heading`}>
      <header className={watermarked ? `${styles.banner} ${styles.watermarked}` : styles.banner}>
        <Image src={image} alt={alt} width={1280} height={imageHeight} className={styles.image}
          sizes="(max-width: 759px) 100vw, (max-width: 1200px) 50vw, 600px" unoptimized loading="lazy" />
        <h3 id={`${id}-heading`}>{title}</h3>
      </header>
      <div className={styles.body}>{children}</div>
    </article>
  );
}

export function ApartmentFeatures({ locale }: { locale: Locale }) {
  const c = getContent(locale);
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="przestrzen" title={c.space.title} image="/apartment-logo/przestrzen.webp?v=20270102-50" watermarked
          alt={tileText(locale, "spaceAlt")}>
          {c.space.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="wyposazenie" title={c.equipment.title} image="/apartment-logo/wyposazenie.webp?v=20270102-50" watermarked
          alt={tileText(locale, "equipmentAlt")}>
          <ul>{c.equipment.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <p>{c.equipment.note}</p>
        </FeatureCard>
        <FeatureCard id="w-cenie" title={c.included.title} image="/sunrise-media/apartment/w-cenie.webp?v=20270102-50" watermarked
          alt={tileText(locale, "includedAlt")}>
          {c.included.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <section className={styles.benefits} aria-labelledby="guest-benefits-heading">
            <h4 id="guest-benefits-heading">{c.guestBenefits.title}</h4>
            <ul>{c.guestBenefits.items.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ul>
            <p className={styles.benefitNote}>{c.guestBenefits.note}</p>
          </section>
        </FeatureCard>
        <FeatureCard id="faq" title={c.faq.title} image="/sunrise-media/apartment/faq.webp?v=20270102-50" watermarked
          alt={tileText(locale, "faqAlt")}>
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
      <p className={styles.note}>{tileText(locale, "featureNote")}</p>
    </>
  );
}


export function StayRules({ locale }: { locale: Locale }) {
  const { rules } = getContent(locale);
  const [family, arrival] = rules.sections;
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="dzieci-zwierzeta" title={family.title} image="/sunrise-media/apartment/zasady-rodzina.webp?v=20270102-50" watermarked
          alt={tileText(locale, "familyAlt")}>
          {family.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="przyjazd-wyjazd" title={arrival.title} image="/sunrise-media/apartment/przyjazd-wyjazd.webp?v=20270102-50" watermarked
          alt={tileText(locale, "arrivalAlt")}>
          {arrival.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
      </div>
      <p className={styles.note}>{tileText(locale, "rulesNote")}</p>
    </>
  );
}

export function TravelDirections({ locale }: { locale: Locale }) {
  const { directions } = getContent(locale);
  const [kutaisi, istanbul] = directions.sections;
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="przez-kutaisi" title={kutaisi.title} image="/sunrise-media/travel/kutaisi.webp?v=20270102-50" imageHeight={853} watermarked
          alt={tileText(locale, "kutaisiAlt")}>
          {kutaisi.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="przez-stambul" title={istanbul.title} image="/sunrise-media/travel/istanbul.webp?v=20270102-50" imageHeight={853} watermarked
          alt={tileText(locale, "istanbulAlt")}>
          {istanbul.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
      </div>
      <p className={styles.note}>{tileText(locale, "directionsNote")}</p>
    </>
  );
}
