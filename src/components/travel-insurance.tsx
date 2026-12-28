import type { Locale } from "@/lib/i18n";
import { InsuranceBanners } from "./insurance-banners";
import { InsuranceComparison } from "./insurance-comparison";

const sources = {
  law: "https://www.matsne.gov.ge/ka/document/view/6728816",
  georgia: "https://geoconsul.gov.ge/en/news/69-1",
  poland: "https://www.gov.pl/web/gruzja/wazne-informacje-dla-podrozujacych-do-gruzji2",
  polandEn: "https://www.gov.pl/web/georgia/information-for-travelers-to-georgia",
};

// Linki zakupu i grafiki zostaną dodane po dostarczeniu i weryfikacji przez właściciela.
export function TravelInsurance({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <section className="travel-insurance wrap" id="ubezpieczenie" aria-labelledby="insurance-heading">
      <div className="travel-insurance-panel">
        <div className="travel-insurance-main">
          <div className="travel-insurance-notice">
            <span className="travel-insurance-mark" aria-hidden="true">!</span>
            <span>{en ? "Mandatory entry requirement" : "Obowiązkowy warunek wjazdu"}</span>
          </div>
          <h2 id="insurance-heading">{en ? "Travel insurance for Georgia" : "Ubezpieczenie turystyczne do Gruzji"}</h2>
          <p>
            {en ? "Since 1 January 2026, tourists entering Georgia must have health and personal accident insurance. You can buy a policy from a Georgian or foreign insurer, provided it meets Georgia’s requirements." : "Od 1 stycznia 2026 r. turyści wjeżdżający do Gruzji muszą posiadać ubezpieczenie zdrowotne oraz od następstw nieszczęśliwych wypadków (NNW). Polisę można kupić u gruzińskiego lub zagranicznego ubezpieczyciela, jeśli spełnia miejscowe wymagania."}
          </p>
          <ul className="travel-insurance-facts">
            <li><strong>30 000 GEL</strong> {en ? "– minimum sum insured" : "– minimalna suma ubezpieczenia"}</li>
            <li>{en ? "Cover for the whole stay, including arrival and departure days." : "Ochrona na cały pobyt, również w dniu przyjazdu i wyjazdu."}</li>
            <li>{en ? "Policy in English or Georgian, on paper or electronically." : "Polisa po angielsku lub gruzińsku, papierowa albo elektroniczna."}</li>
          </ul>
          <p className="travel-insurance-advice">
            {en ? "Arrange cover before travelling and keep your policy ready for a possible border check. The Polish Embassy warns that lack of insurance may result in a fine." : "Zadbaj o polisę przed podróżą i miej ją przy sobie na wypadek kontroli granicznej. Ambasada RP ostrzega, że brak ubezpieczenia może skutkować karą finansową."}
          </p>
        </div>
        <div className="travel-insurance-sources">
          <h3>{en ? "Official information" : "Oficjalne informacje"}</h3>
          <ul>
            <li><a href={sources.law} target="_blank" rel="noopener noreferrer">{en ? "Government of Georgia – Resolution No. 602 (Georgian)" : "Rząd Gruzji – rozporządzenie nr 602 (po gruzińsku)"}</a></li>
            <li><a href={sources.georgia} target="_blank" rel="noopener noreferrer">{en ? "Ministry of Foreign Affairs of Georgia (English)" : "MSZ Gruzji – komunikat (po angielsku)"}</a></li>
            <li><a href={en ? sources.polandEn : sources.poland} target="_blank" rel="noopener noreferrer">{en ? "Polish Ministry of Foreign Affairs – travel notice (English)" : "Polskie MSZ – komunikat Ambasady RP"}</a></li>
          </ul>
          <p className="travel-insurance-source-note">{en ? "Summary of official requirements; exceptions are listed in the Georgian notice. Sources checked: 28 December 2026. Links open in new tabs." : "Opracowanie na podstawie oficjalnych przepisów; wyjątki od obowiązku wymieniono w komunikacie gruzińskim. Weryfikacja: 28.12.2026 r. Linki otwierają się w nowych kartach."}</p>
        </div>
      </div>
      <InsuranceBanners locale={locale} />
      <InsuranceComparison locale={locale} />
    </section>
  );
}
