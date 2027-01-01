import type { Locale as PublicLocale } from "@/lib/languages";
import { localized } from "@/lib/visual-translations";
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
  if (!quote) return localized([
    "Cena dla tego terminu: do uzgodnienia z gospodarzem.","Price for these dates: confirm with the host.","Цена на эти даты: согласуйте с хозяином.","Ціна на ці дати: узгодьте з господарем.","ამ თარიღების ფასი მასპინძელთან შეათანხმეთ.","Precio para estas fechas: consulta con el anfitrión.","Bu tarihler için fiyatı ev sahibiyle görüşün.","سعر هذه التواريخ: تأكد من المضيف.","מחיר לתאריכים אלה: יש לתאם עם המארח.","Preis für diese Termine: mit dem Gastgeber abklären.", "Prix pour ces dates : à convenir avec l’hôte.", "この日程の料金はホストにご確認ください。", "这些日期的房价：请向房东确认。", "Pris for disse datoene: avtal med vertskapet."],locale);
  const { nights, nightlyUsd, totalUsd } = quote;
  return localized([
    "Wynajem całego apartamentu: {total} USD ({n} × {rate} USD za dobę).",
    "Apartment rental: {total} USD ({n} nights × {rate} USD).",
    "Аренда всего апартамента: {total} USD ({n} × {rate} USD за ночь).",
    "Оренда всіх апартаментів: {total} USD ({n} × {rate} USD за ніч).",
    "მთლიანი აპარტამენტის ქირა: {total} USD ({n} × {rate} USD ღამეში).",
    "Alquiler del apartamento completo: {total} USD ({n} noches × {rate} USD).",
    "Dairenin tamamının kirası: {total} USD ({n} gece × {rate} USD).",
    "استئجار الشقة كاملة: {total} USD ({n} ليلة × {rate} USD لليلة الواحدة).",
    "השכרת כל הדירה: {total} USD ({n} לילות × {rate} USD ללילה).",
    "Miete für das gesamte Apartment: {total} USD ({n} Nächte × {rate} USD).", "Location de l’appartement : {total} USD ({n} nuits × {rate} USD).", "アパートメントの宿泊料金：{total} USD（{n}泊 × {rate} USD）。", "整套公寓租金：{total} USD（{n}晚 × {rate} USD）。", "Leie av leiligheten: {total} USD ({n} netter × {rate} USD)."], locale).replace("{total}",String(totalUsd)).replace("{n}",String(nights)).replace("{rate}",String(nightlyUsd));
}
