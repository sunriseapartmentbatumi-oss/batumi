import type { Locale } from "@/lib/i18n";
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
  const en = (locale !== "pl" && locale !== "ru");
  const format = (n: number) => new Intl.NumberFormat(locale === "ru" ? "ru-RU" : en ? "en-GB" : "pl-PL", { maximumFractionDigits: 2 }).format(n) + (locale === "ru" ? " PLN" : en ? " PLN" : " zł");
  const limit = (v: Limit): string => {
    if (typeof v === "number") return format(v);
    if (typeof v === "object") return (locale === "ru" ? "До " : en ? "Up to " : "Do ") + format(v.upTo);
    return v === "none" ? (locale === "ru" ? "Не включено" : en ? "Not included" : "Brak") :
      v === "select" ? (locale === "ru" ? "На выбор" : en ? "Selectable" : "Do wyboru") : (locale === "ru" ? "Без денежного лимита" : en ? "No monetary limit" : "Bez limitu kwotowego");
  };
  return (
    <section className={styles.section} aria-labelledby="insurance-comparison-heading" id="porownanie-ubezpieczen">
      <header className={styles.intro}>
        <h3 id="insurance-comparison-heading">{locale === "ru" ? "Какую туристическую страховку выбрать для Грузии?" : en ? "Which travel insurance plan for Georgia?" : "Jaki wariant ubezpieczenia jadąc do Gruzji?"}</h3>
        <p>{locale === "ru" ? "Пример поездки: Батуми, 12–18 апреля 2027 г. · 7 дней · 2 взрослых и 1 ребёнок (годы рождения 1990, 1992, 2017) · отдых без дополнительных опций." : en ? "Illustrative trip: Batumi, 12–18 April 2027 · 7 days · 2 adults and 1 child (birth years 1990, 1992, 2017) · leisure, no optional extensions." : "Przykładowy wyjazd: Batumi, 12–18.04.2027 · 7 dni · rodzina 2+1 (roczniki 1990, 1992, 2017) · wypoczynek, bez dodatkowych rozszerzeń."}</p>
        <p className={styles.note}>{locale === "ru" ? "Предварительное сравнение · примерные взносы Allianz от 28.12.2026; взносы Generali предоставлены хозяином. Суммы в PLN; лимиты на одного застрахованного с учётом условий полиса. Взносы за всю семью." : en ? "Comparison preview · sample Allianz premiums from 28 December 2026; Generali premiums supplied by the owner. Amounts in PLN; coverage limits are per insured person, subject to the policy terms. Premiums cover the entire family." : "Porównanie robocze · przykładowe składki Allianz z 28.12.2026; składki Generali przekazane przez właściciela. Kwoty w PLN; limity ochrony na osobę, z zastrzeżeniem OWU. Składki za całą rodzinę."}</p>
      </header>
      <section className={styles.settlement} aria-labelledby="insurance-settlement-heading" id="rozliczenie-leczenia">
        <h4 id="insurance-settlement-heading">{locale === "ru" ? "Кто оплачивает лечение в Грузии?" : en ? "Who pays for treatment in Georgia?" : "Kto płaci za leczenie w Gruzji?"}</h4>
        <p>{locale === "ru" ? "Высокая страховая сумма не гарантирует безналичного лечения. Например, после травмы, требующей консультации ортопеда, уточните у службы assistance, выставит ли клиника счёт страховщику или сначала нужно заплатить самостоятельно." : en ? "A high sum insured does not guarantee cashless treatment. For example, after an injury requiring an orthopaedic consultation, confirm with assistance whether the clinic will bill the insurer or ask you to pay first." : "Wysoka suma ubezpieczenia nie gwarantuje leczenia bezgotówkowego. Przykład: po urazie wymagającym wizyty u ortopedy zapytaj assistance, czy placówka rozliczy się z ubezpieczycielem, czy musisz najpierw zapłacić samodzielnie."}</p>
        <div className={styles.settlementGrid}>
          <article className={`${styles.settlementCard} ${styles.blue}`}>
            <h5>Allianz</h5>
            <dl>
              <div><dt>{locale === "ru" ? "Врач / специалист / клиника" : en ? "Doctor / specialist / clinic" : "Lekarz / specjalista / przychodnia"}</dt><dd>{locale === "ru" ? "Организует и покрывает необходимое лечение при внезапной болезни или несчастном случае. При необходимости может предоставить гарантию оплаты или аванс медицинской организации в пределах лимитов полиса." : en ? "Arranges and covers medically necessary treatment after sudden illness or accident. If required, it may guarantee payment or advance funds to the provider, within policy limits." : "Organizuje i pokrywa niezbędne leczenie po nagłym zachorowaniu lub wypadku. Może udzielić placówce gwarancji zapłaty albo wpłacić zaliczkę w granicach limitów polisy."}</dd></div>
              <div><dt>{locale === "ru" ? "Больница" : en ? "Hospital" : "Szpital"}</dt><dd>{locale === "ru" ? "Организация и оплата необходимого лечения; место лечения согласуется через центр assistance." : en ? "Organisation and coverage of necessary treatment, with the place of treatment agreed through the assistance centre." : "Organizacja i pokrycie kosztów niezbędnego leczenia; uzgodnienie miejsca leczenia przez centrum assistance."}</dd></div>
              <div><dt>{locale === "ru" ? "Если вы платите сами" : en ? "If you pay yourself" : "Jeśli płacisz samodzielnie"}</dt><dd>{locale === "ru" ? "Документально подтверждённые расходы, покрываемые полисом, могут возмещаться, если страховщик не может организовать лечение по независящим от него причинам. Сообщите о событии незамедлительно, в течение 3 дней с момента, когда узнали о нём, согласно условиям полиса." : en ? "Documented eligible expenses may be reimbursed if the insurer cannot arrange treatment for reasons beyond its control. Report promptly, within 3 days of becoming aware of the loss under the policy terms." : "Jeżeli nie można zorganizować leczenia z przyczyn niezależnych od ubezpieczyciela, OWU przewidują zwrot udokumentowanych kosztów objętych ochroną. Zgłoś szkodę niezwłocznie, najpóźniej w ciągu 3 dni od dowiedzenia się o niej."}</dd></div>
            </dl>
            <a href={providers[0].owu} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Условия полиса: п. 4, 64–65, 71, 212, 235, 237" : en ? "Policy terms: sections 4, 64–65, 71, 212, 235, 237" : "OWU: pkt 4, 64–65, 71, 212, 235, 237"} ↗</a>
          </article>
          <article className={`${styles.settlementCard} ${styles.red}`}>
            <h5>Generali</h5>
            <dl>
              <div><dt>{locale === "ru" ? "Врач / специалист / клиника" : en ? "Doctor / specialist / clinic" : "Lekarz / specjalista / przychodnia"}</dt><dd>{locale === "ru" ? "Покрывает необходимые консультации и амбулаторное лечение. По информации о продукте возможно безналичное урегулирование; условия также предусматривают возмещение после оплаты пациентом. Согласуйте способ оплаты до визита." : en ? "Covers medically necessary consultations and outpatient treatment. Cashless settlement is possible according to the product information; the policy also allows reimbursement after the patient pays. Confirm the arrangement before the visit." : "Obejmuje niezbędne konsultacje i leczenie ambulatoryjne. Materiały produktowe dopuszczają rozliczenie bezgotówkowe; OWU przewidują też refundację po zapłacie przez pacjenta. Uzgodnij formę rozliczenia przed wizytą."}</dd></div>
              <div><dt>{locale === "ru" ? "Больница" : en ? "Hospital" : "Szpital"}</dt><dd>{locale === "ru" ? "Условия прямо предусматривают оплату покрываемых расходов госпитализации непосредственно больнице или через представителя страховщика." : en ? "The policy expressly provides for direct payment of eligible hospital charges to the hospital or via the insurer’s representative." : "OWU wprost przewidują pokrycie uzasadnionych kosztów hospitalizacji bezpośrednio na konto szpitala lub przez przedstawiciela ubezpieczyciela."}</dd></div>
              <div><dt>{locale === "ru" ? "Если вы платите сами" : en ? "If you pay yourself" : "Jeśli płacisz samodzielnie"}</dt><dd>{locale === "ru" ? "Свяжитесь с assistance до самостоятельной организации лечения, по возможности в течение 24 часов. Для возмещения по §15(8) подайте письменное заявление, медицинские документы, счета и подтверждения оплаты в течение 7 дней после возвращения, не позднее 45 дней после несчастного случая, если это объективно возможно." : en ? "Call assistance before arranging treatment yourself, within 24 hours if possible. For reimbursement under §15(8), submit a written claim, medical records, invoices and payment evidence within 7 days of returning, no later than 45 days after the accident if objectively possible." : "Zadzwoń do assistance przed samodzielną organizacją leczenia, w ciągu 24 godzin, jeżeli to możliwe. Przy refundacji z §15 ust. 8 złóż pisemne roszczenie, dokumentację medyczną, rachunki i dowody zapłaty w ciągu 7 dni od powrotu, nie później niż 45 dni od wypadku, o ile było to obiektywnie możliwe."}</dd></div>
            </dl>
            <a href={providers[1].owu} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Условия полиса: §12(2), §15(3), (6)–(8)" : en ? "Policy terms: §12(2), §15(3), (6)–(8)" : "OWU: §12 ust. 2, §15 ust. 3, 6–8"} ↗</a>
            <a href="https://www.generali.pl/dla-ciebie/podroze-zagraniczne" target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Информация о продукте Generali (на польском)" : en ? "Generali product information (Polish)" : "Informacja produktowa Generali"} ↗</a>
          </article>
        </div>
        <div className={styles.settlementAdvice}>
          <strong>{locale === "ru" ? "Путешествуете без запаса наличных?" : en ? "Travelling without a cash reserve?" : "Podróżujesz bez zapasu gotówki?"}</strong>
          <p>{locale === "ru" ? "В государственных и частных учреждениях попросите assistance подтвердить, что выбранная клиника принимает прямую оплату или гарантию платежа за конкретную консультацию и обследования. Если нет, попросите указать другую подходящую клинику. При самостоятельной оплате сохраняйте медицинские документы, подробные счета и подтверждения оплаты. В экстренной ситуации не откладывайте необходимую помощь из-за формальностей." : en ? "In both public and private facilities, ask assistance for confirmation that the selected clinic accepts direct payment or a payment guarantee for the particular consultation and tests. If it does not, ask for another suitable facility. Keep medical records, itemised invoices and proof of payment if you pay yourself. In an emergency, do not delay necessary care to arrange insurance." : "Zarówno w placówkach publicznych, jak i prywatnych poproś assistance o potwierdzenie, że wybrana placówka zaakceptuje bezpośrednią płatność lub gwarancję za konkretną wizytę i badania. Jeśli nie, poproś o wskazanie innej odpowiedniej placówki. Jeżeli płacisz samodzielnie, zachowaj dokumentację medyczną, szczegółowe rachunki i dowody zapłaty. W nagłym zagrożeniu zdrowia lub życia nie opóźniaj niezbędnej pomocy z powodu formalności."}</p>
          <p className={styles.note}>{locale === "ru" ? "Доступность безналичного расчёта в конкретных клиниках Батуми ещё требует подтверждения для обоих страховщиков. Покрывается лечение по условиям полиса, а не любые плановые или контрольные визиты." : en ? "Actual cashless availability at specific clinics in Batumi still needs confirmation for both insurers. Cover is limited to eligible treatment under the policy, not routine or planned treatment." : "Dostępność rozliczeń bezgotówkowych w konkretnych placówkach w Batumi wymaga jeszcze potwierdzenia dla obu firm. Ochrona dotyczy leczenia objętego OWU, a nie dowolnych wizyt kontrolnych czy planowych."}{" "}<a href="https://www.knf.gov.pl/knf/pl/komponenty/img/Ubezpieczenia_podrozne_co_warto_o_nich_wiedziec_w_praktyce_90531.pdf#page=62" target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Руководство KNF, раздел V.4 (на польском)" : en ? "KNF guide, section V.4 (Polish)" : "Poradnik KNF, rozdział V.4"} ↗</a></p>
        </div>
      </section>
      <div className={styles.providers}>
        {providers.map(provider => (
          <article className={`${styles.provider} ${styles[provider.tone]}`} key={provider.name} aria-label={provider.name}>
            <header className={styles.brand}>
              <h4>{provider.name}</h4>
              <p>{provider.product}</p>
            </header>
            <div className={styles.plans}>
              {provider.plans.map(plan => (
                <article className={styles.plan} key={plan.name}>
                  <h5>{plan.name}</h5>
                  <div className={styles.price}>
                    <strong>{plan.premium === null ? (locale === "ru" ? "Требуется расчёт" : en ? "Quote pending" : "Do wyceny") : format(plan.premium)}</strong>
                    <span>{locale === "ru" ? "Семья / 7 дней" : en ? "Family / 7 days" : "Rodzina / 7 dni"}</span>
                    {plan.premium !== null && <small>{locale === "ru" ? "Около " : en ? "Approx. " : "Ok. "}{format(plan.premium / 21)}{locale === "ru" ? " / чел. / день" : en ? " / person / day" : " / os. / dzień"}</small>}
                  </div>
                  <div className={styles.medical}>
                    <span>{provider.name === "Generali" ? (locale === "ru" ? "Лечение и assistance" : en ? "Medical & assistance" : "Leczenie i assistance") : (locale === "ru" ? "Медицинские расходы" : en ? "Medical expenses" : "Koszty leczenia")}</span>
                    <strong>{limit(plan.medical)}</strong>
                    <div className={styles.track} aria-hidden="true"><div className={styles.bar} style={{ width: `${plan.medicalMax / 5000000 * 100}%` }} /></div>
                  </div>
                  <dl className={styles.limits}>
                    <div><dt>{locale === "ru" ? "Несчастные случаи" : en ? "Accident cover" : "NNW"}</dt><dd>{limit(plan.accident)}</dd></div>
                    <div><dt>{locale === "ru" ? "Гражданская ответственность" : en ? "Personal liability" : "OC prywatne"}</dt><dd>{limit(plan.liability)}</dd></div>
                    <div><dt>{locale === "ru" ? "Багаж" : en ? "Luggage" : "Bagaż"}</dt><dd>{limit(plan.luggage)}</dd></div>
                  </dl>
                </article>
              ))}
            </div>
            <div className={styles.common}>
              <h5>{locale === "ru" ? "Во всех указанных вариантах" : en ? "All listed plans" : "W każdym z wariantów"}</h5>
              <dl className={styles.limits}>
                <div><dt>{locale === "ru" ? "Медицинская транспортировка" : en ? "Medical transport" : "Transport medyczny"}</dt><dd>{limit(provider.transport)}</dd></div>
                <div><dt>{locale === "ru" ? "Обострение хронических заболеваний" : en ? "Exacerbation of chronic illness" : "Zaostrzenie chorób przewlekłych"}</dt><dd>{locale === "ru" ? "Включено (по условиям полиса)" : en ? "Included (terms apply)" : "Tak (wg OWU)"}</dd></div>
                {provider.name === "Allianz" ? <div><dt>{locale === "ru" ? "Поиск и спасение" : en ? "Search and rescue" : "Ratownictwo i poszukiwanie"}</dt><dd>{format(100000)}</dd></div> : <>
                  <div><dt>{locale === "ru" ? "Поиск и спасение" : en ? "Search and rescue" : "Ratownictwo i poszukiwanie"}</dt><dd>{locale === "ru" ? "В пределах лимита assistance" : en ? "Within assistance limit" : "W ramach sumy assistance"}</dd></div>
                  <div><dt>{locale === "ru" ? "Продолжение лечения в Польше" : en ? "Follow-up treatment in Poland" : "Kontynuacja leczenia w Polsce"}</dt><dd>{format(5000)}</dd></div>
                  <div><dt>{locale === "ru" ? "Защита имущества от кражи со взломом" : en ? "Home burglary cover" : "Ochrona mienia od włamania"}</dt><dd>{format(5000)}</dd></div>
                </>}
              </dl>
              <a href={provider.owu} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Условия страхования (на польском, PDF)" : en ? "Policy terms (Polish, PDF)" : "Ogólne warunki ubezpieczenia (PDF)"} · 21.05.2026 ↗</a>
            </div>
          </article>
        ))}
      </div>
      <p className={styles.note}>{locale === "ru" ? "Шкала полос одинакова (5 млн PLN); Generali Elastyczny показывает максимальную выбираемую сумму, конфигурацию покрытия для указанного взноса необходимо уточнить. Суммы ориентировочные, не являются обязательным предложением или подтверждением соблюдения требований Грузии. До покупки проверьте территорию покрытия, весь период, медицинское страхование и страхование от несчастных случаев, а также документ на английском или грузинском." : en ? "The bars use the same scale (PLN 5 million); Generali Elastyczny shows the maximum selectable limit, the coverage configuration for the supplied premium still needs confirmation. The amounts are illustrative, not a binding quote or confirmation of compliance with Georgian entry rules. Check actual territorial coverage, full dates, health and accident cover and an English or Georgian policy document before purchase." : "Paski mają wspólną skalę (5 mln zł); Generali Elastyczny pokazuje maksymalną dostępną sumę, konfiguracja ochrony dla podanej składki wymaga potwierdzenia. Dane są orientacyjne, nie stanowią wiążącej oferty ani potwierdzenia zgodności z wymogami wjazdu. Przed zakupem sprawdź terytorium ochrony (Gruzja), cały okres pobytu, ochronę zdrowotną i NNW oraz dokument po angielsku lub gruzińsku."}</p>
    </section>
  );
}
