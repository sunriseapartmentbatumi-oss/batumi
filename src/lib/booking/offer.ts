import type { Locale as PublicLocale } from "@/lib/languages";
import { specialOffer } from "@/lib/site";
import { isIsoDate, nightsBetween } from "./availability";

/** Cena wyłącznie za noclegi w ramach D132, nie cena dla dowolnych dat ani płatność online. */
export function specialOfferQuote(checkIn: string, checkOut: string) {
  if (!isIsoDate(checkIn) || !isIsoDate(checkOut) || checkIn < specialOffer.from || checkOut > specialOffer.checkOutBy) return null;
  const nights = nightsBetween(checkIn, checkOut);
  if (nights < specialOffer.minimumNights) return null;
  return { nights, nightlyUsd: specialOffer.nightlyUsd, totalUsd: nights * specialOffer.nightlyUsd };
}

export function stayPriceText(checkIn: string, checkOut: string, locale: PublicLocale): string {
  const quote = specialOfferQuote(checkIn, checkOut);
  if (!quote) return locale === "ru" ? "Цена на эти даты: согласуйте с хозяином." : locale !== "pl" ? "Price for these dates: confirm with the host." : "Cena dla tego terminu: do uzgodnienia z gospodarzem.";
  const { nights, nightlyUsd, totalUsd } = quote;
  if (locale === "ru") return `Аренда всего апартамента: ${totalUsd} USD (${nights} × ${nightlyUsd} USD за ночь).`;
  return locale !== "pl"
    ? `Apartment rental: ${totalUsd} USD (${nights} nights × ${nightlyUsd} USD).`
    : `Wynajem całego apartamentu: ${totalUsd} USD (${nights} × ${nightlyUsd} USD za dobę).`;
}
