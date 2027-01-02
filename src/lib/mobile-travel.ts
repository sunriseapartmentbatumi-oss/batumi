import type { Locale } from "./languages";

export const mobileTravelReviewedOn = "2027-01-01";
export const mobileTravelSources = {
  tariffs: "https://www.magticom.ge/en/mobile/tariffs/mobile-internet-packages",
  conditions: "https://www.magticom.ge/en/unlimitedinternet",
  allConditions: "https://www.magticom.ge/en/en/home/kvelaferiulimito",
  cocktail: "https://www.magticom.ge/en/cocktail60-news",
  airport: "https://www.kutaisi.aero/en/faq",
  offices: "https://www.magticom.ge/en/offices",
  esim: "https://www.magticom.ge/en/esim-qr-code",
  esimPrice: "https://www.magticom.ge/en/esim-activation-widget",
  myMagtiWeb: "https://mymagti.com",
  myMagtiIos: "https://apps.apple.com/us/app/mymagti/id1005596171",
  myMagtiAndroid: "https://play.google.com/store/apps/details?id=com.mymagti",
  bolt: "https://bolt.eu/en/support/articles/115003024753/",
  payment: "https://bolt.eu/en-ge/support/articles/115002917734/",
  revolut: "https://www.revolut.com/en-PL/",
  fees: "https://help.revolut.com/en-PL/help/card-payments-withdrawals/getting-started-with-card-payments/can-i-pay-in-a-specific-currency/",
  gel: "https://www.revolut.com/en-PL/currency-converter/convert-pln-to-gel-exchange-rate/",
} as const;

// Prices from operator's website; the promotional terms explicitly ended in 2026.
export const magtiPromotions = [
  { key: "weekly", price: 10, duration: "weekUnit", code: "*157#" },
  { key: "day", price: 2, duration: "dayUnit", code: "*243#" },
  { key: "month", price: 35, duration: "monthUnit", code: "*220#" },
  { key: "everything", price: 12, duration: "weekUnit", code: "*207#" },
] as const;
export const magtiDataPackages = [
  { gb: 1, price: 5 }, { gb: 3, price: 9 }, { gb: 5, price: 12 }, { gb: 20, price: 30 },
] as const;
export const magtiESimPrice = 10;
export const magtiCocktailPrice = 60;

type Copy = {
  title: string;
  intro: string;
  setup: string;
  steps: readonly string[];
  plans: string;
  weekly: string;
  month: string;
  day: string;
  everything: string;
  promo: string;
  promoNote: string;
  promoTip: string;
  regular: string;
  regularNote: string;
  unlimited: string;
  apps: string;
  magti: string;
  bolt: string;
  revolut: string;
  dayUnit: string;
  weekUnit: string;
  monthUnit: string;
  official: string;
  tariffs: string;
  conditions: string;
  allConditions: string;
  airport: string;
  offices: string;
  esim: string;
  esimPrice: string;
  payment: string;
  fees: string;
  gel: string;
  checked: string;
  download: string;
  web: string;
};

