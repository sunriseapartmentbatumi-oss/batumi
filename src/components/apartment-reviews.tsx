"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { languageInfo, type Locale } from "@/lib/languages";
import { publicReviewsSchema, REVIEW_MAX, REVIEW_MIN, REVIEW_NAME_MAX, type PublicReview, type ReviewResult } from "@/lib/reviews/contract";
import { getReviewUi } from "@/lib/reviews/ui";
import { LegalDialog } from "./legal-dialog";
import styles from "./apartment-reviews.module.css";

export function ApartmentReviews({ locale }: { locale: Locale }) {
  const t = getReviewUi(locale);
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [listState, setListState] = useState<"loading" | "ready" | "failed">("loading");
  const [rating, setRating] = useState<number | null>(null);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const starting = useRef(0);

  const refresh = useCallback(async (signal?: AbortSignal) => {
    setListState("loading");
    try {
      const r = await fetch("/api/reviews", { cache: "no-store", signal });
      if (!r.ok) throw new Error("unavailable");
      const data: unknown = (await r.json()).reviews;
      const parsed = publicReviewsSchema.safeParse(data);
      if (!parsed.success) throw new Error("invalid");
      if (!signal?.aborted) { setReviews(parsed.data); setListState("ready"); }
    } catch { if (!signal?.aborted) { setListState("failed"); setReviews([]); } }
  }, []);
  useEffect(() => {
    starting.current = Date.now();
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, [refresh]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const fields = new URLSearchParams();
    for (const [k,v] of new FormData(form)) if (typeof v === "string") fields.set(k,v);
    fields.set("form_started", String(starting.current));
    fields.set("locale", locale);
    setResult(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/reviews", { method: "POST", body: fields, cache: "no-store" });
      if (response.status === 201) {
        setResult("submitted"); form.reset(); setRating(null); starting.current = Date.now();
      } else {
        setResult(response.status === 429 ? "rateLimited" : response.status >= 400 && response.status < 500 ? "invalid" : "unavailable");
      }
    } catch {
      setResult("unavailable");
    } finally { setSubmitting(false); }
  }

  return (
    <section id="opinie" className={`wrap ${styles.section}`} aria-labelledby="opinie-h">
      <div className={styles.panel}>
        <header className={styles.heading}>
          <div className={styles.emblem} aria-hidden="true">✦</div>
          <div><h2 id="opinie-h">{t.title}</h2><p>{t.intro}</p></div>
        </header>
        <div className={styles.content}>
          <div className={styles.list}>
            <h3>{t.latest}</h3>
            <p className={styles.note}>{t.note}</p>
            {listState === "loading" && <p role="status">{t.loading}</p>}
            {listState === "failed" && <div role="status"><p>{t.unavailable}</p><button type="button" className={styles.secondary} onClick={() => void refresh()}>{t.retry}</button></div>}
            {listState === "ready" && reviews.length === 0 && <p className={styles.empty}>{t.empty}</p>}
            {listState === "ready" && reviews.length > 0 && <ul className={styles.cards}>
              {reviews.map(review => (
                <li key={review.id} className={styles.review}>
                  <div className={styles.reviewTop}>
                    <strong dir="auto">{review.display_name || t.anonymous}</strong>
                    <time dateTime={review.published_on}>{new Intl.DateTimeFormat(languageInfo[locale].intl,{dateStyle:"medium",timeZone:"UTC"}).format(new Date(review.published_on + "T00:00:00Z"))}</time>
                  </div>
                  <span dir="ltr" className={styles.stars} aria-label={`${t.rating}: ${review.rating}/5`}><span aria-hidden="true">{"★".repeat(review.rating)}{"☆".repeat(5-review.rating)}</span></span>
                  <p dir="auto" className={styles.body}>{review.body}</p>
                </li>
              ))}
            </ul>}
          </div>
          <form onSubmit={submit} className={styles.form}>
            <h3>{t.form}</h3>
            <fieldset disabled={submitting} className={styles.fields}>
              <label>{t.name}<input name="name" maxLength={REVIEW_NAME_MAX} type="text" autoComplete="off" /></label>
              <fieldset className={styles.rating}>
                <legend>{t.rating}</legend>
                <div className={styles.choices} dir="ltr">
                  {[1,2,3,4,5].map(value =>
                    <label className={styles.choice} key={value}>
                      <input type="radio" name="rating" value={value} required checked={rating === value} onChange={() => setRating(value)} />
                      <span className={rating !== null && value <= rating ? styles.selected : ""}><span aria-hidden="true">★</span> {value}</span>
                    </label>
                  )}
                </div>
              </fieldset>
              <label>{t.text}<textarea name="text" required minLength={REVIEW_MIN} maxLength={REVIEW_MAX} rows={5} /></label>
              <div aria-hidden="true" className={styles.trap}><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
              <label className={styles.consent}><input type="checkbox" name="consent" value="yes" required /> <span>{t.consent}</span></label>
              <p className={styles.legal}><LegalDialog kind="privacy" locale={locale} label={t.privacy} closeLabel={t.close} /></p>
              <button type="submit" className={styles.submit}>{submitting ? t.submitting : t.submit}</button>
            </fieldset>
            {result && <p role={result === "submitted" ? "status" : "alert"} className={result === "submitted" ? styles.success : styles.error}>{t[result]}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
