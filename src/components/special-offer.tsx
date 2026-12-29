import Link from "next/link";
import { specialOffer, specialOfferDeadline } from "@/lib/site";
import type { Locale } from "@/lib/i18n";

export function SpecialOffer({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <aside className="special-offer" aria-label={en ? "Special offer" : "Oferta specjalna"}>
      <div className="wrap special-offer-inner">
        <div className="special-offer-intro">
          <span className="special-offer-kicker">{en ? "Special offer" : "Oferta specjalna"}</span>
          <strong>{en ? "The whole apartment, just for you" : "Cały apartament tylko dla Ciebie"}</strong>
        </div>
        <div className="special-offer-rate">
          <strong>{specialOffer.nightlyUsd} <span>USD</span></strong>
          <span>{en ? "per night · entire apartment" : "za dobę · cały apartament"}</span>
        </div>
        <div className="special-offer-conditions">
          <strong>{en ? "Until" : "Do"} {specialOfferDeadline(locale)}</strong>
          <span>{en ? `Checkout by this date · minimum ${specialOffer.minimumNights} nights` : `Wyjazd do tej daty · min. ${specialOffer.minimumNights} noclegi`}</span>
        </div>
        <Link className="special-offer-cta" href="#kalendarz">{en ? "Check dates" : "Sprawdź termin"} <span aria-hidden="true">→</span></Link>
      </div>
    </aside>
  );
}