export const mobileTravelCopy: Record<Locale, Copy> = {
  "pl": {
    "title": "Internet mobilny i aplikacje w Gruzji",
    "intro": "Tuż po przylocie włącz lokalny internet, zamów przejazd i płać w lari. Polecamy Magti jako praktyczny wybór na pobyt w Gruzji; zasięg i promocje zależą od miejsca i aktualnej oferty.",
    "setup": "eSIM Magti – po przylocie do Kutaisi",
    "steps": [
      "Przed podróżą sprawdź, czy telefon obsługuje eSIM i jest bez blokady operatora. Zainstaluj MyMagti i przygotuj paszport.",
      "Po odbiorze bagażu znajdź punkt Magti w hali przylotów. Poproś o nowy numer eSIM (10 GEL za aktywację) i potwierdź dostępność usługi oraz pakietu; punkt lotniskowy ma ograniczony zakres usług.",
      "Połącz telefon na chwilę z Wi-Fi lotniska lub Wi-Fi wskazanym przez obsługę. W ustawieniach sieci komórkowej dodaj eSIM i zeskanuj kod QR od Magti (lub użyj przycisku Activate w MyMagti). Nie udostępniaj kodu QR.",
      "Wybierz Magti jako kartę do transmisji danych, wyłącz roaming danych i automatyczne przełączanie danych na macierzystą kartę SIM. Zaloguj się do MyMagti, doładuj konto i aktywuj pakiet.",
      "Sprawdź, czy pakiet jest aktywny: wyłącz Wi-Fi i otwórz stronę. Jeśli punkt lotniskowy nie obsługuje eSIM, skorzystaj z MyMagti lub salonu Magti; rejestracja może wymagać weryfikacji tożsamości."
    ],
    "plans": "Pakiety internetowe Magti",
    "weekly": "Internet bez limitu – tydzień",
    "month": "Internet bez limitu – miesiąc",
    "day": "Internet bez limitu – doba",
    "everything": "Wszystko bez limitu – tydzień (10 GB z pełną prędkością, potem do 5 Mb/s)",
    "promo": "Promocje do ponownego potwierdzenia",
    "promoNote": "Oficjalny cennik nadal pokazuje te stawki, lecz regulaminy promocji wskazują koniec 31.12.2026. Nie ma pewności, że można je aktywować od 01.01.2027. Sprawdź dostępność i cenę w MyMagti przed zakupem.",
    "promoTip": "Jeśli oferta tygodniowa za 10 GEL nadal działa, nowa eSIM + tydzień internetu kosztują łącznie 20 GEL.",
    "regular": "Pakiety z aktualnego cennika (30 dni)",
    "regularNote": "Ceny pakietów nie obejmują aktywacji nowej eSIM. Zawsze sprawdź aktualną ofertę i warunki u operatora.",
    "unlimited": "Cocktail 60: internet bez limitu oraz lokalne połączenia i SMS w ramach pakietu",
    "apps": "Trzy przydatne aplikacje",
    "magti": "Kup eSIM, doładuj numer, sprawdź saldo i wybierz pakiet. Jeśli aplikacja nie działa, użyj portalu lub poproś o pomoc w punkcie Magti.",
    "bolt": "Zamawiaj przejazdy w Kutaisi i Batumi. Dodaj kartę w zakładce Płatności, także kartę Revolut, jeśli ją masz; wybierz ją przed zamówieniem.",
    "revolut": "Opcjonalnie płać kartą Revolut. Wybieraj obciążenie w GEL, nie w walucie karty. Przeliczenie jest automatyczne; sprawdź kurs, limity i ewentualne opłaty w swoim planie.",
    "dayUnit": "dzień",
    "weekUnit": "7 dni",
    "monthUnit": "30 dni",
    "official": "Oficjalne informacje",
    "tariffs": "Cennik Magti",
    "conditions": "Regulamin promocji",
    "allConditions": "Regulamin Wszystko bez limitu",
    "airport": "Lotnisko Kutaisi – FAQ",
    "offices": "Punkty Magti i zasięg",
    "esim": "Instrukcja eSIM",
    "esimPrice": "Cena eSIM",
    "payment": "Zmiana płatności w Bolt",
    "fees": "Opłaty Revolut",
    "gel": "Płatności w GEL",
    "checked": "Sprawdzono",
    "download": "Pobierz aplikację",
    "web": "Portal MyMagti"
  },
  "en": {
    "title": "Mobile internet and apps in Georgia",
    "intro": "Get connected as soon as you land, arrange a ride and pay in Georgian lari. We recommend Magti as a practical option; coverage and promotions depend on location and current offers.",
    "setup": "Magti eSIM – after arriving in Kutaisi",
    "steps": [
      "Before travelling, check that your phone supports eSIM and is carrier-unlocked. Install MyMagti and have your passport ready.",
      "After baggage claim, find the Magti counter in arrivals. Ask for a new eSIM number (10 GEL activation) and confirm availability and price of the package; the airport counter offers limited services.",
      "Connect briefly to airport Wi-Fi or Wi-Fi provided by staff. In mobile network settings, add an eSIM and scan the QR code from Magti (or use Activate in MyMagti). Do not share the QR code.",
      "Select Magti for mobile data, turn off data roaming and automatic data switching to your home SIM. Sign in to MyMagti, top up and activate a package.",
      "Check that the package is active: turn off Wi-Fi and open a webpage. If the airport counter cannot provide eSIM, use MyMagti or a Magti shop; registration may require identity verification."
    ],
    "plans": "Magti internet packages",
    "weekly": "Unlimited internet – week",
    "month": "Unlimited internet – month",
    "day": "Unlimited internet – day",
    "everything": "Everything Unlimited – week (10 GB at full speed, then up to 5 Mbps)",
    "promo": "Promotions to reconfirm",
    "promoNote": "The official price list still shows these rates, but the promotional terms state an end date of 31 December 2026. Activation from 1 January 2027 is not confirmed. Check availability and price in MyMagti before buying.",
    "promoTip": "If the 10 GEL weekly offer is still available, a new eSIM and one week of internet cost 20 GEL in total.",
    "regular": "Packages listed in the tariff (30 days)",
    "regularNote": "Package prices exclude activation of a new eSIM. Always check the operator’s current offer and terms.",
    "unlimited": "Cocktail 60: unlimited internet, plus eligible domestic calls and texts",
    "apps": "Three useful apps",
    "magti": "Buy an eSIM, top up, check your balance and choose a package. If the app does not work, use the portal or ask at a Magti shop.",
    "bolt": "Book rides in Kutaisi and Batumi. Add a card under Payment, including a Revolut card if you have one; choose it before booking.",
    "revolut": "Optionally pay with a Revolut card. Choose to be charged in GEL, not your card currency. Conversion is automatic; check your plan’s rate, limits and possible fees.",
    "dayUnit": "1 day",
    "weekUnit": "7 days",
    "monthUnit": "30 days",
    "official": "Official information",
    "tariffs": "Magti tariffs",
    "conditions": "Promotion terms",
    "allConditions": "Everything Unlimited terms",
    "airport": "Kutaisi airport FAQ",
    "offices": "Magti locations and coverage",
    "esim": "eSIM instructions",
    "esimPrice": "eSIM price",
    "payment": "Changing Bolt payment",
    "fees": "Revolut fees",
    "gel": "Paying in GEL",
    "checked": "Checked",
    "download": "Get the app",
    "web": "MyMagti portal"
  },
  "ru": {
    "title": "Мобильный интернет и приложения в Грузии",
    "intro": "Подключите интернет сразу после прилёта, закажите поездку и платите в лари. Рекомендуем Magti как удобный вариант; покрытие и акции зависят от места и текущих условий.",
    "setup": "eSIM Magti – после прилёта в Кутаиси",
    "steps": [
      "До поездки проверьте поддержку eSIM и отсутствие блокировки оператором. Установите MyMagti и приготовьте паспорт.",
      "После получения багажа найдите пункт Magti в зале прилёта. Попросите новый номер eSIM (активация 10 GEL) и уточните доступность и цену пакета: услуги в аэропорту ограничены.",
      "Подключитесь к Wi-Fi аэропорта или сети, указанной сотрудником. В настройках мобильной связи добавьте eSIM и отсканируйте QR-код Magti (или нажмите Activate в MyMagti). Не передавайте QR-код другим.",
      "Выберите Magti для мобильных данных, отключите роуминг данных и автоматическое переключение на домашнюю SIM. Войдите в MyMagti, пополните баланс и активируйте пакет.",
      "Проверьте активацию: выключите Wi-Fi и откройте сайт. Если eSIM в аэропорту недоступна, используйте MyMagti или офис Magti; при регистрации может потребоваться подтверждение личности."
    ],
    "plans": "Интернет-пакеты Magti",
    "weekly": "Безлимитный интернет – неделя",
    "month": "Безлимитный интернет – месяц",
    "day": "Безлимитный интернет – сутки",
    "everything": "Всё безлимитно – неделя (10 ГБ на полной скорости, далее до 5 Мбит/с)",
    "promo": "Акции требуют подтверждения",
    "promoNote": "В официальном прайс-листе ещё указаны эти цены, однако срок акций по условиям истёк 31.12.2026. Возможность подключения с 01.01.2027 не подтверждена. Перед покупкой проверьте наличие и цену в MyMagti.",
    "promoTip": "Если недельный пакет за 10 GEL доступен, новая eSIM и неделя интернета стоят вместе 20 GEL.",
    "regular": "Пакеты из прайс-листа (30 дней)",
    "regularNote": "Активация новой eSIM оплачивается отдельно. Проверяйте актуальные условия у оператора.",
    "unlimited": "Cocktail 60: безлимитный интернет, местные звонки и SMS в пределах пакета",
    "apps": "Три полезных приложения",
    "magti": "Покупка eSIM, пополнение, баланс и пакеты. Если приложение не работает, воспользуйтесь порталом или обратитесь в офис Magti.",
    "bolt": "Заказывайте поездки в Кутаиси и Батуми. Добавьте карту в разделе оплаты, в том числе Revolut при наличии, и выберите её до заказа.",
    "revolut": "При желании платите картой Revolut. Выбирайте списание в GEL, а не в валюте карты. Конвертация автоматическая; проверьте курс, лимиты и комиссии своего тарифа.",
    "dayUnit": "1 сутки",
    "weekUnit": "7 дней",
    "monthUnit": "30 дней",
    "official": "Официальная информация",
    "tariffs": "Тарифы Magti",
    "conditions": "Условия акции",
    "allConditions": "Условия «Всё безлимитно»",
    "airport": "FAQ аэропорта Кутаиси",
    "offices": "Офисы и покрытие Magti",
    "esim": "Инструкция eSIM",
    "esimPrice": "Цена eSIM",
    "payment": "Изменение оплаты в Bolt",
    "fees": "Комиссии Revolut",
    "gel": "Оплата в GEL",
    "checked": "Проверено",
    "download": "Скачать приложение",
    "web": "Портал MyMagti"
  },
  "uk": {
    "title": "Мобільний інтернет і застосунки в Грузії",
    "intro": "Підключіться до інтернету після прильоту, замовте поїздку й сплачуйте в ларі. Рекомендуємо Magti як практичний вибір; покриття та акції залежать від місця й актуальних умов.",
    "setup": "eSIM Magti – після прильоту до Кутаїсі",
    "steps": [
      "Перед поїздкою перевірте підтримку eSIM та відсутність блокування оператором. Встановіть MyMagti і підготуйте паспорт.",
      "Після отримання багажу знайдіть пункт Magti в залі прибуття. Попросіть новий номер eSIM (активація 10 GEL) і уточніть доступність та ціну пакета: послуги пункту обмежені.",
      "Підключіться до Wi-Fi аеропорту або мережі, вказаної працівником. У налаштуваннях мобільного зв’язку додайте eSIM і відскануйте QR-код Magti (або натисніть Activate у MyMagti). Не передавайте QR-код іншим.",
      "Виберіть Magti для мобільних даних, вимкніть роумінг даних та автоматичне перемикання на домашню SIM. Увійдіть у MyMagti, поповніть рахунок і активуйте пакет.",
      "Перевірте активацію: вимкніть Wi-Fi та відкрийте вебсторінку. Якщо eSIM в аеропорту недоступна, скористайтеся MyMagti або офісом Magti; реєстрація може потребувати ідентифікації."
    ],
    "plans": "Інтернет-пакети Magti",
    "weekly": "Безлімітний інтернет – тиждень",
    "month": "Безлімітний інтернет – місяць",
    "day": "Безлімітний інтернет – доба",
    "everything": "Усе безлімітно – тиждень (10 ГБ на повній швидкості, далі до 5 Мбіт/с)",
    "promo": "Акції потрібно підтвердити",
    "promoNote": "В офіційному переліку ще є ці ціни, але умови акцій вказують на закінчення 31.12.2026. Активацію з 01.01.2027 не підтверджено. Перед купівлею перевірте доступність і ціну в MyMagti.",
    "promoTip": "Якщо тижневий пакет за 10 GEL доступний, нова eSIM та тиждень інтернету разом коштують 20 GEL.",
    "regular": "Пакети з тарифів (30 днів)",
    "regularNote": "Ціна пакета не включає активацію нової eSIM. Перевіряйте актуальні умови оператора.",
    "unlimited": "Cocktail 60: безлімітний інтернет, місцеві дзвінки й SMS у межах пакета",
    "apps": "Три корисні застосунки",
    "magti": "Придбайте eSIM, поповнюйте рахунок, перевіряйте баланс і пакети. Якщо застосунок не працює, використайте портал або зверніться до Magti.",
    "bolt": "Замовляйте поїздки в Кутаїсі й Батумі. Додайте картку в розділі оплати, зокрема Revolut за наявності, та виберіть її до замовлення.",
    "revolut": "За бажанням платіть карткою Revolut. Обирайте списання в GEL, а не у валюті картки. Конвертація автоматична; перевірте курс, ліміти й комісії свого плану.",
    "dayUnit": "1 доба",
    "weekUnit": "7 днів",
    "monthUnit": "30 днів",
    "official": "Офіційна інформація",
    "tariffs": "Тарифи Magti",
    "conditions": "Умови акції",
    "allConditions": "Умови «Усе безлімітно»",
    "airport": "FAQ аеропорту Кутаїсі",
    "offices": "Пункти та покриття Magti",
    "esim": "Інструкція eSIM",
    "esimPrice": "Ціна eSIM",
    "payment": "Зміна оплати в Bolt",
    "fees": "Комісії Revolut",
    "gel": "Оплата в GEL",
    "checked": "Перевірено",
    "download": "Завантажити застосунок",
    "web": "Портал MyMagti"
  },
  "ka": {
    "title": "მობილური ინტერნეტი და აპლიკაციები საქართველოში",
    "intro": "ჩამოსვლისთანავე ჩართეთ ინტერნეტი, გამოიძახეთ ავტომობილი და გადაიხადეთ ლარში. გირჩევთ Magti-ს, როგორც პრაქტიკულ არჩევანს; დაფარვა და აქციები ადგილსა და მიმდინარე პირობებზეა დამოკიდებული.",
    "setup": "Magti eSIM – ქუთაისში ჩამოსვლის შემდეგ",
    "steps": [
      "მგზავრობამდე შეამოწმეთ, უჭერს თუ არა ტელეფონი მხარს eSIM-ს და არ არის თუ არა ოპერატორისგან დაბლოკილი. დააყენეთ MyMagti და მოამზადეთ პასპორტი.",
      "ბარგის მიღების შემდეგ მოძებნეთ Magti-ს პუნქტი ჩამოსვლის დარბაზში. მოითხოვეთ ახალი eSIM ნომერი (აქტივაცია 10 GEL) და დააზუსტეთ პაკეტის ფასი და ხელმისაწვდომობა; აეროპორტში მომსახურება შეზღუდულია.",
      "დაუკავშირდით აეროპორტის Wi-Fi-ს ან თანამშრომლის მიერ მითითებულ ქსელს. მობილური ქსელის პარამეტრებში დაამატეთ eSIM და დაასკანერეთ Magti-ს QR კოდი (ან გამოიყენეთ Activate MyMagti-ში). QR კოდი სხვას არ გაუზიაროთ.",
      "მობილური მონაცემებისთვის აირჩიეთ Magti, გამორთეთ მონაცემთა როუმინგი და ძირითად SIM-ზე მონაცემების ავტომატური გადართვა. შედით MyMagti-ში, შეავსეთ ბალანსი და გაააქტიურეთ პაკეტი.",
      "შეამოწმეთ აქტივაცია: გამორთეთ Wi-Fi და გახსენით ვებგვერდი. თუ აეროპორტში eSIM მიუწვდომელია, გამოიყენეთ MyMagti ან Magti-ს ოფისი; რეგისტრაციას შეიძლება პირადობის დადასტურება დასჭირდეს."
    ],
    "plans": "Magti-ს ინტერნეტ პაკეტები",
    "weekly": "ულიმიტო ინტერნეტი – კვირა",
    "month": "ულიმიტო ინტერნეტი – თვე",
    "day": "ულიმიტო ინტერნეტი – დღე",
    "everything": "ყველაფერი ულიმიტო – კვირა (10 GB სრული სიჩქარით, შემდეგ 5 Mbps-მდე)",
    "promo": "აქციები გადასამოწმებელია",
    "promoNote": "ოფიციალურ ტარიფებში ეს ფასები ჯერ კიდევ მითითებულია, თუმცა აქციის პირობებით ვადა 31.12.2026-ს დასრულდა. 01.01.2027-დან აქტივაცია დადასტურებული არ არის. შეძენამდე MyMagti-ში გადაამოწმეთ ხელმისაწვდომობა და ფასი.",
    "promoTip": "თუ 10 GEL-იანი კვირის შეთავაზება კვლავ ხელმისაწვდომია, ახალი eSIM და ერთი კვირის ინტერნეტი ჯამში 20 GEL ღირს.",
    "regular": "ტარიფებში მითითებული პაკეტები (30 დღე)",
    "regularNote": "პაკეტის ფასი არ მოიცავს ახალი eSIM-ის აქტივაციას. ყოველთვის გადაამოწმეთ ოპერატორის მიმდინარე პირობები.",
    "unlimited": "Cocktail 60: ულიმიტო ინტერნეტი და პაკეტით გათვალისწინებული ადგილობრივი ზარები და SMS",
    "apps": "სამი სასარგებლო აპლიკაცია",
    "magti": "შეიძინეთ eSIM, შეავსეთ ბალანსი, შეამოწმეთ ანგარიში და პაკეტები. თუ აპლიკაცია არ მუშაობს, გამოიყენეთ პორტალი ან მიმართეთ Magti-ს ოფისს.",
    "bolt": "გამოიძახეთ ავტომობილი ქუთაისსა და ბათუმში. გადახდის განყოფილებაში დაამატეთ ბარათი, მათ შორის Revolut თუ გაქვთ, და აირჩიეთ შეკვეთამდე.",
    "revolut": "სურვილის შემთხვევაში გადაიხადეთ Revolut-ის ბარათით. აირჩიეთ GEL და არა ბარათის ვალუტა. კონვერტაცია ავტომატურია; გადაამოწმეთ კურსი, ლიმიტები და შესაძლო საკომისიოები.",
    "dayUnit": "1 დღე",
    "weekUnit": "7 დღე",
    "monthUnit": "30 დღე",
    "official": "ოფიციალური ინფორმაცია",
    "tariffs": "Magti-ს ტარიფები",
    "conditions": "აქციის პირობები",
    "allConditions": "ყველაფერი ულიმიტოს პირობები",
    "airport": "ქუთაისის აეროპორტის FAQ",
    "offices": "Magti-ს ოფისები და დაფარვა",
    "esim": "eSIM-ის ინსტრუქცია",
    "esimPrice": "eSIM-ის ფასი",
    "payment": "Bolt-ში გადახდის შეცვლა",
    "fees": "Revolut-ის საკომისიოები",
    "gel": "GEL-ში გადახდა",
    "checked": "შემოწმებულია",
    "download": "აპლიკაციის ჩამოტვირთვა",
    "web": "MyMagti პორტალი"
  },
  "es": {
    "title": "Internet móvil y aplicaciones en Georgia",
    "intro": "Conéctate al llegar, pide un viaje y paga en laris. Recomendamos Magti como opción práctica; la cobertura y las promociones dependen del lugar y de la oferta vigente.",
    "setup": "eSIM de Magti – al llegar a Kutaisi",
    "steps": [
      "Antes de viajar, comprueba que tu móvil admite eSIM y está libre de bloqueo de operador. Instala MyMagti y prepara tu pasaporte.",
      "Tras recoger el equipaje, busca el puesto de Magti en llegadas. Solicita un número eSIM nuevo (activación: 10 GEL) y confirma la disponibilidad y el precio del paquete; el puesto tiene servicios limitados.",
      "Conéctate brevemente al Wi-Fi del aeropuerto o al indicado por el personal. En los ajustes móviles añade la eSIM y escanea el código QR de Magti (o pulsa Activate en MyMagti). No compartas el código.",
      "Elige Magti para los datos móviles, desactiva la itinerancia de datos y el cambio automático a tu SIM habitual. Inicia sesión en MyMagti, recarga y activa un paquete.",
      "Comprueba la activación: desactiva el Wi-Fi y abre una web. Si no hay eSIM en el aeropuerto, utiliza MyMagti o una tienda Magti; el registro puede exigir identificación."
    ],
    "plans": "Paquetes de internet Magti",
    "weekly": "Internet ilimitado – semana",
    "month": "Internet ilimitado – mes",
    "day": "Internet ilimitado – día",
    "everything": "Todo ilimitado – semana (10 GB a máxima velocidad, luego hasta 5 Mbps)",
    "promo": "Promociones pendientes de confirmar",
    "promoNote": "La tarifa oficial aún muestra estos precios, pero las condiciones indican que las promociones terminaron el 31/12/2026. No está confirmada la activación desde el 01/01/2027. Comprueba disponibilidad y precio en MyMagti antes de comprar.",
    "promoTip": "Si sigue disponible la oferta semanal de 10 GEL, una eSIM nueva y una semana de internet cuestan en total 20 GEL.",
    "regular": "Paquetes de la tarifa (30 días)",
    "regularNote": "Los precios no incluyen la activación de una eSIM nueva. Comprueba siempre las condiciones del operador.",
    "unlimited": "Cocktail 60: internet ilimitado y llamadas y SMS nacionales incluidos en el paquete",
    "apps": "Tres aplicaciones útiles",
    "magti": "Compra una eSIM, recarga, consulta el saldo y elige paquetes. Si falla la aplicación, usa el portal o acude a Magti.",
    "bolt": "Pide viajes en Kutaisi y Batumi. Añade una tarjeta en Pago, incluida Revolut si tienes una, y selecciónala antes de pedir el viaje.",
    "revolut": "Opcionalmente paga con Revolut. Elige el cargo en GEL, no en la moneda de tu tarjeta. La conversión es automática; consulta el tipo de cambio, límites y posibles comisiones de tu plan.",
    "dayUnit": "1 día",
    "weekUnit": "7 días",
    "monthUnit": "30 días",
    "official": "Información oficial",
    "tariffs": "Tarifas de Magti",
    "conditions": "Condiciones de la promoción",
    "allConditions": "Condiciones de Todo ilimitado",
    "airport": "FAQ aeropuerto de Kutaisi",
    "offices": "Tiendas y cobertura de Magti",
    "esim": "Instrucciones eSIM",
    "esimPrice": "Precio de eSIM",
    "payment": "Cambiar pago en Bolt",
    "fees": "Comisiones Revolut",
    "gel": "Pagos en GEL",
    "checked": "Verificado",
    "download": "Descargar aplicación",
    "web": "Portal MyMagti"
  },
  "tr": {
    "title": "Gürcistan’da mobil internet ve uygulamalar",
    "intro": "İner inmez internete bağlanın, araç çağırın ve lari ile ödeme yapın. Magti’yi pratik bir seçenek olarak öneriyoruz; kapsama ve kampanyalar konuma ve güncel tekliflere bağlıdır.",
    "setup": "Magti eSIM – Kutaisi’ye varışta",
    "steps": [
      "Seyahatten önce telefonunuzun eSIM’i desteklediğini ve operatör kilidi olmadığını kontrol edin. MyMagti’yi yükleyin ve pasaportunuzu hazırlayın.",
      "Bagajınızı aldıktan sonra gelen yolcu salonundaki Magti noktasını bulun. Yeni eSIM numarası isteyin (aktivasyon 10 GEL), paketin fiyatını ve bulunabilirliğini doğrulayın; havalimanındaki hizmetler sınırlıdır.",
      "Havalimanının veya görevlinin gösterdiği Wi-Fi ağına bağlanın. Mobil ağ ayarlarında eSIM ekleyip Magti QR kodunu tarayın (veya MyMagti’de Activate düğmesini kullanın). QR kodunu paylaşmayın.",
      "Mobil veri için Magti’yi seçin, veri dolaşımını ve ana SIM’e otomatik veri geçişini kapatın. MyMagti’de oturum açın, bakiye yükleyip paket etkinleştirin.",
      "Paketi kontrol edin: Wi-Fi’yi kapatıp bir web sayfası açın. Havalimanında eSIM yoksa MyMagti’yi veya bir Magti mağazasını kullanın; kimlik doğrulaması gerekebilir."
    ],
    "plans": "Magti internet paketleri",
    "weekly": "Sınırsız internet – hafta",
    "month": "Sınırsız internet – ay",
    "day": "Sınırsız internet – gün",
    "everything": "Her şey sınırsız – hafta (10 GB tam hızda, sonra en çok 5 Mbps)",
    "promo": "Doğrulanması gereken kampanyalar",
    "promoNote": "Resmî fiyat listesinde bu fiyatlar hâlâ yer alıyor, ancak kampanya koşullarında bitiş tarihi 31.12.2026. 01.01.2027’den itibaren aktivasyon doğrulanmamıştır. Satın almadan önce MyMagti’de fiyatı ve bulunabilirliği kontrol edin.",
    "promoTip": "10 GEL’lik haftalık teklif hâlâ geçerliyse yeni eSIM ve bir haftalık internet toplam 20 GEL tutar.",
    "regular": "Tarife listesindeki paketler (30 gün)",
    "regularNote": "Paket fiyatlarına yeni eSIM aktivasyonu dahil değildir. Operatörün güncel teklif ve koşullarını kontrol edin.",
    "unlimited": "Cocktail 60: sınırsız internet ve kapsama dahil yerel aramalar ile SMS",
    "apps": "Üç faydalı uygulama",
    "magti": "eSIM satın alın, bakiye yükleyin, hesabınızı ve paketleri kontrol edin. Uygulama çalışmazsa portalı kullanın veya Magti’ye danışın.",
    "bolt": "Kutaisi ve Batum’da araç çağırın. Ödeme bölümünde varsa Revolut dahil kart ekleyin ve siparişten önce seçin.",
    "revolut": "İsterseniz Revolut kartıyla ödeyin. Kart para birimi yerine GEL’i seçin. Dönüşüm otomatik yapılır; kur, limit ve olası ücretleri kontrol edin.",
    "dayUnit": "1 gün",
    "weekUnit": "7 gün",
    "monthUnit": "30 gün",
    "official": "Resmî bilgiler",
    "tariffs": "Magti tarifeleri",
    "conditions": "Kampanya koşulları",
    "allConditions": "Her şey sınırsız koşulları",
    "airport": "Kutaisi havalimanı SSS",
    "offices": "Magti noktaları ve kapsama",
    "esim": "eSIM talimatları",
    "esimPrice": "eSIM fiyatı",
    "payment": "Bolt ödeme değişikliği",
    "fees": "Revolut ücretleri",
    "gel": "GEL ödemeleri",
    "checked": "Kontrol tarihi",
    "download": "Uygulamayı indir",
    "web": "MyMagti portalı"
  },
  "ar": {
    "title": "الإنترنت المحمول والتطبيقات في جورجيا",
    "intro": "اتصل بالإنترنت عند الوصول واطلب سيارة وادفع باللاري الجورجي. نوصي بشركة Magti كخيار عملي؛ تتغير التغطية والعروض حسب الموقع والشروط الحالية.",
    "setup": "شريحة Magti eSIM – بعد الوصول إلى كوتايسي",
    "steps": [
      "قبل السفر، تحقق من دعم هاتفك لشريحة eSIM وأنه غير مقفل على مشغل معين. ثبّت MyMagti وجهّز جواز سفرك.",
      "بعد استلام الأمتعة، ابحث عن نقطة Magti في صالة الوصول. اطلب رقم eSIM جديدًا (رسوم التفعيل 10 GEL) وتأكد من توفر الباقة وسعرها؛ خدمات نقطة المطار محدودة.",
      "اتصل مؤقتًا بشبكة Wi-Fi في المطار أو التي يحددها الموظف. أضف eSIM من إعدادات شبكة الهاتف وامسح رمز QR من Magti (أو اختر Activate في MyMagti). لا تشارك الرمز مع الآخرين.",
      "اختر Magti للبيانات المحمولة وأوقف تجوال البيانات والتبديل التلقائي إلى شريحتك الأصلية. سجّل الدخول إلى MyMagti واشحن الرصيد وفعّل الباقة.",
      "تحقق من تفعيل الباقة بإيقاف Wi-Fi وفتح صفحة ويب. إذا لم تتوفر eSIM في المطار، استخدم MyMagti أو متجر Magti؛ قد يتطلب التسجيل إثبات الهوية."
    ],
    "plans": "باقات الإنترنت من Magti",
    "weekly": "إنترنت غير محدود – أسبوع",
    "month": "إنترنت غير محدود – شهر",
    "day": "إنترنت غير محدود – يوم",
    "everything": "كل شيء غير محدود – أسبوع (10 GB بالسرعة الكاملة ثم حتى 5 Mbps)",
    "promo": "عروض تحتاج إلى تأكيد",
    "promoNote": "لا تزال هذه الأسعار في قائمة الأسعار الرسمية، لكن شروط العروض تحدد انتهاءها في 31.12.2026. لم يُؤكَّد التفعيل اعتبارًا من 01.01.2027. تحقق من التوفر والسعر في MyMagti قبل الشراء.",
    "promoTip": "إذا ظل عرض الأسبوع بسعر 10 GEL متاحًا، فتكلفة eSIM جديدة وأسبوع إنترنت معًا 20 GEL.",
    "regular": "الباقات المدرجة في التعرفة (30 يومًا)",
    "regularNote": "أسعار الباقات لا تشمل تفعيل eSIM جديدة. تحقق دائمًا من عرض المشغل وشروطه الحالية.",
    "unlimited": "Cocktail 60: إنترنت غير محدود ومكالمات ورسائل محلية مشمولة في الباقة",
    "apps": "ثلاثة تطبيقات مفيدة",
    "magti": "اشترِ eSIM واشحن الحساب وتحقق من الرصيد واختر الباقات. إذا لم يعمل التطبيق، استخدم البوابة أو اطلب المساعدة في Magti.",
    "bolt": "اطلب رحلات في كوتايسي وباتومي. أضف بطاقة في قسم الدفع، بما فيها Revolut إذا كانت لديك، واخترها قبل الطلب.",
    "revolut": "يمكنك الدفع ببطاقة Revolut اختياريًا. اختر الخصم باللاري GEL وليس بعملة البطاقة. التحويل تلقائي؛ تحقق من سعر الصرف والحدود وأي رسوم حسب خطتك.",
    "dayUnit": "يوم واحد",
    "weekUnit": "7 أيام",
    "monthUnit": "30 يومًا",
    "official": "المعلومات الرسمية",
    "tariffs": "تعرفة Magti",
    "conditions": "شروط العرض",
    "allConditions": "شروط كل شيء غير محدود",
    "airport": "الأسئلة الشائعة لمطار كوتايسي",
    "offices": "نقاط Magti والتغطية",
    "esim": "تعليمات eSIM",
    "esimPrice": "سعر eSIM",
    "payment": "تغيير الدفع في Bolt",
    "fees": "رسوم Revolut",
    "gel": "الدفع باللاري GEL",
    "checked": "تاريخ التحقق",
    "download": "تنزيل التطبيق",
    "web": "بوابة MyMagti"
  },
  "he": {
    "title": "אינטרנט סלולרי ואפליקציות בגאורגיה",
    "intro": "התחברו לאינטרנט מיד לאחר הנחיתה, הזמינו נסיעה ושלמו בלארי גאורגי. אנו ממליצים על Magti כאפשרות מעשית; הכיסוי והמבצעים תלויים במיקום ובהצעה העדכנית.",
    "setup": "Magti eSIM – לאחר הנחיתה בכותאיסי",
    "steps": [
      "לפני הנסיעה ודאו שהטלפון תומך ב-eSIM ואינו נעול למפעיל. התקינו MyMagti והכינו דרכון.",
      "לאחר איסוף הכבודה, מצאו דוכן Magti באולם הנכנסים. בקשו מספר eSIM חדש (הפעלה 10 GEL), ואשרו את זמינות החבילה ומחירה; בדוכן ניתנים שירותים מוגבלים.",
      "התחברו לזמן קצר ל-Wi-Fi של שדה התעופה או לרשת שיציע הצוות. בהגדרות הסלולר הוסיפו eSIM וסרקו את קוד ה-QR של Magti (או לחצו Activate ב-MyMagti). אל תשתפו את הקוד.",
      "בחרו Magti לנתונים סלולריים וכבו נדידת נתונים ומעבר אוטומטי ל-SIM הביתי. היכנסו ל-MyMagti, הטעינו יתרה והפעילו חבילה.",
      "ודאו שהחבילה פעילה: כבו Wi-Fi ופתחו אתר. אם אין eSIM בשדה התעופה, השתמשו ב-MyMagti או פנו לחנות Magti; הרישום עשוי לדרוש אימות זהות."
    ],
    "plans": "חבילות האינטרנט של Magti",
    "weekly": "אינטרנט ללא הגבלה – שבוע",
    "month": "אינטרנט ללא הגבלה – חודש",
    "day": "אינטרנט ללא הגבלה – יום",
    "everything": "הכול ללא הגבלה – שבוע (10 GB במהירות מלאה, אחר כך עד 5 Mbps)",
    "promo": "מבצעים המחייבים בדיקה",
    "promoNote": "המחירון הרשמי עדיין מציג מחירים אלה, אך תנאי המבצעים מציינים סיום ב-31.12.2026. הפעלה מ-01.01.2027 טרם אושרה. בדקו זמינות ומחיר ב-MyMagti לפני הרכישה.",
    "promoTip": "אם המבצע השבועי ב-10 GEL עדיין זמין, eSIM חדש ושבוע אינטרנט עולים יחד 20 GEL.",
    "regular": "חבילות במחירון (30 יום)",
    "regularNote": "המחירים אינם כוללים הפעלת eSIM חדש. בדקו את ההצעה והתנאים העדכניים של המפעיל.",
    "unlimited": "Cocktail 60: אינטרנט ללא הגבלה ושיחות והודעות מקומיות הכלולות בחבילה",
    "apps": "שלוש אפליקציות שימושיות",
    "magti": "רכשו eSIM, הטעינו יתרה, בדקו חשבון ובחרו חבילה. אם האפליקציה אינה פועלת, השתמשו בפורטל או בקשו עזרה בחנות Magti.",
    "bolt": "הזמינו נסיעות בכותאיסי ובבטומי. הוסיפו כרטיס בלשונית התשלום, כולל Revolut אם יש, ובחרו בו לפני ההזמנה.",
    "revolut": "אפשר לשלם בכרטיס Revolut. בחרו חיוב ב-GEL ולא במטבע הכרטיס. ההמרה אוטומטית; בדקו שער, מגבלות ועמלות אפשריות לפי התוכנית.",
    "dayUnit": "יום אחד",
    "weekUnit": "7 ימים",
    "monthUnit": "30 יום",
    "official": "מידע רשמי",
    "tariffs": "תעריפי Magti",
    "conditions": "תנאי המבצע",
    "allConditions": "תנאי הכול ללא הגבלה",
    "airport": "שאלות נפוצות בשדה כותאיסי",
    "offices": "סניפי Magti וכיסוי",
    "esim": "הוראות eSIM",
    "esimPrice": "מחיר eSIM",
    "payment": "שינוי תשלום ב-Bolt",
    "fees": "עמלות Revolut",
    "gel": "תשלום ב-GEL",
    "checked": "נבדק",
    "download": "הורדת האפליקציה",
    "web": "פורטל MyMagti"
  },
  "de": {
    "title": "Mobiles Internet und Apps in Georgien",
    "intro": "Nach der Landung online gehen, eine Fahrt bestellen und in Lari bezahlen. Wir empfehlen Magti als praktische Option; Netzabdeckung und Aktionen hängen vom Ort und aktuellen Angebot ab.",
    "setup": "Magti eSIM – nach der Ankunft in Kutaisi",
    "steps": [
      "Prüfen Sie vor der Reise, ob Ihr Smartphone eSIM unterstützt und keinen SIM-Lock hat. Installieren Sie MyMagti und halten Sie Ihren Reisepass bereit.",
      "Suchen Sie nach der Gepäckausgabe den Magti-Schalter in der Ankunftshalle. Fragen Sie nach einer neuen eSIM-Nummer (Aktivierung: 10 GEL) und bestätigen Sie Verfügbarkeit und Preis des Pakets; der Flughafen-Schalter bietet begrenzte Leistungen.",
      "Verbinden Sie sich kurz mit dem Flughafen-WLAN oder dem vom Personal angegebenen WLAN. Fügen Sie in den Mobilfunkeinstellungen eine eSIM hinzu und scannen Sie den Magti-QR-Code (oder wählen Sie Activate in MyMagti). Geben Sie den QR-Code nicht weiter.",
      "Wählen Sie Magti für mobile Daten, deaktivieren Sie Datenroaming und den automatischen Datenwechsel zur Heim-SIM. Melden Sie sich in MyMagti an, laden Sie Guthaben auf und aktivieren Sie ein Paket.",
      "Prüfen Sie die Aktivierung: WLAN ausschalten und eine Webseite öffnen. Falls am Flughafen keine eSIM erhältlich ist, nutzen Sie MyMagti oder einen Magti-Shop; eine Identitätsprüfung kann erforderlich sein."
    ],
    "plans": "Magti-Internetpakete",
    "weekly": "Unbegrenztes Internet – Woche",
    "month": "Unbegrenztes Internet – Monat",
    "day": "Unbegrenztes Internet – Tag",
    "everything": "Alles unbegrenzt – Woche (10 GB mit voller Geschwindigkeit, danach bis 5 Mbit/s)",
    "promo": "Aktionen erneut prüfen",
    "promoNote": "Die offizielle Preisliste zeigt diese Preise weiterhin, die Aktionsbedingungen nennen jedoch den 31.12.2026 als Enddatum. Eine Aktivierung ab 01.01.2027 ist nicht bestätigt. Prüfen Sie Verfügbarkeit und Preis vor dem Kauf in MyMagti.",
    "promoTip": "Falls das Wochenangebot für 10 GEL noch verfügbar ist, kosten eine neue eSIM und eine Woche Internet zusammen 20 GEL.",
    "regular": "Pakete aus der Tarifliste (30 Tage)",
    "regularNote": "Die Paketpreise enthalten keine Aktivierung einer neuen eSIM. Prüfen Sie immer das aktuelle Angebot und die Bedingungen des Anbieters.",
    "unlimited": "Cocktail 60: unbegrenztes Internet sowie im Paket enthaltene Inlandsgespräche und SMS",
    "apps": "Drei nützliche Apps",
    "magti": "eSIM kaufen, Guthaben aufladen, Kontostand prüfen und Pakete auswählen. Bei Problemen das Portal nutzen oder im Magti-Shop nachfragen.",
    "bolt": "Bestellen Sie Fahrten in Kutaisi und Batumi. Fügen Sie unter Zahlung eine Karte hinzu, auch Revolut, falls vorhanden, und wählen Sie sie vor der Bestellung.",
    "revolut": "Optional mit Revolut-Karte bezahlen. Wählen Sie die Belastung in GEL, nicht in der Kartenwährung. Automatische Umrechnung; prüfen Sie Kurs, Limits und mögliche Gebühren Ihres Tarifs.",
    "dayUnit": "1 Tag",
    "weekUnit": "7 Tage",
    "monthUnit": "30 Tage",
    "official": "Offizielle Informationen",
    "tariffs": "Magti-Tarife",
    "conditions": "Aktionsbedingungen",
    "allConditions": "Bedingungen Alles unbegrenzt",
    "airport": "FAQ Flughafen Kutaisi",
    "offices": "Magti-Standorte und Abdeckung",
    "esim": "eSIM-Anleitung",
    "esimPrice": "eSIM-Preis",
    "payment": "Bolt-Zahlung ändern",
    "fees": "Revolut-Gebühren",
    "gel": "Zahlung in GEL",
    "checked": "Geprüft",
    "download": "App herunterladen",
    "web": "MyMagti-Portal"
  },
  fr: {"title": "Internet mobile et applications en Géorgie", "intro": "Connectez-vous dès l’arrivée, commandez un trajet et payez en laris. Nous recommandons Magti comme solution pratique ; la couverture et les promotions dépendent du lieu et des offres en vigueur.", "setup": "eSIM Magti – après l’arrivée à Koutaïssi", "plans": "Forfaits internet Magti", "weekly": "Internet illimité – semaine", "month": "Internet illimité – mois", "day": "Internet illimité – journée", "everything": "Tout illimité – semaine (10 Go à plein débit, puis jusqu’à 5 Mbit/s)", "promo": "Promotions à reconfirmer", "promoNote": "Le tarif officiel affiche encore ces prix, mais les conditions des promotions indiquent une fin au 31 décembre 2026. L’activation à partir du 1er janvier 2027 n’est pas confirmée. Vérifiez la disponibilité et le prix dans MyMagti avant l’achat.", "promoTip": "Si l’offre hebdomadaire à 10 GEL est toujours disponible, une nouvelle eSIM et une semaine d’internet coûtent 20 GEL au total.", "regular": "Forfaits du catalogue tarifaire (30 jours)", "regularNote": "Les prix des forfaits n’incluent pas l’activation d’une nouvelle eSIM. Vérifiez toujours les offres et conditions en vigueur auprès de l’opérateur.", "unlimited": "Cocktail 60 : internet illimité et appels et SMS nationaux éligibles", "apps": "Trois applications utiles", "magti": "Achetez une eSIM, rechargez le compte, consultez votre solde et choisissez un forfait. Si l’application ne fonctionne pas, utilisez le portail ou demandez de l’aide dans une boutique Magti.", "bolt": "Commandez des trajets à Koutaïssi et Batoumi. Ajoutez une carte dans Paiement, y compris une carte Revolut si vous en possédez une ; sélectionnez-la avant la réservation.", "revolut": "Vous pouvez payer par carte Revolut. Choisissez un paiement en GEL et non dans la devise de votre carte. La conversion est automatique ; vérifiez le taux, les limites et les frais éventuels de votre formule.", "dayUnit": "1 jour", "weekUnit": "7 jours", "monthUnit": "30 jours", "official": "Informations officielles", "tariffs": "Tarifs Magti", "conditions": "Conditions des promotions", "allConditions": "Conditions Tout illimité", "airport": "FAQ de l’aéroport de Koutaïssi", "offices": "Points de vente Magti et couverture", "esim": "Instructions eSIM", "esimPrice": "Prix de l’eSIM", "payment": "Changer le mode de paiement dans Bolt", "fees": "Frais Revolut", "gel": "Paiement en GEL", "checked": "Vérifié le", "download": "Télécharger l’application", "web": "Portail MyMagti", "steps": ["Avant le départ, vérifiez que votre téléphone prend en charge les eSIM et n’est pas verrouillé par un opérateur. Installez MyMagti et préparez votre passeport.", "Après avoir récupéré vos bagages, trouvez le comptoir Magti dans le hall des arrivées. Demandez un nouveau numéro eSIM (activation : 10 GEL) et vérifiez la disponibilité du service ainsi que le prix du forfait ; le comptoir de l’aéroport propose des services limités.", "Connectez-vous brièvement au Wi-Fi de l’aéroport ou à celui indiqué par le personnel. Dans les réglages du réseau mobile, ajoutez une eSIM et scannez le code QR Magti (ou utilisez « Activate » dans MyMagti). Ne partagez pas le code QR.", "Sélectionnez Magti pour les données mobiles, désactivez l’itinérance des données et la bascule automatique des données vers votre SIM habituelle. Connectez-vous à MyMagti, rechargez le compte et activez un forfait.", "Vérifiez que le forfait est actif : désactivez le Wi-Fi et ouvrez une page web. Si le comptoir de l’aéroport ne propose pas l’eSIM, utilisez MyMagti ou une boutique Magti ; l’enregistrement peut nécessiter une vérification d’identité."]},
  ja: {"title": "ジョージアのモバイルインターネットとアプリ", "intro": "到着後すぐネットにつなぎ、配車を手配し、ラリで支払いましょう。Magtiは便利な選択肢としておすすめします。通信エリアやキャンペーンは場所・現在の提供状況によって異なります。", "setup": "Magti eSIM – クタイシ到着後", "plans": "Magtiのインターネットパッケージ", "weekly": "データ無制限・1週間", "month": "データ無制限・1か月", "day": "データ無制限・1日", "everything": "すべて無制限・1週間（10 GBまで通常速度、以降最大5 Mbps）", "promo": "要再確認のキャンペーン", "promoNote": "公式料金表にはこれらの料金が掲載されていますが、キャンペーン規約では2026年12月31日までとなっています。2027年1月1日以降に有効化できるかは未確認です。購入前にMyMagtiで提供状況と料金を確認してください。", "promoTip": "10 GELの週間キャンペーンが継続している場合、新規eSIMと1週間のデータ通信の合計は20 GELです。", "regular": "料金表掲載のパッケージ（30日間）", "regularNote": "パッケージ料金には新規eSIMの開通手数料は含まれません。必ず通信事業者の最新の提供内容と条件を確認してください。", "unlimited": "Cocktail 60：データ無制限、対象の国内通話・SMS", "apps": "便利な3つのアプリ", "magti": "eSIMを購入し、チャージ、残高確認、パッケージ選択ができます。アプリが動作しない場合は、ポータルを利用するかMagti店舗で相談してください。", "bolt": "クタイシやバトゥミで配車を依頼できます。「支払い」でカードを登録（お持ちならRevolutカードも可）し、配車の前に選択してください。", "revolut": "Revolutカードで支払うこともできます。カードの通貨ではなくGELでの請求を選択してください。換算は自動で行われます。ご利用プランのレート、上限、手数料を確認してください。", "dayUnit": "1日", "weekUnit": "7日", "monthUnit": "30日", "official": "公式情報", "tariffs": "Magti料金表", "conditions": "キャンペーン規約", "allConditions": "すべて無制限の規約", "airport": "クタイシ空港のFAQ", "offices": "Magti店舗と通信エリア", "esim": "eSIMの設定方法", "esimPrice": "eSIMの価格", "payment": "Boltの支払い方法変更", "fees": "Revolutの手数料", "gel": "GELでの支払い", "checked": "確認日", "download": "アプリを入手", "web": "MyMagtiポータル", "steps": ["出発前に端末がeSIM対応でSIMロック解除済みか確認してください。MyMagtiをインストールし、パスポートを用意します。", "荷物を受け取ったら、到着ロビーのMagtiカウンターを探してください。新規eSIM番号（開通手数料10 GEL）を希望し、提供状況とパッケージの料金を確認します。空港カウンターではサービスが限定されています。", "空港Wi-Fiまたはスタッフの案内するWi-Fiに一時的に接続します。モバイル通信設定からeSIMを追加し、MagtiのQRコードを読み取るか、MyMagtiの「Activate」を使用してください。QRコードは共有しないでください。", "モバイルデータ通信にMagtiを選択し、データローミングと普段のSIMへの自動データ切り替えをオフにします。MyMagtiにログインし、チャージしてパッケージを有効化します。", "Wi-Fiをオフにしてウェブページを開き、パッケージが有効か確認してください。空港カウンターでeSIMを提供できない場合、MyMagtiまたはMagti店舗を利用します。登録時に本人確認が必要な場合があります。"]},
  zh: {"title": "格鲁吉亚移动网络及应用", "intro": "抵达后即可联网、叫车并使用格鲁吉亚拉里付款。我们推荐 Magti 作为实用选择；覆盖范围和优惠取决于地点及当前服务。", "setup": "Magti eSIM – 抵达库塔伊西后", "plans": "Magti 流量套餐", "weekly": "不限流量 – 一周", "month": "不限流量 – 一个月", "day": "不限流量 – 一天", "everything": "全无限套餐 – 一周（10 GB 全速，之后最高5 Mbps）", "promo": "需再次确认的优惠", "promoNote": "官方价目表仍显示这些价格，但优惠条款注明于2026年12月31日结束。2027年1月1日起能否激活尚未确认。购买前请在 MyMagti 查询可用情况和价格。", "promoTip": "如果10 GEL 的周套餐仍可购买，新 eSIM 加一周流量合计20 GEL。", "regular": "价目表中的套餐（30天）", "regularNote": "套餐价格不包括新 eSIM 的激活费。请始终向运营商确认当前服务及条款。", "unlimited": "Cocktail 60：不限流量，另含符合条件的本地通话及短信", "apps": "三款实用应用", "magti": "购买 eSIM、充值、查询余额并选择套餐。若应用无法使用，可通过网站或向 Magti 门店咨询。", "bolt": "在库塔伊西和巴统叫车。在支付选项中添加银行卡（如有 Revolut 卡也可添加），下单前选择该卡。", "revolut": "可选择使用 Revolut 卡付款。请选择以 GEL 而非卡片币种结算。换汇自动进行，请核实您套餐的汇率、限额及可能的手续费。", "dayUnit": "1天", "weekUnit": "7天", "monthUnit": "30天", "official": "官方信息", "tariffs": "Magti 资费", "conditions": "优惠条款", "allConditions": "全无限套餐条款", "airport": "库塔伊西机场常见问题", "offices": "Magti 门店和覆盖范围", "esim": "eSIM 操作指南", "esimPrice": "eSIM 价格", "payment": "更改 Bolt 支付方式", "fees": "Revolut 费用", "gel": "以 GEL 付款", "checked": "核实日期", "download": "下载应用", "web": "MyMagti 网站", "steps": ["出行前确认手机支持 eSIM 且没有运营商锁定。安装 MyMagti，并准备好护照。", "领取行李后，在到达大厅找到 Magti 柜台。申请新的 eSIM 号码（激活费10 GEL），确认服务是否可用及套餐价格；机场柜台提供的服务有限。", "短暂连接机场 Wi-Fi 或工作人员提供的 Wi-Fi。在移动网络设置中添加 eSIM，并扫描 Magti 提供的二维码（或使用 MyMagti 中的 Activate）。请勿分享二维码。", "选择 Magti 作为移动数据卡，关闭数据漫游以及自动切换至原 SIM 卡的数据功能。登录 MyMagti，充值并激活套餐。", "关闭 Wi-Fi 并打开网页，确认套餐已激活。若机场柜台无法提供 eSIM，可使用 MyMagti 或前往 Magti 门店；注册可能需要身份核验。"]},
  nb: {"title": "Mobilt internett og apper i Georgia", "intro": "Kom på nett straks du lander, bestill transport og betal i lari. Vi anbefaler Magti som et praktisk alternativ; dekning og tilbud avhenger av sted og gjeldende kampanjer.", "setup": "Magti eSIM – etter ankomst i Kutaisi", "plans": "Magti internettpakker", "weekly": "Ubegrenset internett – uke", "month": "Ubegrenset internett – måned", "day": "Ubegrenset internett – dag", "everything": "Alt ubegrenset – uke (10 GB med full hastighet, deretter opptil 5 Mbit/s)", "promo": "Kampanjer som må bekreftes på nytt", "promoNote": "Den offisielle prislisten viser fortsatt disse prisene, men kampanjevilkårene oppgir sluttdato 31. desember 2026. Aktivering fra 1. januar 2027 er ikke bekreftet. Sjekk tilgjengelighet og pris i MyMagti før kjøp.", "promoTip": "Hvis ukestilbudet på 10 GEL fortsatt er tilgjengelig, koster et nytt eSIM og én uke med internett totalt 20 GEL.", "regular": "Pakker i den ordinære prislisten (30 dager)", "regularNote": "Pakkeprisene inkluderer ikke aktivering av nytt eSIM. Sjekk alltid gjeldende tilbud og vilkår hos operatøren.", "unlimited": "Cocktail 60: ubegrenset internett og inkluderte nasjonale samtaler og SMS", "apps": "Tre nyttige apper", "magti": "Kjøp eSIM, fyll på saldoen, sjekk saldo og velg pakke. Hvis appen ikke fungerer, bruk nettportalen eller få hjelp i en Magti-butikk.", "bolt": "Bestill transport i Kutaisi og Batumi. Legg til et kort under Betaling, også Revolut-kort hvis du har et, og velg det før bestilling.", "revolut": "Du kan betale med Revolut-kort. Velg betaling i GEL i stedet for kortets valuta. Vekslingen skjer automatisk; sjekk kurs, grenser og eventuelle gebyrer i abonnementet ditt.", "dayUnit": "1 dag", "weekUnit": "7 dager", "monthUnit": "30 dager", "official": "Offisiell informasjon", "tariffs": "Magti-priser", "conditions": "Kampanjevilkår", "allConditions": "Vilkår for Alt ubegrenset", "airport": "Vanlige spørsmål om Kutaisi lufthavn", "offices": "Magti-butikker og dekning", "esim": "eSIM-veiledning", "esimPrice": "eSIM-pris", "payment": "Bytt betalingsmåte i Bolt", "fees": "Revolut-gebyrer", "gel": "Betaling i GEL", "checked": "Kontrollert", "download": "Last ned appen", "web": "MyMagti-nettportal", "steps": ["Sjekk før avreise at telefonen støtter eSIM og ikke er operatørlåst. Installer MyMagti og ha passet klart.", "Etter at du har hentet bagasjen, finn Magti-skranken i ankomsthallen. Be om et nytt eSIM-nummer (aktivering: 10 GEL) og sjekk tilgjengelighet og pakkepris; flyplassens skranke tilbyr et begrenset utvalg av tjenester.", "Koble deg kort til flyplassens Wi-Fi eller nettverket personalet anbefaler. Legg til eSIM i mobilnettinnstillingene og skann QR-koden fra Magti (eller bruk «Activate» i MyMagti). Ikke del QR-koden.", "Velg Magti for mobildata, slå av dataroaming og automatisk bytte av mobildata til ditt vanlige SIM-kort. Logg på MyMagti, fyll på saldoen og aktiver en pakke.", "Kontroller at pakken er aktiv: slå av Wi-Fi og åpne en nettside. Hvis flyplassens skranke ikke tilbyr eSIM, bruk MyMagti eller besøk en Magti-butikk; registrering kan kreve identitetskontroll."]},
};

