import { languageInfo } from "@/lib/languages";
import type { Locale } from "@/lib/i18n";
import { localizedInsuranceText, localizedPlanName } from "@/lib/insurance-copy";
import styles from "./insurance-comparison.module.css";

type Limit = number | "none" | "select" | "unlimited" | { upTo: number };
type Plan = { name: string; medical: Limit; medicalMax: number; accident: Limit; liability: Limit; luggage: Limit; premium: number | null };
const allianz: Plan[] = [
  { name: "Komfort", medical: 300000, medicalMax: 300000, accident: 10000, liability: 1000000, luggage: "none", premium: 109 },
  { name: "Plus", medical: 500000, medicalMax: 500000, accident: 25000, liability: 1000000, luggage: 2000, premium: 158 },
  { name: "Ekstra", medical: 800000, medicalMax: 800000, accident: 60000, liability: 1000000, luggage: 10000, premium: 227 },
  { name: "Max", medical: 5000000, medicalMax: 5000000, accident: 150000, liability: 2000000, luggage: 20000, premium: 354 },
];
const generali: Plan[] = [
  { name: "Oszczędny", medical: 100000, medicalMax: 100000, accident: 15000, liability: "none", luggage: "none", premium: 170 },
  { name: "Optymalny", medical: 300000, medicalMax: 300000, accident: 30000, liability: 100000, luggage: 500, premium: 266 },
  { name: "Elastyczny", medical: { upTo: 5000000 }, medicalMax: 5000000, accident: "select", liability: { upTo: 2000000 }, luggage: "select", premium: 526 },
];

const providers = [
  { name: "Allianz", product: "Moja podróż", tone: "blue", plans: allianz, transport: "unlimited" as Limit,
    owu: "https://www.allianz.pl/content/dam/onemarketing/cee/azpl/dokumenty/turystyczne/moja-podroz/2026-05/MP-owu-przewodnik-05-26.pdf" },
  { name: "Generali", product: "Z myślą o podróży", tone: "red", plans: generali, transport: 10000000 as Limit,
    owu: "https://www.generali.pl/media/Ogolne_Warunki_Ubezpieczenia_Generali_z_mysla_o_podrozy_obowiazujace_od_21_05_2026_r_9bc7c53061.pdf" },
] as const;

