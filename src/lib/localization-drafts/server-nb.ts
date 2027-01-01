import type { newLocaleBookingMessages } from "../booking/server-messages-fr-ja-zh";

export const nbServer = {
  "Nie udało się zapisać rezerwacji. Spróbuj ponownie później.": "Bestillingen kunne ikke lagres. Prøv igjen senere.",
  "Nie można teraz sprawdzić dostępności. Spróbuj ponownie później lub skontaktuj się z nami.": "Tilgjengeligheten kan ikke kontrolleres nå. Prøv igjen senere eller kontakt oss.",
  "Zbyt wiele prób. Spróbuj ponownie za kilka minut.": "For mange forsøk. Prøv igjen om noen minutter.",
  "Popraw zaznaczone pola formularza.": "Rett opp de markerte feltene i skjemaet.",
  "Rezerwacje są chwilowo niedostępne (brak konfiguracji). Skontaktuj się z nami bezpośrednio.": "Bestillinger er midlertidig utilgjengelige (manglende konfigurasjon). Kontakt oss direkte.",
  "Rezerwacje są chwilowo niedostępne (błąd konfiguracji). Skontaktuj się z nami bezpośrednio.": "Bestillinger er midlertidig utilgjengelige (konfigurasjonsfeil). Kontakt oss direkte.",
  "Wybrany termin jest już zajęty.": "De valgte datoene er ikke lenger tilgjengelige.",
  "Termin jest krótszy niż minimalny pobyt.": "Oppholdet er kortere enn minimumskravet.",
  "Termin jest poza sezonem rezerwacji.": "De valgte datoene er utenfor bestillingssesongen.",
  "Podaj datę": "Oppgi en dato",
  "Apartament: 3 dorosłych albo 2 dorosłych z 2 dzieci": "Leiligheten: 3 voksne eller 2 voksne og 2 barn",
  "Min. 1 osoba dorosła": "Minst én voksen",
  "Podaj imię": "Oppgi fornavn",
  "Podaj nazwisko": "Oppgi etternavn",
  "Niepoprawny e-mail": "Ugyldig e-postadresse",
  "Podaj telefon": "Oppgi telefonnummer",
  "Wymagana zgoda": "Samtykke er påkrevd",
  "Data w przeszłości": "Datoen er passert",
  "Wyjazd musi być po przyjeździe": "Avreisedatoen må være etter ankomstdatoen",
  "Nie znaleziono rezerwacji dla podanego numeru i adresu e-mail.": "Ingen bestilling funnet for denne referansen og e-postadressen.",
  "Sprawdzanie statusu jest chwilowo niedostępne.": "Statuskontroll er midlertidig utilgjengelig.",
  "Nie udało się sprawdzić statusu. Spróbuj ponownie później.": "Status kunne ikke kontrolleres. Prøv igjen senere.",
  "Niepoprawna liczba gości": "Ugyldig antall gjester",
  "Wartość jest za długa": "Verdien er for lang",
  "Wartość jest niepoprawna": "Ugyldig verdi"
} satisfies Record<keyof typeof newLocaleBookingMessages.fr, string>;
