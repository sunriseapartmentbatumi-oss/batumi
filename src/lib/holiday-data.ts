import type { Locale } from "./languages";
import { localized } from "./visual-translations";
import { translatedHolidayName } from "./holiday-l10n";

export const holidayCountries = ["PL","GE","GB","RU","UA","ES","TR","IL","SA","AE","DE","FR","JP","CN","NO"] as const;
export type HolidayCountry = typeof holidayCountries[number];
export type Holiday = {country:HolidayCountry|"GE-admin";pl:string;en:string;ru:string;native?:string;kind?:"regional"|"observed"|"half-day"|"indicative"|"observance"};
export const holidaySources: Record<HolidayCountry,string> = {
 PL:"https://isap.sejm.gov.pl/isap.nsf/download.xsp/WDU20250000296/O/D20250296.pdf",
 GE:"https://matsne.gov.ge/en/document/view/1155567",
 GB:"https://www.gov.uk/bank-holidays",
 RU:"https://www.cbr.ru/other/holidays/",
 UA:"https://zakon.rada.gov.ua/laws/show/322-08#Text",
 ES:"https://www.boe.es/eli/es/res/2026/10/08/(1)",
 TR:"https://istanbulftreah.saglik.gov.tr/TR-1652483/2027-saglik-takvimi.html",
 IL:"https://www.gov.il/BlobFolder/policy/calendar_2027/he/calendar_2027.pdf",
 SA:"https://www.hrsd.gov.sa/sites/default/files/2025-12/awareness-guide-on-the-rights-and-duties-of-employers-and-workers.pdf",
 AE:"https://u.ae/information-and-services/public-holidays-and-religious-affairs/public-holidays",
 DE:"https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/target/feiertagskalender-2027-749314",
 FR:"https://www.service-public.gouv.fr/particuliers/actualites/A19019",
 JP:"https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html",
 CN:"https://www.forestry.gov.cn/lyj/1/szxx/20261105/695102.html",
 NO:"https://www.regjeringen.no/no/dokumenter/helligdagsfredloven/id439280/"
};
export function holidayCountryNote(locale:Locale) {
 return localized(["Francja: uwzględniono także wskazane święta regionalne i zamorskie. Chiny kontynentalne: zaznaczono pełne oficjalne okresy wolne; 31.01, 14.02, 08.05, 26.09 i 09.10 są dniami odpracowania, nie świętami.", "France: selected regional and overseas holidays are included. Mainland China: full official holiday periods are marked; 31 Jan, 14 Feb, 8 May, 26 Sep and 9 Oct are make-up working days, not holidays.", "Франция: включены также отдельные региональные и заморские праздники. Материковый Китай: отмечены официальные периоды отдыха; 31 января, 14 февраля, 8 мая, 26 сентября и 9 октября — рабочие дни взамен выходных, не праздники.", "Франція: включено також окремі регіональні та заморські свята. Материковий Китай: позначено повні офіційні періоди відпочинку; 31 січня, 14 лютого, 8 травня, 26 вересня та 9 жовтня — відпрацювання, не свята.", "საფრანგეთი: შეტანილია შერჩეული რეგიონული და ზღვისიქითა ტერიტორიების დღესასწაულებიც. კონტინენტური ჩინეთი: მონიშნულია ოფიციალური დასვენების სრული პერიოდები; 31 იანვარი, 14 თებერვალი, 8 მაისი, 26 სექტემბერი და 9 ოქტომბერი სამუშაო დღეებია და არა დღესასწაულები.", "Francia: se incluyen determinados festivos regionales y de ultramar. China continental: se marcan los periodos festivos oficiales completos; el 31 de enero, 14 de febrero, 8 de mayo, 26 de septiembre y 9 de octubre son días laborables compensatorios, no festivos.", "Fransa: belirli bölgesel ve denizaşırı tatiller de dahildir. Çin ana karası: resmî tatil dönemlerinin tamamı işaretlenmiştir; 31 Ocak, 14 Şubat, 8 Mayıs, 26 Eylül ve 9 Ekim telafi çalışma günleridir, tatil değildir.", "فرنسا: تشمل القائمة أيضاً بعض العطلات الإقليمية وفي أقاليم ما وراء البحار. الصين القارية: تم تمييز فترات العطلات الرسمية كاملة؛ 31 يناير و14 فبراير و8 مايو و26 سبتمبر و9 أكتوبر أيام عمل تعويضية وليست عطلات.", "צרפת: נכללים גם חגים אזוריים ומעבר לים שנבחרו. סין היבשתית: מסומנות תקופות החופשה הרשמיות במלואן; 31 בינואר, 14 בפברואר, 8 במאי, 26 בספטמבר ו־9 באוקטובר הם ימי עבודה חלופיים, לא חגים.", "Frankreich: ausgewählte regionale und überseeische Feiertage sind enthalten. Festlandchina: die vollständigen amtlichen Ferienzeiträume sind markiert; 31. Januar, 14. Februar, 8. Mai, 26. September und 9. Oktober sind Nachholarbeitstage, keine Feiertage.", "France : certains jours fériés régionaux et ultramarins sont inclus. Chine continentale : les périodes officielles de congés sont indiquées en totalité ; les 31 janvier, 14 février, 8 mai, 26 septembre et 9 octobre sont des jours travaillés de compensation, non fériés.", "フランス：一部の地域・海外領土の祝日も掲載しています。中国本土：公式の連休期間全体を表示しています。1月31日、2月14日、5月8日、9月26日、10月9日は振替出勤日で、休日ではありません。", "法国：包含部分地区及海外领地的节假日。中国大陆：标出完整的官方放假安排；1月31日、2月14日、5月8日、9月26日和10月9日为调休上班日，不是节假日。", "Frankrike: utvalgte regionale og oversjøiske helligdager er også inkludert. Fastlands-Kina: de fullstendige offisielle ferieperiodene er markert; 31.01, 14.02, 08.05, 26.09 og 09.10 er erstatningsarbeidsdager og markeres ikke som helligdager."],locale);
}
export function countryForHoliday(h:Holiday):HolidayCountry {return h.country==="GE-admin"?"GE":h.country;}
const kinds = {
 regional:["regionalne","regional","региональный","регіональний","რეგიონული","regional","bölgesel","إقليمي","אזורי","regional", "régional", "地域限定", "地区性", "regional"],
 observed:["dzień zastępczy","substitute day","перенос","перенесений вихідний","სანაცვლო დასვენების დღე","festivo sustitutorio","telafi tatili","يوم بديل","יום חלופי","Ersatzfeiertag", "jour de remplacement", "振替休日", "补假", "erstatningsfridag"],
 "half-day":["pół dnia","half day","полдня","пів дня","ნახევარი დღე","medio día","yarım gün","نصف يوم","חצי יום","halber Tag", "demi-journée", "半日", "半天", "halv dag"],
 indicative:["orientacyjnie","estimated","ориентировочно","орієнтовно","საორიენტაციო","estimado","tahmini","تقديري","משוער","voraussichtlich", "estimé", "推定", "预估", "veiledende"],
 observance:["obchody","observance","памятная дата","пам'ятна дата","აღნიშვნა","conmemoración","anma","إحياء ذكرى","ציון מועד","Gedenktag", "commémoration", "記念日", "纪念日", "merkedag"],
} as const;
export function holidayName(h:Holiday,locale:Locale) {
 const name=locale==="pl"?h.pl:locale==="en"?h.en:translatedHolidayName(h.en,locale);
 const suffix=h.kind?localized(kinds[h.kind],locale):"";
 return name+(suffix?" ("+suffix+")":"");
}
export function holidaysForFilter(holidays: readonly Holiday[],filter:HolidayCountry|"all"|"none") {return holidays.filter(h=>filter==="all"||countryForHoliday(h)===filter);}
type Row = readonly [string,string,string,string?,Holiday["kind"]?];
/** Zweryfikowane wykazy 2027: krajowe + regionalne UK i wybrane narodowe z prawem
 * zastąpienia ES. Daty islamskie SA/AE to prognoza kalendarza umm al-qura, nie decyzje władz.
 * Nie powielamy wpisów na kolejne lata. */
