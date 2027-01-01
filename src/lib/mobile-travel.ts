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
  }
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
  }
};
