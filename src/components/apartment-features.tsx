import Image from "next/image";
import type { ReactNode } from "react";
import { getContent, type Locale } from "@/lib/i18n";
import styles from "./apartment-features.module.css";

function FeatureCard({ id, title, image, imageHeight = 720, alt, children }: {
  id: string;
  title: string;
  image: string;
  imageHeight?: number;
  alt: string;
  children: ReactNode;
}) {
  return (
    <article id={id} className={styles.card} aria-labelledby={`${id}-heading`}>
      <header className={styles.banner}>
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
  const en = (locale !== "pl" && locale !== "ru");
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="przestrzen" title={c.space.title} image="/apartment/przestrzen.webp"
          alt={locale === "ru" ? "Фотография гостиной и спальни, обработанная ИИ" : en ? "AI-enhanced photograph of the sitting and sleeping area" : "Opracowane przez AI zdjęcie strefy dziennej i sypialnianej"}>
          {c.space.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="wyposazenie" title={c.equipment.title} image="/apartment/wyposazenie.webp"
          alt={locale === "ru" ? "Фотография мини-кухни, обработанная ИИ" : en ? "AI-enhanced photograph of the apartment kitchenette" : "Opracowane przez AI zdjęcie aneksu kuchennego"}>
          <ul>{c.equipment.items.map((i) => <li key={i}>{i}</li>)}</ul>
          <p>{c.equipment.note}</p>
        </FeatureCard>
        <FeatureCard id="w-cenie" title={c.included.title} image="/apartment/w-cenie.webp"
          alt={locale === "ru" ? "Иллюстрация свежего белья, полотенец и халата" : en ? "Illustration of fresh bed linen, towels and a bathrobe" : "Ilustracja świeżej pościeli, ręczników i szlafroka"}>
          {c.included.paragraphs.map((p) => <p key={p}>{p}</p>)}
          <section className={styles.benefits} aria-labelledby="guest-benefits-heading">
            <h4 id="guest-benefits-heading">{c.guestBenefits.title}</h4>
            <ul>{c.guestBenefits.items.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ul>
            <p className={styles.benefitNote}>{c.guestBenefits.note}</p>
          </section>
        </FeatureCard>
        <FeatureCard id="faq" title={c.faq.title} image="/apartment/faq.webp"
          alt={locale === "ru" ? "Иллюстрация пары, планирующей путешествие" : en ? "Illustration of a couple planning their trip" : "Ilustracja pary planującej podróż"}>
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
      <p className={styles.note}>{locale === "ru" ? "Первые два изображения — фотографии апартамента, обработанные ИИ. Остальные — иллюстрации ИИ, а не фотографии апартамента или вида из него." : en
        ? "The first two images are AI-enhanced apartment photos. The other images are AI illustrations, not photographs of the apartment or its view."
        : "Dwie pierwsze grafiki opracowano na podstawie zdjęć apartamentu z użyciem AI. Pozostałe to ilustracje AI, a nie zdjęcia apartamentu ani widoku z jego okien."}</p>
    </>
  );
}


export function StayRules({ locale }: { locale: Locale }) {
  const { rules } = getContent(locale);
  const en = (locale !== "pl" && locale !== "ru");
  const [family, arrival] = rules.sections;
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="dzieci-zwierzeta" title={family.title} image="/apartment/zasady-rodzina.webp"
          alt={locale === "ru" ? "Иллюстрация ИИ: семья с ребёнком и маленькой собакой на набережной" : en ? "AI illustration of a family with a child and a small dog on a seaside promenade" : "Ilustracja AI rodziny z dzieckiem i małym psem na nadmorskiej promenadzie"}>
          {family.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="przyjazd-wyjazd" title={arrival.title} image="/apartment/przyjazd-wyjazd.webp"
          alt={locale === "ru" ? "Иллюстрация ИИ: путешественники получают ключ-карту на воображаемой стойке регистрации отеля" : en ? "AI illustration of travellers receiving a key card at an imagined hotel reception" : "Ilustracja AI podróżnych odbierających kartę w wyobrażonej recepcji hotelowej"}>
          {arrival.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
      </div>
      <p className={styles.note}>{locale === "ru" ? "Иллюстрации ИИ, а не фотографии реальных гостей, набережной или стойки регистрации здания." : en
        ? "AI illustrations, not photographs of actual guests, the promenade or the building's reception."
        : "Ilustracje AI – nie są zdjęciami rzeczywistych gości, promenady ani recepcji budynku."}</p>
    </>
  );
}

export function TravelDirections({ locale }: { locale: Locale }) {
  const { directions } = getContent(locale);
  const en = (locale !== "pl" && locale !== "ru");
  const [kutaisi, istanbul] = directions.sections;
  return (
    <>
      <div className={styles.grid}>
        <FeatureCard id="przez-kutaisi" title={kutaisi.title} image="/travel/kutaisi.webp" imageHeight={853}
          alt={locale === "ru" ? "Иллюстрация ИИ: аэропорт и пассажирский самолёт на фоне Кавказских гор" : en ? "AI illustration of an airport and passenger aircraft against the Caucasus mountains" : "Ilustracja AI lotniska i samolotu na tle gór Kaukazu"}>
          {kutaisi.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
        <FeatureCard id="przez-stambul" title={istanbul.title} image="/travel/istanbul.webp" imageHeight={853}
          alt={locale === "ru" ? "Иллюстрация ИИ: Босфор и историческая панорама Стамбула на закате" : en ? "AI illustration of the Bosphorus and the historic Istanbul skyline at sunset" : "Ilustracja AI Bosforu i zabytkowej panoramy Stambułu o zachodzie słońca"}>
          {istanbul.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </FeatureCard>
      </div>
      <p className={styles.note}>{locale === "ru" ? "Туристические иллюстрации ИИ, а не документальные фотографии аэропорта или города." : en
        ? "AI travel illustrations, not documentary photographs of the airport or city."
        : "Ilustracje podróżnicze AI – nie są zdjęciami dokumentalnymi lotniska ani miasta."}</p>
    </>
  );
}