export function additionalHolidays2027():Record<string,Holiday[]> {
 const result:Record<string,Holiday[]>={};
 function rows(country:HolidayCountry, entries:readonly Row[]) {
  for(const [md,pl,en,native,kind] of entries) {
   for(const date of md.split(" ")) (result["2027-"+date]??=[]).push({country,pl,en,ru:country==="RU"?(native??en):en,native,kind});
  }
 }
 // Bundesbank: Feiertagskalender 2027; Feiertagsgesetz Brandenburg (§2)
 // ergänzt Ostersonntag/Pfingstsonntag, Stadt Augsburg: Hohes Friedensfest.
 rows("DE",[
 ["01-01","Nowy Rok","New Year's Day","Neujahr"],
 ["03-26","Wielki Piątek","Good Friday","Karfreitag"],
 ["03-29","Poniedziałek Wielkanocny","Easter Monday","Ostermontag"],
 ["05-01","Święto Pracy","Labour Day","Tag der Arbeit"],
 ["05-06","Wniebowstąpienie Pańskie","Ascension Day","Christi Himmelfahrt"],
 ["05-17","Poniedziałek Zielonoświątkowy","Whit Monday","Pfingstmontag"],
 ["10-03","Dzień Jedności Niemiec","German Unity Day","Tag der Deutschen Einheit"],
 ["12-25","Boże Narodzenie","Christmas Day","1. Weihnachtsfeiertag"],
 ["12-26","Drugi dzień Bożego Narodzenia","Boxing Day","2. Weihnachtsfeiertag"],
 ["01-06","Trzech Króli (Badenia-Wirtembergia, Bawaria, Saksonia-Anhalt)","Epiphany (Baden-Württemberg, Bavaria, Saxony-Anhalt)","Heilige Drei Könige (Baden-Württemberg, Bayern, Sachsen-Anhalt)","regional"],
 ["03-08","Dzień Kobiet (Berlin, Meklemburgia-Pomorze Przednie)","International Women's Day (Berlin, Mecklenburg-Western Pomerania)","Internationaler Frauentag (Berlin, Mecklenburg-Vorpommern)","regional"],
 ["03-28","Wielkanoc (Brandenburgia)","Easter Sunday (Brandenburg)","Ostersonntag (Brandenburg)","regional"],
 ["05-16","Zielone Świątki (Brandenburgia)","Whit Sunday (Brandenburg)","Pfingstsonntag (Brandenburg)","regional"],
 ["05-27","Boże Ciało (wybrane landy i gminy)","Corpus Christi (selected states and municipalities)","Fronleichnam (ausgewählte Länder und Gemeinden)","regional"],
 ["08-08","Święto Pokoju (Augsburg)","Peace Festival (Augsburg)","Hohes Friedensfest (Augsburg)","regional"],
 ["08-15","Wniebowzięcie NMP (Saara i wybrane gminy Bawarii)","Assumption (Saarland and some Bavarian municipalities)","Mariä Himmelfahrt (Saarland und einige Gemeinden in Bayern)","regional"],
 ["09-20","Światowy Dzień Dziecka (Turyngia)","World Children's Day (Thuringia)","Weltkindertag (Thüringen)","regional"],
 ["10-31","Święto Reformacji (wybrane landy)","Reformation Day (selected states)","Reformationstag (ausgewählte Bundesländer)","regional"],
 ["11-01","Wszystkich Świętych (wybrane landy)","All Saints' Day (selected states)","Allerheiligen (ausgewählte Bundesländer)","regional"],
 ["11-17","Dzień Pokuty i Modlitwy (Saksonia)","Day of Repentance and Prayer (Saxony)","Buß- und Bettag (Sachsen)","regional"],
 ]);
 rows("GB",[
 ["01-01","Nowy Rok","New Year's Day"],
 ["01-04","Wolne za 2 stycznia (Szkocja)","2 January substitute (Scotland)",undefined,"regional"],
 ["03-17","Św. Patryka (Irlandia Płn.)","St Patrick's Day (Northern Ireland)",undefined,"regional"],
 ["03-26","Wielki Piątek","Good Friday"],["03-29","Poniedziałek Wielkanocny (Anglia, Walia, Irlandia Płn.)","Easter Monday (England, Wales, Northern Ireland)",undefined,"regional"],
 ["05-03","Majowe święto bankowe","Early May bank holiday"],["05-31","Wiosenne święto bankowe","Spring bank holiday"],
 ["07-12","Bitwa nad Boyne (Irlandia Płn.)","Battle of the Boyne (Northern Ireland)",undefined,"regional"],
 ["08-02","Letnie święto bankowe (Szkocja)","Summer bank holiday (Scotland)",undefined,"regional"],
 ["08-30","Letnie święto bankowe (Anglia, Walia, Irlandia Płn.)","Summer bank holiday (England, Wales, Northern Ireland)",undefined,"regional"],
 ["11-30","Św. Andrzeja (Szkocja)","St Andrew's Day (Scotland)",undefined,"regional"],
 ["12-27","Wolne za Boże Narodzenie","Christmas Day",undefined,"observed"],["12-28","Wolne za Boxing Day","Boxing Day",undefined,"observed"]
 ]);
 rows("RU",[
 ["01-01 01-02 01-03 01-04 01-05 01-06 01-08","Święta noworoczne","New Year holidays","Новогодние каникулы"],
 ["01-07","Prawosławne Boże Narodzenie","Orthodox Christmas","Рождество Христово"],
 ["02-23","Dzień Obrońcy Ojczyzny","Defender of the Fatherland Day","День защитника Отечества"],
 ["03-08","Dzień Kobiet","International Women's Day","Международный женский день"],
 ["05-01","Święto Wiosny i Pracy","Spring and Labour Day","Праздник Весны и Труда"],
 ["05-09","Dzień Zwycięstwa","Victory Day","День Победы"],["06-12","Dzień Rosji","Russia Day","День России"],
 ["11-04","Dzień Jedności Narodowej","National Unity Day","День народного единства"],
 ["02-22 05-03 05-10 06-14 11-05 12-31","Dodatkowy dzień wolny","Additional day off","Перенесённый выходной","observed"]
 ]);
 rows("UA",[
 ["01-01","Nowy Rok","New Year's Day","Новий рік","observance"],
 ["03-08","Dzień Kobiet","International Women's Day","Міжнародний жіночий день","observance"],
 ["05-01","Święto Pracy","Labour Day","День праці","observance"],["05-02","Wielkanoc","Orthodox Easter","Великдень","observance"],
 ["05-08","Dzień Pamięci i Zwycięstwa nad nazizmem","Day of Remembrance and Victory over Nazism","День пам’яті та перемоги над нацизмом","observance"],
 ["06-20","Trójca Święta","Pentecost","Трійця","observance"],["06-28","Dzień Konstytucji Ukrainy","Constitution Day","День Конституції України","observance"],
 ["07-15","Dzień Państwowości Ukraińskiej","Ukrainian Statehood Day","День Української Державності","observance"],
 ["08-24","Dzień Niepodległości Ukrainy","Independence Day","День незалежності України","observance"],
 ["10-01","Dzień Obrońców Ukrainy","Defenders of Ukraine Day","День захисників і захисниць України","observance"],
 ["12-25","Boże Narodzenie","Christmas Day","Різдво Христове","observance"]
 ]);
 rows("ES",[
 ["01-01","Nowy Rok","New Year's Day","Año Nuevo"],["01-06","Trzech Króli","Epiphany","Epifanía del Señor"],
 ["03-19","Św. Józefa (wybrane regiony)","St Joseph's Day (selected regions)","San José","regional"],
 ["03-25","Wielki Czwartek (wybrane regiony)","Maundy Thursday (selected regions)","Jueves Santo","regional"],
 ["03-26","Wielki Piątek","Good Friday","Viernes Santo"],["05-01","Święto Pracy","Labour Day","Fiesta del Trabajo"],
 ["08-15","Wniebowzięcie NMP","Assumption Day","Asunción de la Virgen","observance"],
 ["08-16","Wolne za Wniebowzięcie (wybrane regiony)","Assumption substitute (selected regions)","Lunes siguiente a la Asunción","regional"],
 ["10-12","Święto Narodowe Hiszpanii","National Day of Spain","Fiesta Nacional de España"],
 ["11-01","Wszystkich Świętych","All Saints' Day","Todos los Santos"],
 ["12-06","Dzień Konstytucji","Constitution Day","Día de la Constitución"],
 ["12-08","Niepokalane Poczęcie","Immaculate Conception","Inmaculada Concepción"],
 ["12-25","Boże Narodzenie","Christmas Day","Natividad del Señor"]
 ]);
 rows("TR",[
 ["01-01","Nowy Rok","New Year's Day","Yılbaşı"],["03-08","Wigilia Ramadan Bayramı","Eid al-Fitr eve","Ramazan Bayramı Arifesi","half-day"],
 ["03-09 03-10 03-11","Święto zakończenia Ramadanu","Eid al-Fitr","Ramazan Bayramı"],
 ["04-23","Dzień Suwerenności Narodowej i Dziecka","National Sovereignty and Children's Day","Ulusal Egemenlik ve Çocuk Bayramı"],
 ["05-01","Dzień Pracy i Solidarności","Labour and Solidarity Day","Emek ve Dayanışma Günü"],
 ["05-15","Wigilia Święta Ofiarowania","Eid al-Adha eve","Kurban Bayramı Arifesi","half-day"],
 ["05-16 05-17 05-18 05-19","Święto Ofiarowania","Eid al-Adha","Kurban Bayramı"],
 ["05-19","Dzień Atatürka, Młodzieży i Sportu","Atatürk, Youth and Sports Day","Atatürk'ü Anma, Gençlik ve Spor Bayramı"],
 ["07-15","Dzień Demokracji i Jedności Narodowej","Democracy and National Unity Day","Demokrasi ve Millî Birlik Günü"],
 ["08-30","Dzień Zwycięstwa","Victory Day","Zafer Bayramı"],
 ["10-28","Wigilia Dnia Republiki","Republic Day eve","Cumhuriyet Bayramı Arifesi","half-day"],
 ["10-29","Dzień Republiki","Republic Day","Cumhuriyet Bayramı"]
 ]);
 rows("IL",[
 ["03-23","Purim (Tel Awiw; banki)","Purim (Tel Aviv; banks)","פורים","regional"],["03-24","Purim (Jerozolima; banki)","Purim (Jerusalem; banks)","שושן פורים","regional"],
 ["04-22","Pesach – pierwszy dzień","Passover – first day","חג הפסח"],["04-28","Pesach – ostatni dzień","Passover – last day","שביעי של פסח"],
 ["05-12","Dzień Niepodległości Izraela","Israel Independence Day","יום העצמאות"],
 ["06-11","Szawuot","Shavuot","חג השבועות"],["08-12","Tisza be-Aw (banki)","Tisha B'Av (banks)","תשעה באב","observance"],
 ["10-02 10-03","Rosz ha-Szana","Rosh Hashanah","ראש השנה"],["10-11","Jom Kipur","Yom Kippur","יום הכיפורים"],
 ["10-16","Sukkot","Sukkot","חג הסוכות"],["10-23","Szmini Aceret i Simchat Tora","Shemini Atzeret and Simchat Torah","שמיני עצרת ושמחת תורה"]
 ]);
 rows("SA",[
 ["02-22","Dzień Założenia","Founding Day","يوم التأسيس"],["09-23","Święto Narodowe","National Day","اليوم الوطني"],
 ["03-09 03-10 03-11 03-12","Wolne z okazji Eid al-Fitr","Eid al-Fitr holiday","عيد الفطر","indicative"],
 ["05-15 05-16 05-17 05-18","Wolne z okazji Eid al-Adha","Eid al-Adha holiday","عيد الأضحى","indicative"]
 ]);
 rows("AE",[
 ["01-01","Nowy Rok","New Year's Day","رأس السنة الميلادية"],["03-09 03-10 03-11","Eid al-Fitr","Eid al-Fitr","عيد الفطر","indicative"],
 ["05-15","Dzień Arafat","Arafah Day","يوم عرفة","indicative"],["05-16 05-17 05-18","Eid al-Adha","Eid al-Adha","عيد الأضحى","indicative"],
 ["06-06","Islamski Nowy Rok","Islamic New Year","رأس السنة الهجرية","indicative"],["08-14","Urodziny proroka Mahometa","Prophet's Birthday","المولد النبوي","indicative"],
 ["12-02 12-03","Święto Narodowe ZEA","UAE National Day","عيد الاتحاد"]
 ]);
 // France: Service Public/DILA – fêtes légales 2027, selected regional and overseas holidays.
 rows("FR",[
 ["01-01","Nowy Rok","New Year's Day","Jour de l’an"],
 ["03-29","Poniedziałek Wielkanocny","Easter Monday","Lundi de Pâques"],
 ["05-01","Święto Pracy","Labour Day","Fête du travail"],
 ["05-06","Wniebowstąpienie Pańskie","Ascension Day","Ascension"],
 ["05-08","Dzień Zwycięstwa 1945","Victory in 1945","Victoire 1945"],
 ["05-17","Poniedziałek Zielonoświątkowy","Whit Monday","Lundi de Pentecôte"],
 ["07-14","Święto Narodowe Francji","National Day of France","Fête nationale"],
 ["08-15","Wniebowzięcie NMP","Assumption Day","Assomption"],
 ["11-01","Wszystkich Świętych","All Saints' Day","Toussaint"],
 ["11-11","Rocznica rozejmu 1918","Armistice Day 1918","Armistice 1918"],
 ["12-25","Boże Narodzenie","Christmas Day","Noël"],
 ["03-26","Wielki Piątek (wybrane gminy Alzacji i Mozeli)","Good Friday (selected municipalities in Alsace-Moselle)","Vendredi Saint","regional"],
 ["12-26","Drugi dzień Bożego Narodzenia (Alzacja-Mozela)","Second Day of Christmas (Alsace-Moselle)","Deuxième jour de Noël","regional"],
 ["04-27","Zniesienie niewolnictwa (Majotta)","Abolition of slavery (Mayotte)","Abolition de l’esclavage","regional"],
 ["05-22","Zniesienie niewolnictwa (Martynika)","Abolition of slavery (Martinique)","Abolition de l’esclavage","regional"],
 ["05-27","Zniesienie niewolnictwa (Gwadelupa i Saint-Martin)","Abolition of slavery (Guadeloupe and Saint Martin)","Abolition de l’esclavage","regional"],
 ["06-10","Zniesienie niewolnictwa (Gujana Francuska)","Abolition of slavery (French Guiana)","Abolition de l’esclavage","regional"],
 ["10-09","Zniesienie niewolnictwa (Saint-Barthélemy)","Abolition of slavery (Saint Barthélemy)","Abolition de l’esclavage","regional"],
 ["12-20","Zniesienie niewolnictwa (Reunion)","Abolition of slavery (Réunion)","Abolition de l’esclavage","regional"],
 ]);
 // Japan: Cabinet Office's 2027 official holiday table; 22 March is the substitute day.
 rows("JP",[
 ["01-01","Nowy Rok","New Year's Day","元日"],
 ["01-11","Dzień Pełnoletności","Coming of Age Day","成人の日"],
 ["02-11","Dzień Założenia Państwa","National Foundation Day","建国記念の日"],
 ["02-23","Urodziny Cesarza","Emperor's Birthday","天皇誕生日"],
 ["03-21","Równonoc wiosenna","Vernal Equinox Day","春分の日"],
 ["03-22","Równonoc wiosenna","Vernal Equinox Day","振替休日","observed"],
 ["04-29","Dzień Shōwa","Shōwa Day","昭和の日"],
 ["05-03","Dzień Konstytucji","Constitution Day","憲法記念日"],
 ["05-04","Dzień Zieleni","Greenery Day","みどりの日"],
 ["05-05","Dzień Dziecka","Children's Day","こどもの日"],
 ["07-19","Dzień Morza","Marine Day","海の日"],
 ["08-11","Dzień Gór","Mountain Day","山の日"],
 ["09-20","Dzień Szacunku dla Osób Starszych","Respect for the Aged Day","敬老の日"],
 ["09-23","Równonoc jesienna","Autumnal Equinox Day","秋分の日"],
 ["10-11","Dzień Sportu","Sports Day","スポーツの日"],
 ["11-03","Dzień Kultury","Culture Day","文化の日"],
 ["11-23","Dzień Wdzięczności za Pracę","Labour Thanksgiving Day","勤労感謝の日"],
 ]);
 // Mainland China: State Council General Office notice 国办发明电〔2026〕10号.
 // Full official holiday periods including weekends and adjusted days off. Make-up
 // working days (Jan 31, Feb 14, May 8, Sep 26, Oct 9) are not holidays.
 rows("CN",[
 ["01-01 01-02 01-03","Przerwa noworoczna","New Year holidays","元旦"],
 ["02-05 02-06 02-07 02-08 02-09 02-10 02-11 02-12 02-13","Chiński Nowy Rok – Święto Wiosny","Spring Festival","春节"],
 ["04-03 04-04 04-05","Święto Qingming","Qingming Festival","清明节"],
 ["05-01 05-02 05-03 05-04 05-05","Święto Pracy","Labour Day","劳动节"],
 ["06-09","Święto Smoczych Łodzi","Dragon Boat Festival","端午节"],
 ["09-15","Święto Środka Jesieni","Mid-Autumn Festival","中秋节"],
 ["10-01 10-02 10-03 10-04 10-05 10-06 10-07","Święto Narodowe Chin","National Day of China","国庆节"],
 ]);
 // Norway: Helligdagsfredloven §2 + 1/17 May statutory holidays; ordinary Sundays
 // already marked as weekends. 17 May 2027 coincides with Whit Monday — show both.
 rows("NO",[
 ["01-01","Nowy Rok","New Year's Day","Første nyttårsdag"],
 ["03-25","Wielki Czwartek","Maundy Thursday","Skjærtorsdag"],
 ["03-26","Wielki Piątek","Good Friday","Langfredag"],
 ["03-28","Wielkanoc","Easter Sunday","Første påskedag"],
 ["03-29","Poniedziałek Wielkanocny","Easter Monday","Andre påskedag"],
 ["05-01","Święto Pracy","Labour Day","Arbeidernes dag"],
 ["05-06","Wniebowstąpienie Pańskie","Ascension Day","Kristi himmelfartsdag"],
 ["05-16","Zielone Świątki","Whit Sunday","Første pinsedag"],
 ["05-17","Dzień Konstytucji","Constitution Day","Grunnlovsdagen"],
 ["05-17","Poniedziałek Zielonoświątkowy","Whit Monday","Andre pinsedag"],
 ["12-25","Boże Narodzenie","Christmas Day","Første juledag"],
 ["12-26","Drugi dzień Bożego Narodzenia","Second Day of Christmas","Andre juledag"],
 ]);
 return result;
}
