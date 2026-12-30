import { getInternationalInfo, legalReviewedOn } from "@/lib/international-info";
import { languageInfo, type Locale } from "@/lib/languages";
import styles from "./international-info.module.css";

export function InternationalInfo({locale}:{locale:Locale}) {
 const t=getInternationalInfo(locale);
 const reviewed=new Intl.DateTimeFormat(languageInfo[locale].intl,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(legalReviewedOn+"T00:00:00Z"));
 return <section className={`wrap ${styles.section}`} id="informacje-miedzynarodowe" aria-labelledby="international-heading">
  <div className={styles.panel}>
   <header className={styles.header}><div><h2 id="international-heading">{t.title}</h2><p>{t.intro}</p></div><p className={styles.checked}>{t.verified}: <time dateTime={legalReviewedOn}>{reviewed}</time></p></header>
   <div className={styles.grid}>
    {t.topics.map(topic=><article className={styles.topic} key={topic.title}>
      <div className={styles.topicHeading}><span aria-hidden="true">{topic.icon}</span><h3>{topic.title}</h3></div>
      <p>{topic.body}</p>
      <div className={styles.sources}><span>{t.source}: </span>{topic.sources.map(([label,href])=><a key={href} href={href} target="_blank" rel="noopener noreferrer" lang="en">{label} ↗</a>)}</div>
    </article>)}
    <article className={styles.emergency}><h3>{t.emergency}</h3><span dir="ltr">112</span><a href={t.emergencySource[1]} lang="en" target="_blank" rel="noopener noreferrer">{t.emergencySource[0]} ↗</a></article>
   </div>
   <p className={styles.note}>{t.note}</p>
  </div>
 </section>;
}
