import Image from "next/image";
import type { Locale } from "@/lib/languages";
import { languageInfo } from "@/lib/languages";
import { mobileTravelArt, mobileTravelCopy, mobileTravelReviewedOn, mobileTravelSources as sources, magtiPromotions, magtiDataPackages, magtiESimPrice, magtiCocktailPrice } from "@/lib/mobile-travel";
import styles from "./mobile-travel.module.css";
import type { ReactNode } from "react";
import { mobileTravelSectionId } from "@/lib/mobile-travel-nav";

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

export function MobileTravel({ locale }: { locale: Locale }) {
  const t = mobileTravelCopy[locale];
  const art = mobileTravelArt[locale];
  const checked = new Intl.DateTimeFormat(languageInfo[locale].intl, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(mobileTravelReviewedOn + "T00:00:00Z"));
  const money = (price: number) => <bdi dir="ltr">{price} GEL</bdi>;
  return (
    <section className={styles.panel} id={mobileTravelSectionId} aria-labelledby="mobile-travel-heading">
      <header className={styles.header}>
        <div><h3 id="mobile-travel-heading">{t.title}</h3><p>{t.intro}</p></div>
        <p className={styles.verified}>{t.checked}: <time dateTime={mobileTravelReviewedOn}>{checked}</time></p>
      </header>
      <div className={styles.columns}>
        <article className={styles.card}>
          <div className={styles.setupHeading}><h4>{t.setup}</h4><strong className={styles.esimPrice}>{money(magtiESimPrice)}</strong></div>
          <figure className={styles.travelArt}>
            <Image src="/sunrise-media/travel/esim-magti.webp?v=20270102-50" alt={art.alt} width={1279} height={720}
              sizes="(max-width: 850px) 100vw, (max-width: 1200px) 50vw, 550px" className={styles.travelImage} unoptimized loading="lazy" />
            <figcaption>{art.caption}</figcaption>
          </figure>
          <ol className={styles.steps}>{t.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <div className={styles.links}>
            <ExternalLink href={sources.airport}>{t.airport}</ExternalLink>
            <ExternalLink href={sources.offices}>{t.offices}</ExternalLink>
            <ExternalLink href={sources.esim}>{t.esim}</ExternalLink>
            <ExternalLink href={sources.esimPrice}>{t.esimPrice}</ExternalLink>
          </div>
        </article>
        <article className={styles.card}>
          <h4>{t.plans}</h4>
          <div className={styles.promo}>
            <h5>{t.promo}</h5>
            <p>{t.promoNote}</p>
            <dl className={styles.rates}>
              {magtiPromotions.map(plan => <div key={plan.key} className={plan.key === "weekly" ? styles.weekly : undefined}>
                <dt>{t[plan.key]} <small><bdi dir="ltr">{plan.code}</bdi> · {t[plan.duration]}</small></dt>
                <dd>{money(plan.price)}</dd>
              </div>)}
            </dl>
            <p className={styles.tip}>{t.promoTip}</p>
          </div>
          <h5 className={styles.regularTitle}>{t.regular}</h5>
          <dl className={styles.dataGrid}>{magtiDataPackages.map(plan => <div key={plan.gb}><dt><bdi dir="ltr">{plan.gb} GB</bdi></dt><dd>{money(plan.price)}</dd></div>)}</dl>
          <div className={styles.cocktail}><span>{t.unlimited}</span><strong>{money(magtiCocktailPrice)}</strong></div>
          <p className={styles.foot}>{t.regularNote}</p>
          <div className={styles.links}>
            <ExternalLink href={sources.tariffs}>{t.tariffs}</ExternalLink>
            <ExternalLink href={sources.conditions}>{t.conditions}</ExternalLink>
            <ExternalLink href={sources.allConditions}>{t.allConditions}</ExternalLink>
            <ExternalLink href={sources.cocktail}>Cocktail 60</ExternalLink>
          </div>
        </article>
      </div>
      <h4 className={styles.appsHeading}>{t.apps}</h4>
      <div className={styles.apps}>
        <article className={styles.app}>
          <h5><span className={styles.magti}>MyMagti</span></h5>
          <p>{t.magti}</p>
          <div className={styles.links}><ExternalLink href={sources.myMagtiIos}>App Store</ExternalLink><ExternalLink href={sources.myMagtiAndroid}>Google Play</ExternalLink><ExternalLink href={sources.myMagtiWeb}>{t.web}</ExternalLink></div>
        </article>
        <article className={styles.app}>
          <h5><span className={styles.bolt}>Bolt</span></h5>
          <p>{t.bolt}</p>
          <div className={styles.links}><ExternalLink href={sources.bolt}>{t.download}</ExternalLink><ExternalLink href={sources.payment}>{t.payment}</ExternalLink></div>
        </article>
        <article className={styles.app}>
          <h5><span className={styles.revolut}>Revolut</span></h5>
          <p>{t.revolut}</p>
          <div className={styles.links}><ExternalLink href={sources.revolut}>{t.download}</ExternalLink><ExternalLink href={sources.gel}>{t.gel}</ExternalLink><ExternalLink href={sources.fees}>{t.fees}</ExternalLink></div>
        </article>
      </div>
    </section>
  );
}
