import type { ContentCopy } from "./content-extra";

// Bokmål editorial draft. Do not register as an active locale until all surfaces pass review.
export const nb: ContentCopy = {
  arrival: "Innsjekking skjer normalt fra kl. {in} og utsjekking innen kl. {out}, lokal tid i Batumi. Vertskapet avtaler ankomsttid med deg ut fra reiseruten og bekrefter den hos resepsjonen.",
  hero: [
    "Sunrise Apartment Batumi er en privat leilighet i 13. etasje i La Quinta by Wyndham Batumi, i området ved New Boulevard. Her får du ca. {area} m² innvendig areal og en balkong på ca. {balcony} m² med utsikt mot Kaukasusfjellene.",
    "En stor seng, et utstyrt minikjøkken, Wi-Fi og klimaanlegg med kjøling og oppvarming gjør oppholdet komfortabelt, også over lengre tid. Vi tar imot opptil 3 voksne eller 2 voksne og 2 barn.",
    "3 voksne eller 2 voksne og 2 barn",
  ],
  space: [
    "Det innvendige arealet på ca. {area} m² suppleres av en balkong på ca. {balcony} m². Soveområdet med seng på 200 × 220 cm kan skilles fra stuen med en flyttbar skillevegg med vertikale lameller. Sovesofaen har plass til én voksen eller maksimalt to barn.",
    "Fra balkongen kan du se Kaukasusfjellene, og på klare dager også de snødekte toppene. Du har også utsikt til Batumis nyere bebyggelse; det pågår byggearbeider i området.",
    "Havet og stranden ligger ca. 200 m fra bygningen i luftlinje.",
  ],
  equipment: { items: [
    "Wi-Fi, 46-tommers smart-TV og klimaanlegg med kjøling og oppvarming.",
    "Kjøleskap, kokeplate, kjøkkenvifte, vannkoker, gryter, stekepanne, servise og bestikk.",
    "Vaskemaskin, tørkestativ, strykejern og strykebrett.",
    "Safe, regndusj og hårføner.",
    "Døgnåpen sikkerhetstjeneste ved leilighetshotellet La Quinta by Wyndham, og balkong for morgenkaffen med utsikt over fjellene og Batumi (røyking kun på balkongen).",
  ], note: "Minikjøkkenet har ikke stekeovn, mikrobølgeovn eller kaffemaskin." },
  included: [
    "Wi-Fi, strøm, vann og klimaanlegg er inkludert i prisen, også ved lengre opphold. Sengetøy, håndklær og badekåper tilbys til antallet personer i bestillingen. Klargjøring av leiligheten og rengjøring etter avreise er inkludert uten tillegg.",
    "Resepsjon og sikkerhetstjeneste er tilgjengelig hele døgnet. Du kan bruke bagasjeoppbevaringen, blant annet mens leiligheten klargjøres.",
    "Ekstra rengjøring med desinfeksjon og bytte av sengetøy, håndklær og badekåper kan bestilles og betales i resepsjonen. Resepsjonen bekrefter gjeldende pris.",
  ],
  benefits: [
    "Restauranten ligger rett ved utgangen fra bygningen. Benytt rabatten under oppholdet.",
    "Etter bekreftelse og betaling av bestillingen gir vertskapet deg kontaktopplysninger til en pålitelig sjåfør. Avtal transport eller utflukter i Georgia direkte med sjåføren.",
    "Bruk vår guide til Batumi, reisetips og vertskapets anbefalinger.",
    "Måltider, transport og utflukter er ikke inkludert i leien og betales direkte til leverandøren.",
  ],
  faq: [
    ["Hvor mange kan bo i leiligheten?", "Opptil 3 voksne eller 2 voksne og 2 barn. Leiligheten har en stor seng og en sovesofa."],
    ["Hvor langt er det til stranden?", "Havet og stranden ligger ca. 200 m unna i luftlinje. Gangavstanden kan være lengre og avvike fra dette."],
    ["Kan jeg komme om natten?", "Ja, resepsjonen er døgnåpen. Innsjekking skjer normalt fra kl. {in}, utsjekking innen kl. {out}, lokal tid. Avtal ankomsten med vertskapet og vis originalt pass for å hente adgangskortet."],
    ["Kan jeg ta med kjæledyr?", "Ja, kjæledyr opptil 10 kg er tillatt uten tillegg, i samsvar med bygningens regler."],
    ["Er det parkering?", "Parkering i området er gratis, men det kan være vanskelig å finne en ledig plass. Parkeringsplass er ikke garantert."],
    ["Er sengetøy, håndklær og rengjøring inkludert?", "Sengetøy, håndklær, badekåper, klargjøring og sluttrengjøring er inkludert. Ekstra rengjøring under oppholdet kan bestilles mot betaling i resepsjonen."],
    ["Hvordan bestiller jeg?", "Velg datoene i kalenderen eller trykk på «{ask}», og send forespørselen. Datoene holdes foreløpig av i 48 timer. Ta vare på referansenummeret for å sjekke status. Vertskapet bekrefter tilgjengelighet og vilkår; en forespørsel er ikke en bekreftet bestilling."],
    ["Hva koster oppholdet, og hvordan betaler jeg?", "{offer} Avtal pris for andre perioder, eventuelle gebyrer og betalingsmåte med vertskapet. Innsending av skjemaet medfører ingen nettbetaling."],
    ["Kan jeg arbeide hjemmefra?", "Wi-Fi er inkludert. Hvis du trenger en bestemt hastighet, en spesiell arbeidsplass eller dokumentasjon til arbeidsgiveren, kontakt vertskapet før bestilling."],
    ["Finnes det utstyr til små barn?", "Reiseseng og barnestol kan forespørres ved bestilling. Vertskapet bekrefter tilgjengelighet og eventuelle kostnader."],
  ],
  rules: {
    children: [
      "Barn, kjæledyr og husregler",
      "Be om reiseseng og barnestol ved bestilling. Vi bekrefter tilgjengelighet og eventuelle kostnader. Kjæledyr opptil 10 kg er tillatt uten tillegg i samsvar med bygningens regler.",
      "Røyking er kun tillatt på balkongen, der det finnes askebeger. Leiligheten og resten av bygningen er røykfrie; bygningen er utstyrt med røykvarslere.",
      "Parkering i området er gratis, men det kan være vanskelig å finne en ledig plass. Vi kan ikke garantere parkeringsplass.",
    ],
    arrival: [
      "Ankomst og avreise",
      "Hent adgangskortet i den døgnåpne resepsjonen når du viser originalt pass, også ved ankomst om natten. Dersom gjester skifter samme dag, kan det være nødvendig å vente til rengjøringen er ferdig. Du kan da bruke bagasjeoppbevaringen og lobbybaren.",
      "Hvis det ikke kommer nye gjester samme dag eller dagen etter, kan du avtale et annet utsjekkingstidspunkt med vertskapet. Lever adgangskortet tilbake i resepsjonen.",
    ],
  },
  directions: [
    ["Reise via Kutaisi",
      "Sammenlign flyreiser til Kutaisi når du planlegger turen. Vertskapet bruker blant annet eSky; sammenlign også sluttprisen hos flyselskapet, inkludert bagasje og billettvilkår.",
      "Etter bekreftelse og betaling av bestillingen får du direkte kontaktopplysninger til en pålitelig sjåfør. Avtal henting på forhånd med flynummer og ankomsttid. Sjåføren følger med på forsinkelser, henter deg også om natten og kjører deg til resepsjonen. Turen tar ca. 2 timer, avhengig av forholdene.",
      "Veiledende pris med forbehold om bekreftelse: 150 GEL for én tur med opptil 4 passasjerer. Sjekk pris og tilgjengelighet. Sjåføren snakker georgisk, russisk og engelsk; en oversettelsesapp kan hjelpe med andre språk.",
    ],
    ["Via Istanbul til Batumi",
      "Et annet alternativ er å fly til Batumi med mellomlanding i Istanbul.",
      "Planlegg et lengre opphold eller en ekstra natt for å oppleve det gamle Konstantinopel på reisen til Georgia. En tur langs Bosporos, historiske moskeer, fargerike basarer og tyrkisk mat er en flott start på ferien. Sett av nok tid til sightseeing, transport og flyplassformaliteter.",
      "Vertskapet anbefaler Bolt for transport med bagasje fra flyplassen i Batumi til bygningen. Du kan sjekke prisen før du bestiller.",
    ],
  ],
  area: [
    "Opplev Batumi fra New Boulevard, like ved Sunrise Apartment. Spaser langs Svartehavet, ta en kaffe eller prøv georgiske smaker på restaurantene i området.",
    "Hvis du foretrekker å lage mat selv, finner du dagligvarebutikker, blant annet SPAR, og frukt- og grønnsaksutsalg i nærheten. Lag mat på minikjøkkenet, også georgisk khinkali. Ifølge vertskapet finnes det dessuten pizzeria, sushi, vinbar, butikk med hygiene- og husholdningsartikler og ulike servicebutikker i området.",
  ],
  guide: {
    intro: "Fra den historiske gamlebyen og båtturer på Svartehavet til de grønne åsene i Adsjaria – velg hva du vil oppleve under oppholdet.",
    items: [
      ["Gamlebyen i Batumi", "Begynn på Europaplassen med statuen av Medea og det gylne skinn, se det astronomiske uret og besøk Piazza. Utforsk kafeer, restauranter og sjarmerende gater mellom historiske fasader, før du avslutter turen langs Svartehavet.", "KI-illustrasjon av Europaplassen, Medea-monumentet og historisk arkitektur", "Opplev gamlebyen"],
      ["Marina og båtturer", "Opplev Batumi fra en annen vinkel, ute på sjøen. Yachtklubben ligger nær Alfabettårnet og skulpturen Ali og Nino. En tur i solnedgangen kan være en fin avslutning på dagen. Avtal rute, pris og tilgjengelighet med arrangøren; avgangene avhenger av været.", "KI-illustrasjon av en yacht på Svartehavet utenfor Batumi", "Informasjon om båtturer"],
      ["Delfinarium", "Hvis du liker delfinoppvisninger, kan du besøke delfinariet i Rustaveli-avenyen 51. Et forslag til en familieutflukt. Sjekk tidspunkt og billettpriser før besøket; arrangøren anbefaler forhåndskjøp.", "KI-illustrasjon av delfiner som hopper over et basseng", "Åpningstider og billetter"],
      ["Hopa-basaren", "Opplev stemningen på et lokalt marked og se etter suvenirer. Her finner du blant annet klær, sko, tekstiler og husholdningsartikler. Vertskapet anbefaler magneter og små gaver. Sammenlign flere boder; markedet ligger i Batumi, ikke i den tyrkiske byen Hopa.", "KI-illustrasjon av fargerike boder med klær, tekstiler og suvenirer", "Informasjon om basaren"],
      ["Botanisk hage", "Opplev Batumis grønne side ved den vakre Grønne Kapp (Mtsvane Kontskhi). Subtropisk vegetasjon, svingete stier og utsikt over Svartehavet innbyr til en rolig spasertur. Sett av noen timer og sjekk gjeldende åpningstider og billetter.", "KI-illustrasjon av stier i den botaniske hagen med utsikt over Svartehavet", "Informasjon om hagen"],
      ["Utflukter med sjåfør", "Ta en tur utenfor byen og opplev fjellene i Adsjaria. Et forslag til rute er Makhuntseti-fossen og den nærliggende steinbroen til dronning Tamar. Spør vertskapet om det er mulig å ordne en utflukt med en pålitelig sjåfør. Avtal rute, varighet, pris og tilgjengelighet før avreise.", "KI-illustrasjon av en fjellvei i Adsjaria og reisende på utflukt", "Opplev Makhuntseti"],
    ],
    more: "Kontroller gjeldende åpningstider, priser og vilkår hos arrangørene før du drar.",
  },
  tour: "En virtuell omvisning i leiligheten er under utarbeidelse og blir tilgjengelig her.",
};
