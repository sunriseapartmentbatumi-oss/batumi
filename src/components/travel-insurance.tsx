import type { Locale } from "@/lib/i18n";
import { localizedInsuranceText } from "@/lib/insurance-copy";
import { InsuranceBanners } from "./insurance-banners";
import { InsuranceComparison } from "./insurance-comparison";

const sources = {
  law: "https://www.matsne.gov.ge/ka/document/view/6728816",
  georgia: "https://geoconsul.gov.ge/en/news/69-1",
  poland: "https://www.gov.pl/web/gruzja/wazne-informacje-dla-podrozujacych-do-gruzji2",
  polandEn: "https://www.gov.pl/web/georgia/information-for-travelers-to-georgia",
};

export function TravelInsurance({ locale }: { locale: Locale }) {
  return (
    <section className="travel-insurance wrap" id="ubezpieczenie" aria-labelledby="insurance-heading">
      <div className="travel-insurance-panel">
        <div className="travel-insurance-main">
          <div className="travel-insurance-notice">
            <span className="travel-insurance-mark" aria-hidden="true">!</span>
            <span>{localizedInsuranceText(locale, "entryRequirement")}</span>
          </div>
          <h2 id="insurance-heading">{localizedInsuranceText(locale, "insuranceTitle")}</h2>
          <p>
            {localizedInsuranceText(locale, "entryIntro")}
          </p>
          <ul className="travel-insurance-facts">
            <li><strong>30 000 GEL</strong> {localizedInsuranceText(locale, "minimumSum")}</li>
            <li>{localizedInsuranceText(locale, "fullCover")}</li>
            <li>{localizedInsuranceText(locale, "policyLanguage")}</li>
          </ul>
          <p className="travel-insurance-advice">
            {localizedInsuranceText(locale, "entryAdvice")}
          </p>
        </div>
        <div className="travel-insurance-sources">
          <h3>{localizedInsuranceText(locale, "officialInfo")}</h3>
          <ul>
            <li><a href={sources.law} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "georgianResolution")}</a></li>
            <li><a href={sources.georgia} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "georgianMinistry")}</a></li>
            <li><a href={locale !== "pl" ? sources.polandEn : sources.poland} target="_blank" rel="noopener noreferrer">{localizedInsuranceText(locale, "polishMinistry")}</a></li>
          </ul>
          <p className="travel-insurance-source-note">{localizedInsuranceText(locale, "sourceNote")}</p>
        </div>
      </div>
      <InsuranceBanners locale={locale} />
      <InsuranceComparison locale={locale} />
    </section>
  );
}