// Localized alternative text and disclosure for the AI-generated travel illustration.
export const mobileTravelArt: Record<Locale, { alt: string; caption: string }> = {
  "pl": {
    "alt": "Uśmiechnięta podróżna z telefonem i walizką na tle lotniska i panoramy inspirowanej Batumi oraz górami Kaukazu",
    "caption": "Ilustracja AI inspirowana Gruzją – nie jest zdjęciem rzeczywistego lotniska."
  },
  "en": {
    "alt": "Smiling traveller with a phone and suitcase at an airport with a view inspired by Batumi and the Caucasus Mountains",
    "caption": "AI illustration inspired by Georgia – not a photograph of an actual airport."
  },
  "ru": {
    "alt": "Улыбающаяся путешественница с телефоном и чемоданом в аэропорту на фоне пейзажа, вдохновлённого Батуми и Кавказскими горами",
    "caption": "Иллюстрация ИИ, вдохновлённая Грузией, – не фотография реального аэропорта."
  },
  "uk": {
    "alt": "Усміхнена мандрівниця з телефоном і валізою в аеропорту на тлі краєвиду, натхненого Батумі та Кавказькими горами",
    "caption": "Ілюстрація ШІ, натхнена Грузією, – не фотографія реального аеропорту."
  },
  "ka": {
    "alt": "მომღიმარი მოგზაური ტელეფონითა და ჩემოდნით აეროპორტში, ბათუმითა და კავკასიონის მთებით შთაგონებული ხედის ფონზე",
    "caption": "საქართველოთი შთაგონებული AI ილუსტრაცია — არა რეალური აეროპორტის ფოტო."
  },
  "es": {
    "alt": "Viajera sonriente con móvil y maleta en un aeropuerto, ante un paisaje inspirado en Batumi y las montañas del Cáucaso",
    "caption": "Ilustración de IA inspirada en Georgia; no es una fotografía de un aeropuerto real."
  },
  "tr": {
    "alt": "Havalimanında telefon ve valiz ile Batum ve Kafkas Dağları’ndan esinlenen manzara önünde gülümseyen gezgin",
    "caption": "Gürcistan’dan esinlenen yapay zekâ görseli; gerçek bir havalimanı fotoğrafı değildir."
  },
  "ar": {
    "alt": "مسافرة مبتسمة تحمل هاتفًا ومعها حقيبة سفر في مطار أمام منظر مستوحى من باتومي وجبال القوقاز",
    "caption": "رسم بالذكاء الاصطناعي مستوحى من جورجيا، وليس صورة لمطار حقيقي."
  },
  "he": {
    "alt": "מטיילת מחייכת עם טלפון ומזוודה בשדה תעופה על רקע נוף בהשראת בטומי והרי הקווקז",
    "caption": "איור AI בהשראת גאורגיה – לא צילום של שדה תעופה אמיתי."
  },
  "de": {
    "alt": "Lächelnde Reisende mit Smartphone und Koffer am Flughafen vor einer von Batumi und dem Kaukasus inspirierten Aussicht",
    "caption": "KI-Illustration, inspiriert von Georgien – kein Foto eines tatsächlichen Flughafens."
  },
  fr: {"alt": "Voyageuse souriante avec téléphone et valise dans un aéroport, sur fond de paysage inspiré de Batoumi et du Caucase", "caption": "Illustration IA inspirée de la Géorgie – ce n’est pas la photo d’un véritable aéroport."},
  ja: {"alt": "電話とスーツケースを手に笑顔の旅行者。空港とバトゥミ、コーカサス山脈をモチーフにした景色", "caption": "ジョージアをモチーフにしたAIイラスト。実際の空港の写真ではありません。"},
  zh: {"alt": "微笑的旅行者带着手机和行李箱，背景是以巴统和高加索山脉为灵感的机场景观", "caption": "以格鲁吉亚为灵感的 AI 插图，并非真实机场的照片。"},
  nb: {"alt": "Smilende reisende med telefon og koffert på en flyplass med et landskap inspirert av Batumi og Kaukasus i bakgrunnen", "caption": "KI-illustrasjon inspirert av Georgia – ikke et foto av en virkelig flyplass."},
};
