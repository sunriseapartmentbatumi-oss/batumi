import { extraText, type ExtraText } from "@/lib/extra-translations";
import Link from "next/link";
import { specialOffer, specialOfferDeadline } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export function SpecialOffer({ locale }: { locale: Locale }) {
  const en = (locale !== "pl" && locale !== "ru");
  const x = (k: ExtraText, v: string) => extraText(locale,k,v);
  return (
    <aside className="special-offer" aria-label={x("special",locale === "ru" ? "Специальное предложение" : en ? "Special offer" : "Oferta specjalna")}>
      <div className="wrap special-offer-inner">
        <div className="special-offer-intro">
          <span className="special-offer-kicker">{x("special",locale === "ru" ? "Специальное предложение" : en ? "Special offer" : "Oferta specjalna")}</span>
          <strong>{x("whole",locale === "ru" ? "Весь апартамент только для вас" : en ? "The whole apartment, just for you" : "Cały apartament tylko dla Ciebie")}</strong>
        </div>
        <div className="special-offer-rate">
          <strong>{specialOffer.nightlyUsd} <span>USD</span></strong>
          <span>{x("perNight",locale === "ru" ? "за ночь · весь апартамент" : en ? "per night · entire apartment" : "za dobę · cały apartament")}</span>
        </div>
        <div className="special-offer-conditions">
          <strong>{x("until",locale === "ru" ? "До" : en ? "Until" : "Do")} {specialOfferDeadline(locale)}</strong>
          <span>{x("min",locale === "ru" ? `Выезд до этой даты · минимум ${specialOffer.minimumNights} ночи` : en ? `Checkout by this date · minimum ${specialOffer.minimumNights} nights` : `Wyjazd do tej daty · min. ${specialOffer.minimumNights} noclegi`)}</span>
        </div>
        <Link className="special-offer-cta" href="#kalendarz">{x("ask",locale === "ru" ? "Проверить даты" : en ? "Check dates" : "Sprawdź termin")} <span aria-hidden="true">→</span></Link>
      </div>
    </aside>
  );
}