export function InsuranceComparison({ locale }: { locale: Locale }) {
  const format = (n: number) => new Intl.NumberFormat(languageInfo[locale].intl, { maximumFractionDigits: 2 }).format(n) + ((locale === "pl" ? " zł" : " PLN"));
  const limit = (v: Limit): string => {
    if (typeof v === "number") return format(v);
    if (typeof v === "object") return (localizedInsuranceText(locale, "upTo")) + format(v.upTo);
    return v === "none" ? (localizedInsuranceText(locale, "notIncluded")) :
      v === "select" ? (localizedInsuranceText(locale, "selectable")) : (localizedInsuranceText(locale, "unlimited"));
  };
  return (
    <section className={styles.section} aria-labelledby="insurance-comparison-heading" id="porownanie-ubezpieczen">
      <header className={styles.intro}>
        <h3 id="insurance-comparison-heading">{localizedInsuranceText(locale, "comparisonTitle")}</h3>
        <p>{localizedInsuranceText(locale, "illustrativeTrip")}</p>
        <p className={styles.note}>{localizedInsuranceText(locale, "comparisonPreview")}</p>
      </header>
      <section className={styles.settlement} aria-labelledby="insurance-settlement-heading" id="rozliczenie-leczenia">
        <h4 id="insurance-settlement-heading">{localizedInsuranceText(locale, "settlementTitle")}</h4>
        <p>{localizedInsuranceText(locale, "cashlessWarning")}</p>
        <div className={styles.settlementGrid}>
          <article className={`${styles.settlementCard} ${styles.blue}`}>
            <h5>Allianz</h5>
            <dl>
              <div><dt>{localizedInsuranceText(locale, "doctor")}</dt><dd>{localizedInsuranceText(locale, "allianzDoctor")}</dd></div>
              <div><dt>{localizedInsuranceText(locale, "hospital")}</dt><dd>{localizedInsuranceText(locale, "allianzHospital")}</dd></div>
              <div><dt>{localizedInsuranceText(locale, "selfPay")}</dt><dd>{localizedInsuranceText(locale, "allianzReimbursement")}</dd></div>
            </dl>
            <a href={providers[0].owu} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "allianzTerms")} ↗</a>
          </article>
          <article className={`${styles.settlementCard} ${styles.red}`}>
            <h5>Generali</h5>
            <dl>
              <div><dt>{localizedInsuranceText(locale, "doctor")}</dt><dd>{localizedInsuranceText(locale, "generaliDoctor")}</dd></div>
              <div><dt>{localizedInsuranceText(locale, "hospital")}</dt><dd>{localizedInsuranceText(locale, "generaliHospital")}</dd></div>
              <div><dt>{localizedInsuranceText(locale, "selfPay")}</dt><dd>{localizedInsuranceText(locale, "generaliReimbursement")}</dd></div>
            </dl>
            <a href={providers[1].owu} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "generaliTerms")} ↗</a>
            <a href="https://www.generali.pl/dla-ciebie/podroze-zagraniczne" target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "generaliProductInfo")} ↗</a>
          </article>
        </div>
        <div className={styles.settlementAdvice}>
          <strong>{localizedInsuranceText(locale, "cashReserve")}</strong>
          <p>{localizedInsuranceText(locale, "cashlessAdvice")}</p>
          <p className={styles.note}>{localizedInsuranceText(locale, "cashlessConfirmation")}{" "}<a href="https://www.knf.gov.pl/knf/pl/komponenty/img/Ubezpieczenia_podrozne_co_warto_o_nich_wiedziec_w_praktyce_90531.pdf#page=62" target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "knfGuide")} ↗</a></p>
        </div>
      </section>
      <div className={styles.providers}>
        {providers.map(provider => (
          <article className={`${styles.provider} ${styles[provider.tone]}`} key={provider.name} aria-label={provider.name}>
            <header className={styles.brand}>
              <h4>{provider.name}</h4>
              <p>{localizedPlanName(locale, provider.product)}</p>
            </header>
            <div className={styles.plans}>
              {provider.plans.map(plan => (
                <article className={styles.plan} key={plan.name}>
                  <h5>{localizedPlanName(locale, plan.name)}</h5>
                  <div className={styles.price}>
                    <strong>{plan.premium === null ? (localizedInsuranceText(locale, "quotePending")) : format(plan.premium)}</strong>
                    <span>{localizedInsuranceText(locale, "family")}</span>
                    {plan.premium !== null && <small>{localizedInsuranceText(locale, "approx")}{format(plan.premium / 21)}{localizedInsuranceText(locale, "personPerDay")}</small>}
                  </div>
                  <div className={styles.medical}>
                    <span>{provider.name === "Generali" ? (localizedInsuranceText(locale, "medicalAssistance")) : (localizedInsuranceText(locale, "medicalExpenses"))}</span>
                    <strong>{limit(plan.medical)}</strong>
                    <div className={styles.track} aria-hidden="true"><div className={styles.bar} style={{ width: `${plan.medicalMax / 5000000 * 100}%` }} /></div>
                  </div>
                  <dl className={styles.limits}>
                    <div><dt>{localizedInsuranceText(locale, "accident")}</dt><dd>{limit(plan.accident)}</dd></div>
                    <div><dt>{localizedInsuranceText(locale, "liability")}</dt><dd>{limit(plan.liability)}</dd></div>
                    <div><dt>{localizedInsuranceText(locale, "luggage")}</dt><dd>{limit(plan.luggage)}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
            <div className={styles.common}>
              <h5>{localizedInsuranceText(locale, "commonPlans")}</h5>
              <dl className={styles.limits}>
                <div><dt>{localizedInsuranceText(locale, "transport")}</dt><dd>{limit(provider.transport)}</dd></div>
                <div><dt>{localizedInsuranceText(locale, "chronicIllness")}</dt><dd>{localizedInsuranceText(locale, "included")}</dd></div>
                {provider.name === "Allianz" ? <div><dt>{localizedInsuranceText(locale, "rescue")}</dt><dd>{format(100000)}</dd></div> : <>
                  <div><dt>{localizedInsuranceText(locale, "rescue")}</dt><dd>{localizedInsuranceText(locale, "assistanceLimit")}</dd></div>
                  <div><dt>{localizedInsuranceText(locale, "followupTreatment")}</dt><dd>{format(5000)}</dd></div>
                  <div><dt>{localizedInsuranceText(locale, "burglary")}</dt><dd>{format(5000)}</dd></div>
                </>}
              </dl>
              <a href={provider.owu} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "policyTerms")} · 21.05.2026 ↗</a>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>{localizedInsuranceText(locale, "comparisonDisclaimer")}</p>
    </section>
  );
}
