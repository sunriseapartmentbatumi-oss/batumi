import Image from "next/image";
import Link from "next/link";
import { getContent, getUi, routePath, type Locale } from "@/lib/i18n";
import styles from "./attraction-cards.module.css";

export function AttractionCards({ locale, headingLevel = 3 }: { locale: Locale; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const { guide } = getContent(locale);
  const ui = getUi(locale).guide;
  return (
    <>
      <div className={styles.grid}>
        {guide.items.map((item) => (
          <article className={styles.card} key={item.id} id={`atrakcja-${item.id}`} aria-labelledby={`atrakcja-${item.id}-h`}>
            <Image src={`/sunrise-media/attractions/${item.image}?v=20270102-50`} alt={item.alt} width={960} height={640} sizes="(max-width: 680px) 100vw, (max-width: 980px) 50vw, 400px" className={styles.image} unoptimized loading="lazy" />
            <div className={styles.body}>
              <Heading id={`atrakcja-${item.id}-h`}>{item.title}</Heading>
              <p>{item.text}</p>
              <div className={styles.links}>
                <a href={item.source} rel="noopener noreferrer" target="_blank">{item.sourceLabel} ↗</a>
                {item.id === "wycieczki" && <Link href={routePath("contact", locale)}>{ui.askDriver}</Link>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>{guide.more} {ui.imageNote}</p>
    </>
  );
}
