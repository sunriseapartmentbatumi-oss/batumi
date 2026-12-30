import type { Locale } from "./languages";
import type { Condition } from "./weather-art";
import type { MealPeriod } from "./batumi-time";

// Każdy wiersz ma wszystkie języki w kolejności PL, EN, RU, UK, KA, ES, TR, AR, HE, DE.
type Row = readonly [string,string,string,string,string,string,string,string,string,string];
const index: Record<Locale, number> = {pl:0,en:1,ru:2,uk:3,ka:4,es:5,tr:6,ar:7,he:8,de:9};
export function localized(row: Row, locale: Locale): string {return row[index[locale]];}
const copy = {
  now:["Batumi teraz","Batumi right now","Батуми сейчас","Батумі зараз","ბათუმი ახლა","Batumi ahora","Şu anda Batum","باتومي الآن","בטומי עכשיו","Batumi jetzt"],
  time:["Czas w Batumi","Time in Batumi","Время в Батуми","Час у Батумі","ბათუმის დრო","Hora en Batumi","Batum'da saat","الوقت في باتومي","השעה בבטומי","Uhrzeit in Batumi"],
  dateLoading:["Wczytywanie daty…","Loading date…","Загрузка даты…","Завантаження дати…","თარიღი იტვირთება…","Cargando fecha…","Tarih yükleniyor…","جارٍ تحميل التاريخ…","תאריך נטען…","Datum wird geladen…"],
  localTime:["Gruzja · czas lokalny (UTC+4)","Georgia · local time (UTC+4)","Грузия · местное время (UTC+4)","Грузія · місцевий час (UTC+4)","საქართველო · ადგილობრივი დრო (UTC+4)","Georgia · hora local (UTC+4)","Gürcistan · yerel saat (UTC+4)","جورجيا · التوقيت المحلي (UTC+4)","גאורגיה · שעון מקומי (UTC+4)","Georgien · Ortszeit (UTC+4)"],
  moon:["Faza Księżyca","Moon phase","Фаза Луны","Фаза Місяця","მთვარის ფაზა","Fase lunar","Ay evresi","طور القمر","מופע הירח","Mondphase"],
  lit:["oświetlenia","illuminated","освещено","освітлено","განათებულია","iluminado","aydınlık","مضاء","מואר","beleuchtet"],
  illustration:["Ilustracja AI","AI illustration","Иллюстрация ИИ","Ілюстрація ШІ","AI ილუსტრაცია","Ilustración de IA","Yapay zekâ görseli","رسم بالذكاء الاصطناعي","איור בינה מלאכותית","KI-Illustration"],
  weather:["Pogoda w Batumi","Weather in Batumi","Погода в Батуми","Погода в Батумі","ამინდი ბათუმში","El tiempo en Batumi","Batum'da hava durumu","الطقس في باتومي","מזג האוויר בבטומי","Wetter in Batumi"],
  forecast:["Prognoza pogody na 3 dni","Three-day weather forecast","Прогноз погоды на три дня","Прогноз погоди на три дні","სამი დღის ამინდის პროგნოზი","Previsión meteorológica de tres días","Üç günlük hava tahmini","توقعات الطقس لثلاثة أيام","תחזית מזג האוויר לשלושה ימים","Drei-Tage-Wettervorhersage"],
  nextDays:["Najbliższe 3 dni","Next 3 days","Ближайшие 3 дня","Наступні 3 дні","მომდევნო 3 დღე","Próximos 3 días","Önümüzdeki 3 gün","الأيام الثلاثة المقبلة","שלושת הימים הבאים","Nächste 3 Tage"],
  forecastLoading:["Wczytywanie prognozy…","Loading forecast…","Загрузка прогноза…","Завантаження прогнозу…","პროგნოზი იტვირთება…","Cargando previsión…","Tahmin yükleniyor…","جارٍ تحميل التوقعات…","תחזית נטענת…","Vorhersage wird geladen…"],
  tomorrow:["Jutro","Tomorrow","Завтра","Завтра","ხვალ","Mañana","Yarın","غداً","מחר","Morgen"],
  low:["Min.","Low","Мин.","Мін.","მინ.","Mín.","En düşük","الأدنى","מינ׳","Min."],
  high:["Maks.","High","Макс.","Макс.","მაქს.","Máx.","En yüksek","الأعلى","מקס׳","Max."],
  unavailable:["Niedostępna","Unavailable","Недоступно","Недоступно","მიუწვდომელია","No disponible","Kullanılamıyor","غير متاح","לא זמין","Nicht verfügbar"],
  noData:["Brak danych","No data","Нет данных","Немає даних","მონაცემები არ არის","Sin datos","Veri yok","لا توجد بيانات","אין נתונים","Keine Daten"],
  loading:["Wczytywanie…","Loading…","Загрузка…","Завантаження…","იტვირთება…","Cargando…","Yükleniyor…","جارٍ التحميل…","נטען…","Wird geladen…"],
  sampleNote:["Temperatury: zakres z próbek prognozy (°C).","Temperatures: range of forecast samples (°C).","Температура: диапазон значений прогноза (°C).","Температури: діапазон значень прогнозу (°C).","ტემპერატურა: პროგნოზის მონაცემთა დიაპაზონი (°C).","Temperaturas: intervalo de las muestras de previsión (°C).","Sıcaklıklar: tahmin örneklerinin aralığı (°C).","درجات الحرارة: نطاق عينات التوقعات (°C).","טמפרטורות: טווח דגימות התחזית (°C).","Temperaturen: Spanne der Vorhersagewerte (°C)."],
  pauseWeather:["Wstrzymaj animację pogody","Pause weather animation","Остановить анимацию погоды","Призупинити анімацію погоди","ამინდის ანიმაციის შეჩერება","Pausar animación meteorológica","Hava animasyonunu duraklat","إيقاف حركة الطقس مؤقتاً","השהיית הנפשת מזג האוויר","Wetteranimation pausieren"],
  playWeather:["Włącz animację pogody","Play weather animation","Включить анимацию погоды","Увімкнути анімацію погоди","ამინდის ანიმაციის ჩართვა","Reproducir animación meteorológica","Hava animasyonunu başlat","تشغيل حركة الطقس","הפעלת הנפשת מזג האוויר","Wetteranimation starten"],
  gale:["Wiatr sztormowy","Gale-force wind","Штормовой ветер","Штормовий вітер","შტორმული ქარი","Viento de temporal","Fırtına şiddetinde rüzgâr","رياح عاصفة","רוח סערה","Sturmwind"],
  wind:["Wiatr","Wind","Ветер","Вітер","ქარი","Viento","Rüzgâr","الرياح","רוח","Wind"],
  calm:["Cisza","Calm","Штиль","Штиль","უქარობა","Calma","Rüzgârsız","هدوء الرياح","רגיעה","Windstille"],
  windFrom:["Z {direction}","From {direction}","С направления {direction}","З напрямку {direction}","მიმართულება საიდან: {direction}","Desde {direction}","{direction} yönünden","من اتجاه {direction}","מכיוון {direction}","Aus {direction}"],
  directionUnavailable:["Kierunek niedostępny","Direction unavailable","Направление недоступно","Напрямок недоступний","მიმართულება მიუწვდომელია","Dirección no disponible","Yön bilgisi yok","الاتجاه غير متاح","כיוון לא זמין","Richtung nicht verfügbar"],
  dataFor:["Dane na","Data for","Данные на","Дані на","მონაცემები","Datos del","Veri zamanı","البيانات في","נתונים ל־","Daten vom"],
  refreshUnavailable:[" · odświeżenie niedostępne"," · refresh unavailable"," · обновление недоступно"," · оновлення недоступне"," · განახლება მიუწვდომელია"," · actualización no disponible"," · güncelleme yok"," · التحديث غير متاح"," · עדכון לא זמין"," · Aktualisierung nicht verfügbar"],
  weatherUnavailable:["Pogoda chwilowo niedostępna.","Weather temporarily unavailable.","Погода временно недоступна.","Погода тимчасово недоступна.","ამინდის მონაცემები დროებით მიუწვდომელია.","El tiempo no está disponible temporalmente.","Hava durumu geçici olarak kullanılamıyor.","الطقس غير متاح مؤقتاً.","מזג האוויר אינו זמין זמנית.","Wetter vorübergehend nicht verfügbar."],
  weatherLoading:["Wczytywanie pogody…","Loading weather…","Загрузка погоды…","Завантаження погоди…","ამინდი იტვირთება…","Cargando el tiempo…","Hava durumu yükleniyor…","جارٍ تحميل الطقس…","מזג האוויר נטען…","Wetter wird geladen…"],
  model:["Prognoza modelowa · odświeżanie co 15 min","Model forecast · refresh every 15 min","Модельный прогноз · обновление каждые 15 мин","Модельний прогноз · оновлення кожні 15 хв","მოდელური პროგნოზი · განახლება ყოველ 15 წუთში","Previsión de modelo · actualización cada 15 min","Model tahmini · 15 dakikada bir güncellenir","توقعات نموذجية · تحديث كل 15 دقيقة","תחזית מודל · עדכון כל 15 דקות","Modellvorhersage · Aktualisierung alle 15 Min."],
  artCredit:["Tła ilustracyjne AI","AI illustrations","Иллюстрации ИИ","Ілюстрації ШІ","AI ილუსტრაციები","Ilustraciones de IA","Yapay zekâ görselleri","رسومات بالذكاء الاصطناعي","איורי בינה מלאכותית","KI-Illustrationen"],
  earthCredit:["Zdjęcia Ziemi:","Earth imagery:","Изображение Земли:","Зображення Землі:","დედამიწის გამოსახულება:","Imágenes de la Tierra:","Dünya görüntüleri:","صور الأرض:","תמונות כדור הארץ:","Erdaufnahmen:"],
  pauseEarth:["Wstrzymaj obrót Ziemi","Pause Earth rotation","Остановить вращение Земли","Призупинити обертання Землі","დედამიწის ბრუნვის შეჩერება","Pausar rotación de la Tierra","Dünya'nın dönüşünü duraklat","إيقاف دوران الأرض مؤقتاً","השהיית סיבוב כדור הארץ","Erddrehung pausieren"],
  playEarth:["Włącz obrót Ziemi","Start Earth rotation","Запустить вращение Земли","Увімкнути обертання Землі","დედამიწის ბრუნვის დაწყება","Iniciar rotación de la Tierra","Dünya'nın dönüşünü başlat","بدء دوران الأرض","הפעלת סיבוב כדור הארץ","Erddrehung starten"],
  pausePlan:["Wstrzymaj obrót apartamentu","Pause apartment rotation","Остановить вращение апартамента","Призупинити обертання апартаментів","აპარტამენტის ბრუნვის შეჩერება","Pausar el giro del apartamento","Dairenin dönüşünü duraklat","إيقاف دوران الشقة مؤقتاً","השהיית סיבוב הדירה","Apartmentdrehung pausieren"],
  playPlan:["Włącz obrót apartamentu","Start apartment rotation","Запустить вращение апартамента","Увімкнути обертання апартаментів","აპარტამენტის ბრუნვის დაწყება","Iniciar el giro del apartamento","Dairenin dönüşünü başlat","بدء دوران الشقة","הפעלת סיבוב הדירה","Apartmentdrehung starten"],
  openTour:["Zobacz apartament od środka","Take a look inside the apartment","Загляните в апартамент","Зазирніть в апартаменти","დაათვალიერეთ აპარტამენტი შიგნიდან","Descubre el interior del apartamento","Dairenin içini keşfedin","شاهد الشقة من الداخل","הציצו אל פנים הדירה","Werfen Sie einen Blick ins Apartment"],
  tourTitle:["Spacer fotograficzny po apartamencie","Apartment photo walkthrough","Фототур по апартаменту","Фототур апартаментами","აპარტამენტის ფოტოტური","Recorrido fotográfico por el apartamento","Daire fotoğraf turu","جولة مصورة في الشقة","סיור מצולם בדירה","Fotorundgang durchs Apartment"],
  closeTour:["Zamknij spacer","Close the tour","Закрыть тур","Закрити тур","ტურის დახურვა","Cerrar recorrido","Turu kapat","إغلاق الجولة","סגירת הסיור","Rundgang schließen"],
  heroAbout:["O apartamencie","About the apartment","Об апартаменте","Про апартаменти","აპარტამენტის შესახებ","Sobre el apartamento","Daire hakkında","عن الشقة","על הדירה","Über das Apartment"],
  heroFuture:["Ilustracja AI · artystyczna wizja przyszłości Batumi","AI illustration · artistic vision of future Batumi","Иллюстрация ИИ · художественное видение будущего Батуми","Ілюстрація ШІ · художнє бачення майбутнього Батумі","AI ილუსტრაცია · მომავალი ბათუმის მხატვრული ხედვა","Ilustración de IA · visión artística del futuro de Batumi","Yapay zekâ görseli · gelecekteki Batum'un sanatsal tasviri","رسم بالذكاء الاصطناعي · تصور فني لمستقبل باتومي","איור בינה מלאכותית · חזון אמנותי של בטומי העתידית","KI-Illustration · künstlerische Zukunftsvision von Batumi"],
  heroOther:["Ilustracje AI Batumi · to nie widok z apartamentu","AI illustrations of Batumi · not views from the apartment","Иллюстрации ИИ Батуми · не вид из апартамента","Ілюстрації ШІ Батумі · не краєвид з апартаментів","ბათუმის AI ილუსტრაციები · არა ხედი აპარტამენტიდან","Ilustraciones de IA de Batumi · no son vistas desde el apartamento","Batum yapay zekâ görselleri · daireden manzara değildir","رسومات باتومي بالذكاء الاصطناعي · ليست إطلالات من الشقة","איורי בטומי בבינה מלאכותית · אינם נופים מן הדירה","KI-Illustrationen von Batumi · keine Aussicht vom Apartment"],
  heroCredit:["Artystyczne ilustracje AI inspirowane Batumi — nie fotografie dokumentalne","Artistic AI illustrations inspired by Batumi — not documentary photographs","Художественные иллюстрации ИИ, вдохновлённые Батуми, — не документальные фотографии","Художні ілюстрації ШІ, натхненні Батумі, — не документальні фотографії","ბათუმით შთაგონებული AI მხატვრული ილუსტრაციები — არა დოკუმენტური ფოტოები","Ilustraciones artísticas de IA inspiradas en Batumi — no son fotografías documentales","Batum'dan esinlenen sanatsal yapay zekâ görselleri — belgesel fotoğraflar değildir","رسومات فنية بالذكاء الاصطناعي مستوحاة من باتومي — ليست صوراً وثائقية","איורים אמנותיים בבינה מלאכותית בהשראת בטומי — אינם תצלומים תיעודיים","Künstlerische KI-Illustrationen inspiriert von Batumi — keine Dokumentarfotos"],
  heroAttribution:["Źródła ilustracji","Image credits","Источники иллюстраций","Джерела ілюстрацій","ილუსტრაციების წყაროები","Créditos de las imágenes","Görsel kaynakları","مصادر الرسومات","קרדיטים לאיורים","Bildnachweise"],
  audioOff:["Wyłącz dźwięki bulwaru","Turn off promenade sounds","Выключить звуки набережной","Вимкнути звуки набережної","ბულვარის ხმების გამორთვა","Desactivar sonidos del paseo marítimo","Sahil yürüyüş yolunun seslerini kapat","إيقاف أصوات الممشى البحري","כיבוי צלילי הטיילת","Promenadengeräusche ausschalten"],
  audioOn:["Włącz dźwięki bulwaru","Play promenade sounds","Включить звуки набережной","Увімкнути звуки набережної","ბულვარის ხმების ჩართვა","Reproducir sonidos del paseo marítimo","Sahil yürüyüş yolunun seslerini başlat","تشغيل أصوات الممشى البحري","הפעלת צלילי הטיילת","Promenadengeräusche einschalten"],
  audioUnavailable:["Dźwięki bulwaru są chwilowo niedostępne.","The promenade audio is unavailable.","Аудио набережной недоступно.","Звуки набережної тимчасово недоступні.","ბულვარის ხმები დროებით მიუწვდომელია.","Los sonidos del paseo marítimo no están disponibles.","Sahil yürüyüş yolu sesleri geçici olarak kullanılamıyor.","أصوات الممشى البحري غير متاحة مؤقتاً.","צלילי הטיילת אינם זמינים.","Die Promenadengeräusche sind vorübergehend nicht verfügbar."],
} satisfies Record<string,Row>;
export const visualText = (locale:Locale, key:keyof typeof copy) => localized(copy[key],locale);
const moonNames = [
 ["Nów","New moon","Новолуние","Молодик","ახალმთვარეობა","Luna nueva","Yeni ay","المحاق","מולד הירח","Neumond"],
 ["Przybywający sierp","Waxing crescent","Растущий серп","Зростаючий серп","მზარდი ნამგალი","Luna creciente","Büyüyen hilal","الهلال المتزايد","סהר מתמלא","Zunehmende Sichel"],
 ["Pierwsza kwadra","First quarter","Первая четверть","Перша чверть","პირველი მეოთხედი","Cuarto creciente","İlk dördün","التربيع الأول","רבע ראשון","Erstes Viertel"],
 ["Przybywający garb","Waxing gibbous","Растущая Луна","Зростаючий Місяць","მზარდი მთვარე","Gibosa creciente","Büyüyen şişkin ay","الأحدب المتزايد","ירח מתמלא","Zunehmender Mond"],
 ["Pełnia","Full moon","Полнолуние","Повня","სავსე მთვარე","Luna llena","Dolunay","البدر","ירח מלא","Vollmond"],
 ["Ubywający garb","Waning gibbous","Убывающая Луна","Спадний Місяць","კლებადი მთვარე","Gibosa menguante","Küçülen şişkin ay","الأحدب المتناقص","ירח מתמעט","Abnehmender Mond"],
 ["Ostatnia kwadra","Last quarter","Последняя четверть","Остання чверть","ბოლო მეოთხედი","Cuarto menguante","Son dördün","التربيع الأخير","רבע אחרון","Letztes Viertel"],
 ["Ubywający sierp","Waning crescent","Убывающий серп","Спадний серп","კლებადი ნამგალი","Luna menguante","Küçülen hilal","الهلال المتناقص","סהר מתמעט","Abnehmende Sichel"]
] satisfies Row[];
export const lunarName = (locale:Locale, phaseIndex:number) => localized(moonNames[phaseIndex],locale);
const meals = {
 breakfast:["Pora na śniadanie","Breakfast time","Время завтрака","Час сніданку","საუზმის დროა","Hora de desayunar","Kahvaltı zamanı","وقت الإفطار","זמן ארוחת הבוקר","Frühstückszeit"],
 lunch:["Pora na lunch","Lunchtime","Время обеда","Час ланчу","ლანჩის დროა","Hora del almuerzo","Öğle yemeği zamanı","وقت الغداء","זמן ארוחת הצהריים","Mittagszeit"],
 afternoon:["Pora na obiad","Afternoon meal","Время полдника","Час обіду","სადილის დროა","Hora de la comida de la tarde","Öğleden sonra yemek zamanı","وقت وجبة بعد الظهر","זמן ארוחת אחר הצהריים","Zeit für die Nachmittagsmahlzeit"],
 supper:["Pora na kolację","Dinner time","Время ужина","Час вечері","ვახშმის დროა","Hora de cenar","Akşam yemeği zamanı","وقت العشاء","זמן ארוחת הערב","Abendessenszeit"],
 night:["Spokojna noc","A peaceful night","Спокойной ночи","Спокійної ночі","მშვიდი ღამე","Una noche tranquila","Huzurlu bir gece","ليلة هادئة","לילה שקט","Eine ruhige Nacht"],
} satisfies Record<MealPeriod,Row>;
export const mealName=(locale:Locale,period:MealPeriod)=>localized(meals[period],locale);
const conditions={
 clear:["Bezchmurnie","Clear sky","Ясно","Ясно","მოწმენდილი ცა","Cielo despejado","Açık gökyüzü","سماء صافية","שמיים בהירים","Klarer Himmel"],
 fair:["Przeważnie pogodnie","Mostly clear","Преимущественно ясно","Переважно ясно","უმეტესად მოწმენდილი","Mayormente despejado","Çoğunlukla açık","صافٍ غالباً","בהיר ברובו","Überwiegend klar"],
 partly:["Częściowe zachmurzenie","Partly cloudy","Переменная облачность","Мінлива хмарність","ნაწილობრივ ღრუბლიანი","Parcialmente nublado","Parçalı bulutlu","غائم جزئياً","מעונן חלקית","Teilweise bewölkt"],
 cloudy:["Zachmurzenie","Cloudy","Облачно","Хмарно","ღრუბლიანი","Nublado","Bulutlu","غائم","מעונן","Bewölkt"],
 fog:["Mgła","Fog","Туман","Туман","ნისლი","Niebla","Sis","ضباب","ערפל","Nebel"],
 drizzle:["Mżawka","Drizzle","Морось","Мряка","ჟინჟღლი","Llovizna","Çiseleme","رذاذ","טפטוף","Nieselregen"],
 freezing:["Marznące opady","Freezing precipitation","Замерзающие осадки","Мерзлі опади","გაყინვადი ნალექი","Precipitación engelante","Donan yağış","هطول متجمد","משקעים קופאים","Gefrierender Niederschlag"],
 rain:["Deszcz","Rain","Дождь","Дощ","წვიმა","Lluvia","Yağmur","مطر","גשם","Regen"],
 snow:["Śnieg","Snow","Снег","Сніг","თოვლი","Nieve","Kar","ثلج","שלג","Schnee"],
 sleet:["Deszcz ze śniegiem","Sleet","Дождь со снегом","Дощ зі снігом","თოვლჭყაპი","Aguanieve","Karla karışık yağmur","مطر ممزوج بالثلج","גשם מעורב בשלג","Schneeregen"],
 thunder:["Burza","Thunderstorm","Гроза","Гроза","ჭექა-ქუხილი","Tormenta eléctrica","Gök gürültülü fırtına","عاصفة رعدية","סופת רעמים","Gewitter"],
 unknown:["Aktualne warunki","Current conditions","Текущие условия","Поточні умови","მიმდინარე პირობები","Condiciones actuales","Mevcut koşullar","الظروف الحالية","תנאים נוכחיים","Aktuelle Bedingungen"],
} satisfies Record<Condition,Row>;
const forecasts={
 clear:["Słonecznie","Sunny","Солнечно","Сонячно","მზიანი","Soleado","Güneşli","مشمس","שמשי","Sonnig"],
 fair:conditions.fair,partly:conditions.partly,cloudy:conditions.cloudy,fog:conditions.fog,
 drizzle:["Możliwa mżawka","Possible drizzle","Возможна морось","Можлива мряка","შესაძლო ჟინჟღლი","Posible llovizna","Çiseleme olası","احتمال رذاذ","ייתכן טפטוף","Möglicher Nieselregen"],
 freezing:["Możliwe marznące opady","Possible freezing rain","Возможны замерзающие осадки","Можливі мерзлі опади","შესაძლო გაყინვადი ნალექი","Posible lluvia engelante","Donan yağış olası","احتمال هطول متجمد","ייתכנו משקעים קופאים","Möglicher gefrierender Regen"],
 rain:["Możliwy deszcz","Possible rain","Возможен дождь","Можливий дощ","შესაძლო წვიმა","Posible lluvia","Yağmur olası","احتمال هطول أمطار","ייתכן גשם","Möglicher Regen"],
 snow:["Możliwy śnieg","Possible snow","Возможен снег","Можливий сніг","შესაძლო თოვლი","Posible nieve","Kar olası","احتمال تساقط الثلوج","ייתכן שלג","Möglicher Schnee"],
 sleet:["Możliwy deszcz ze śniegiem","Possible sleet","Возможен дождь со снегом","Можливий дощ зі снігом","შესაძლო თოვლჭყაპი","Posible aguanieve","Karla karışık yağmur olası","احتمال مطر ممزوج بالثلج","ייתכן גשם מעורב בשלג","Möglicher Schneeregen"],
 thunder:["Możliwa burza","Possible thunder","Возможна гроза","Можлива гроза","შესაძლო ჭექა-ქუხილი","Posible tormenta","Fırtına olası","احتمال عاصفة رعدية","ייתכנו רעמים","Mögliches Gewitter"],
 unknown:["Brak opisu","No description","Нет описания","Немає опису","აღწერა არ არის","Sin descripción","Açıklama yok","لا يوجد وصف","אין תיאור","Keine Beschreibung"],
} satisfies Record<Condition,Row>;
export const weatherName=(locale:Locale,condition:Condition,forecast=false)=>localized((forecast?forecasts:conditions)[condition],locale);
const cardinals=[
 ["północy","north","севера","півночі","ჩრდილოეთი","el norte","kuzey","الشمال","צפון","Norden"],
 ["północnego wschodu","northeast","северо-востока","північного сходу","ჩრდილო-აღმოსავლეთი","el noreste","kuzeydoğu","الشمال الشرقي","צפון־מזרח","Nordosten"],
 ["wschodu","east","востока","сходу","აღმოსავლეთი","el este","doğu","الشرق","מזרח","Osten"],
 ["południowego wschodu","southeast","юго-востока","південного сходу","სამხრეთ-აღმოსავლეთი","el sureste","güneydoğu","الجنوب الشرقي","דרום־מזרח","Südosten"],
 ["południa","south","юга","півдня","სამხრეთი","el sur","güney","الجنوب","דרום","Süden"],
 ["południowego zachodu","southwest","юго-запада","південного заходу","სამხრეთ-დასავლეთი","el suroeste","güneybatı","الجنوب الغربي","דרום־מערב","Südwesten"],
 ["zachodu","west","запада","заходу","დასავლეთი","el oeste","batı","الغرب","מערב","Westen"],
 ["północnego zachodu","northwest","северо-запада","північного заходу","ჩრდილო-დასავლეთი","el noroeste","kuzeybatı","الشمال الغربي","צפון־מערב","Nordwesten"]
] satisfies Row[];
export function windName(locale:Locale, direction:number) {
 return visualText(locale,"windFrom").replace("{direction}",localized(cardinals[Math.round(direction/45)%8],locale));
}
