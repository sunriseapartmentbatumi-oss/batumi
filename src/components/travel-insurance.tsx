import type { Locale } from "@/lib/i18n";
import { InsuranceBanners } from "./insurance-banners";
import { InsuranceComparison } from "./insurance-comparison";

const sources = {
  law: "https://www.matsne.gov.ge/ka/document/view/6728816",
  georgia: "https://geoconsul.gov.ge/en/news/69-1",
  poland: "https://www.gov.pl/web/gruzja/wazne-informacje-dla-podrozujacych-do-gruzji2",
  polandEn: "https://www.gov.pl/web/georgia/information-for-travelers-to-georgia",
};

export function TravelInsurance({ locale }: { locale: Locale }) {
  const en = (locale !== "pl" && locale !== "ru");
  return (
    <section className="travel-insurance wrap" id="ubezpieczenie" aria-labelledby="insurance-heading">
      <div className="travel-insurance-panel">
        <div className="travel-insurance-main">
          <div className="travel-insurance-notice">
            <span className="travel-insurance-mark" aria-hidden="true">!</span>
            <span>{locale === "ru" ? "Обязательное условие въезда" : en ? "Mandatory entry requirement" : "Obowiązkowy warunek wjazdu"}</span>
          </div>
          <h2 id="insurance-heading">{locale === "ru" ? "Туристическое страхование для Грузии" : en ? "Travel insurance for Georgia" : "Ubezpieczenie turystyczne do Gruzji"}</h2>
          <p>
            {locale === "ru" ? "С 1 января 2026 года туристы, въезжающие в Грузию, должны иметь медицинскую страховку и страхование от несчастных случаев. Полис можно купить у грузинского или иностранного страховщика, если он соответствует местным требованиям." : en ? "Since 1 January 2026, tourists entering Georgia must have health and personal accident insurance. You can buy a policy from a Georgian or foreign insurer, provided it meets Georgia’s requirements." : "Od 1 stycznia 2026 r. turyści wjeżdżający do Gruzji muszą posiadać ubezpieczenie zdrowotne oraz od następstw nieszczęśliwych wypadków (NNW). Polisę można kupić u gruzińskiego lub zagranicznego ubezpieczyciela, jeśli spełnia miejscowe wymagania."}
          </p>
          <ul className="travel-insurance-facts">
            <li><strong>30 000 GEL</strong> {locale === "ru" ? "— минимальная страховая сумма" : en ? "– minimum sum insured" : "– minimalna suma ubezpieczenia"}</li>
            <li>{locale === "ru" ? "Покрытие на весь срок пребывания, включая дни въезда и выезда." : en ? "Cover for the whole stay, including arrival and departure days." : "Ochrona na cały pobyt, również w dniu przyjazdu i wyjazdu."}</li>
            <li>{locale === "ru" ? "Полис на английском или грузинском языке, в бумажном или электронном виде." : en ? "Policy in English or Georgian, on paper or electronically." : "Polisa po angielsku lub gruzińsku, papierowa albo elektroniczna."}</li>
          </ul>
          <p className="travel-insurance-advice">
            {locale === "ru" ? "Оформите полис до поездки и держите его при себе на случай пограничного контроля. Посольство Польши предупреждает, что отсутствие страховки может повлечь штраф." : en ? "Arrange cover before travelling and keep your policy ready for a possible border check. The Polish Embassy warns that lack of insurance may result in a fine." : "Zadbaj o polisę przed podróżą i miej ją przy sobie na wypadek kontroli granicznej. Ambasada RP ostrzega, że brak ubezpieczenia może skutkować karą finansową."}
          </p>
        </div>
        <div className="travel-insurance-sources">
          <h3>{locale === "ru" ? "Официальная информация" : en ? "Official information" : "Oficjalne informacje"}</h3>
          <ul>
            <li><a href={sources.law} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "Правительство Грузии — постановление № 602 (на грузинском)" : en ? "Government of Georgia – Resolution No. 602 (Georgian)" : "Rząd Gruzji – rozporządzenie nr 602 (po gruzińsku)"}</a></li>
            <li><a href={sources.georgia} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "МИД Грузии (на английском)" : en ? "Ministry of Foreign Affairs of Georgia (English)" : "MSZ Gruzji – komunikat (po angielsku)"}</a></li>
            <li><a href={locale !== "pl" ? sources.polandEn : sources.poland} target="_blank" rel="noopener noreferrer">{locale === "ru" ? "МИД Польши — информация для путешественников (на английском)" : en ? "Polish Ministry of Foreign Affairs – travel notice (English)" : "Polskie MSZ – komunikat Ambasady RP"}</a></li>
          </ul>
          <p className="travel-insurance-source-note">{locale === "ru" ? "Краткое изложение официальных требований; исключения указаны в грузинском уведомлении. Источники проверены 28.12.2026. Ссылки открываются в новых вкладках." : en ? "Summary of official requirements; exceptions are listed in the Georgian notice. Sources checked: 28 December 2026. Links open in new tabs." : "Opracowanie na podstawie oficjalnych przepisów; wyjątki od obowiązku wymieniono w komunikacie gruzińskim. Weryfikacja: 28.12.2026 r. Linki otwierają się w nowych kartach."}</p>
        </div>
      </div>
      <InsuranceBanners locale={locale} />
      <InsuranceComparison locale={locale} />
    </section>
  );
}
