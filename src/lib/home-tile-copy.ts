import type { Locale } from "@/lib/languages";

// Teksty sekcji poza głównym słownikiem. Każdy wiersz ma wszystkie 10 języków.
const order = ["pl", "en", "ru", "uk", "ka", "es", "tr", "ar", "he", "de"] as const;
type Ten = readonly [string, string, string, string, string, string, string, string, string, string];
const copy = {
  spaceAlt: [
    "Opracowane przez AI zdjęcie strefy dziennej i sypialnianej", "AI-enhanced photograph of the sitting and sleeping area", "Фотография гостиной и спальни, обработанная ИИ",
    "Фото вітальні та спальної зони, оброблене ШІ", "ხელოვნური ინტელექტით დამუშავებული მისაღები და საძილე სივრცის ფოტო", "Fotografía de la zona de estar y dormitorio retocada con IA", "Oturma ve uyuma alanının yapay zekâ ile düzenlenmiş fotoğrafı", "صورة لمنطقتَي الجلوس والنوم محسّنة بالذكاء الاصطناعي", "תצלום של אזור הישיבה והשינה שעובד באמצעות בינה מלאכותית", "KI-bearbeitetes Foto des Wohn- und Schlafbereichs",
  ],
  equipmentAlt: [
    "Opracowane przez AI zdjęcie aneksu kuchennego", "AI-enhanced photograph of the apartment kitchenette", "Фотография мини-кухни, обработанная ИИ",
    "Фото кухонної зони, оброблене ШІ", "ხელოვნური ინტელექტით დამუშავებული ბინის სამზარეულოს ფოტო", "Fotografía de la cocina americana del apartamento retocada con IA", "Dairenin mini mutfağının yapay zekâ ile düzenlenmiş fotoğrafı", "صورة للمطبخ الصغير في الشقة محسّنة بالذكاء الاصطناعي", "תצלום של המטבחון בדירה שעובד באמצעות בינה מלאכותית", "KI-bearbeitetes Foto der Küchenzeile im Apartment",
  ],
  includedAlt: [
    "Ilustracja świeżej pościeli, ręczników i szlafroka", "Illustration of fresh bed linen, towels and a bathrobe", "Иллюстрация свежего белья, полотенец и халата",
    "Ілюстрація свіжої постільної білизни, рушників і халата", "სუფთა თეთრეულის, პირსახოცებისა და ხალათის ილუსტრაცია", "Ilustración de ropa de cama limpia, toallas y un albornoz", "Temiz nevresim, havlular ve bornoz çizimi", "رسم توضيحي لبياضات سرير ومناشف نظيفة ورداء حمام", "איור של מצעים נקיים, מגבות וחלוק רחצה", "Illustration frischer Bettwäsche, Handtücher und eines Bademantels",
  ],
  faqAlt: [
    "Ilustracja pary planującej podróż", "Illustration of a couple planning their trip", "Иллюстрация пары, планирующей путешествие",
    "Ілюстрація пари, яка планує подорож", "წყვილის ილუსტრაცია, რომელიც მოგზაურობას გეგმავს", "Ilustración de una pareja que planifica su viaje", "Seyahat planlayan bir çiftin çizimi", "رسم توضيحي لزوجين يخططان لرحلتهما", "איור של זוג המתכנן את טיולו", "Illustration eines Paares bei der Reiseplanung",
  ],
  featureNote: [
    "Dwie pierwsze grafiki opracowano na podstawie zdjęć apartamentu z użyciem AI. Pozostałe to ilustracje AI, a nie zdjęcia apartamentu ani widoku z jego okien.",
    "The first two images are AI-enhanced apartment photos. The other images are AI illustrations, not photographs of the apartment or its view.",
    "Первые два изображения — фотографии апартамента, обработанные ИИ. Остальные — иллюстрации ИИ, а не фотографии апартамента или вида из него.",
    "Перші два зображення — фотографії апартаменту, оброблені ШІ. Решта — ілюстрації ШІ, а не фотографії апартаменту чи краєвиду з його вікон.",
    "პირველი ორი გამოსახულება ბინის ფოტოების საფუძველზე ხელოვნური ინტელექტით დამუშავდა. დანარჩენი ხელოვნური ინტელექტის ილუსტრაციებია და არა ბინის ან მისი ფანჯრებიდან დანახული ხედის ფოტოები.",
    "Las dos primeras imágenes son fotos del apartamento retocadas con IA. Las demás son ilustraciones de IA, no fotografías del apartamento ni de las vistas desde sus ventanas.",
    "İlk iki görsel, dairenin yapay zekâ ile düzenlenmiş fotoğraflarıdır. Diğerleri yapay zekâ çizimleridir; dairenin veya pencerelerinden görünen manzaranın fotoğrafı değildir.",
    "الصورتان الأوليان صورتان للشقة محسّنتان بالذكاء الاصطناعي. أما الصور الأخرى فهي رسومات توضيحية بالذكاء الاصطناعي وليست صوراً للشقة أو للإطلالة من نوافذها.",
    "שתי התמונות הראשונות הן תצלומי הדירה שעובדו באמצעות בינה מלאכותית. השאר הם איורי בינה מלאכותית, ולא תצלומים של הדירה או של הנוף מחלונותיה.",
    "Die ersten zwei Bilder sind KI-bearbeitete Fotos des Apartments. Die übrigen Bilder sind KI-Illustrationen, keine Fotos des Apartments oder der Aussicht aus seinen Fenstern.",
  ],
  familyAlt: [
    "Ilustracja AI rodziny z dzieckiem i małym psem na nadmorskiej promenadzie", "AI illustration of a family with a child and a small dog on a seaside promenade", "Иллюстрация ИИ: семья с ребёнком и маленькой собакой на набережной",
    "Ілюстрація ШІ: сім’я з дитиною та маленьким собакою на морській набережній", "ხელოვნური ინტელექტის ილუსტრაცია: ოჯახი ბავშვთან და პატარა ძაღლთან ერთად ზღვის სანაპირო ბულვარში", "Ilustración de IA de una familia con un niño y un perro pequeño en el paseo marítimo", "Sahil yürüyüş yolunda çocuklu ve küçük köpekli bir ailenin yapay zekâ çizimi", "رسم بالذكاء الاصطناعي لعائلة مع طفل وكلب صغير على ممشى البحر", "איור בינה מלאכותית של משפחה עם ילד וכלב קטן בטיילת הים", "KI-Illustration einer Familie mit einem Kind und einem kleinen Hund an der Strandpromenade",
  ],
  arrivalAlt: [
    "Ilustracja AI podróżnych odbierających kartę w wyobrażonej recepcji hotelowej", "AI illustration of travellers receiving a key card at an imagined hotel reception", "Иллюстрация ИИ: путешественники получают ключ-карту на воображаемой стойке регистрации отеля",
    "Ілюстрація ШІ: мандрівники отримують ключ-картку на уявній стійці реєстрації готелю", "ხელოვნური ინტელექტის ილუსტრაცია: მოგზაურები წარმოსახვითი სასტუმროს მისაღებში გასაღებ-ბარათს იღებენ", "Ilustración de IA de viajeros recibiendo una tarjeta llave en una recepción de hotel imaginaria", "Hayalî bir otel resepsiyonunda anahtar kartı alan yolcuların yapay zekâ çizimi", "رسم بالذكاء الاصطناعي لمسافرين يتسلمون بطاقة مفتاح في استقبال فندق متخيّل", "איור בינה מלאכותית של מטיילים המקבלים כרטיס מפתח בדלפק קבלה דמיוני במלון", "KI-Illustration von Reisenden, die an einer fiktiven Hotelrezeption eine Schlüsselkarte erhalten",
  ],
  rulesNote: [
    "Ilustracje AI – nie są zdjęciami rzeczywistych gości, promenady ani recepcji budynku.", "AI illustrations, not photographs of actual guests, the promenade or the building's reception.", "Иллюстрации ИИ, а не фотографии реальных гостей, набережной или стойки регистрации здания.",
    "Ілюстрації ШІ, а не фотографії реальних гостей, набережної чи стійки реєстрації будівлі.", "ხელოვნური ინტელექტის ილუსტრაციებია და არა ნამდვილი სტუმრების, ბულვარის ან შენობის მისაღების ფოტოები.", "Ilustraciones de IA, no fotografías de huéspedes reales, del paseo marítimo ni de la recepción del edificio.", "Yapay zekâ çizimleridir; gerçek konukların, sahil yürüyüş yolunun veya binanın resepsiyonunun fotoğrafları değildir.", "رسومات توضيحية بالذكاء الاصطناعي، وليست صوراً للضيوف الفعليين أو الممشى أو استقبال المبنى.", "איורי בינה מלאכותית, לא תצלומים של אורחים אמיתיים, הטיילת או דלפק הקבלה של הבניין.", "KI-Illustrationen, keine Fotos tatsächlicher Gäste, der Promenade oder der Rezeption des Gebäudes.",
  ],
  kutaisiAlt: [
    "Ilustracja AI lotniska i samolotu na tle gór Kaukazu", "AI illustration of an airport and passenger aircraft against the Caucasus mountains", "Иллюстрация ИИ: аэропорт и пассажирский самолёт на фоне Кавказских гор",
    "Ілюстрація ШІ: аеропорт і пасажирський літак на тлі Кавказьких гір", "ხელოვნური ინტელექტის ილუსტრაცია: აეროპორტი და სამგზავრო თვითმფრინავი კავკასიონის მთების ფონზე", "Ilustración de IA de un aeropuerto y un avión de pasajeros con las montañas del Cáucaso al fondo", "Kafkas Dağları manzaralı bir havalimanı ve yolcu uçağının yapay zekâ çizimi", "رسم بالذكاء الاصطناعي لمطار وطائرة ركاب على خلفية جبال القوقاز", "איור בינה מלאכותית של נמל תעופה ומטוס נוסעים על רקע הרי הקווקז", "KI-Illustration eines Flughafens und Passagierflugzeugs vor dem Kaukasusgebirge",
  ],
  istanbulAlt: [
    "Ilustracja AI Bosforu i zabytkowej panoramy Stambułu o zachodzie słońca", "AI illustration of the Bosphorus and the historic Istanbul skyline at sunset", "Иллюстрация ИИ: Босфор и историческая панорама Стамбула на закате",
    "Ілюстрація ШІ: Босфор та історична панорама Стамбула на заході сонця", "ხელოვნური ინტელექტის ილუსტრაცია: ბოსფორი და სტამბოლის ისტორიული პანორამა მზის ჩასვლისას", "Ilustración de IA del Bósforo y la panorámica histórica de Estambul al atardecer", "Gün batımında Boğaz ve İstanbul'un tarihî silüetinin yapay zekâ çizimi", "رسم بالذكاء الاصطناعي لمضيق البوسفور وأفق إسطنبول التاريخي عند الغروب", "איור בינה מלאכותית של הבוספורוס וקו הרקיע ההיסטורי של איסטנבול בשקיעה", "KI-Illustration des Bosporus und der historischen Silhouette Istanbuls bei Sonnenuntergang",
  ],
  directionsNote: [
    "Ilustracje podróżnicze AI – nie są zdjęciami dokumentalnymi lotniska ani miasta.", "AI travel illustrations, not documentary photographs of the airport or city.", "Туристические иллюстрации ИИ, а не документальные фотографии аэропорта или города.",
    "Туристичні ілюстрації ШІ, а не документальні фотографії аеропорту чи міста.", "სამოგზაურო ხელოვნური ინტელექტის ილუსტრაციებია და არა აეროპორტის ან ქალაქის დოკუმენტური ფოტოები.", "Ilustraciones de viaje generadas con IA, no fotografías documentales del aeropuerto ni de la ciudad.", "Yapay zekâ seyahat çizimleridir; havalimanının veya şehrin belgesel fotoğrafları değildir.", "رسومات سفر بالذكاء الاصطناعي وليست صوراً وثائقية للمطار أو المدينة.", "איורי תיירות שנוצרו באמצעות בינה מלאכותית, לא תצלומים תיעודיים של נמל התעופה או העיר.", "KI-Reiseillustrationen, keine dokumentarischen Fotos des Flughafens oder der Stadt.",
  ],
  galleryLabel: ["Galeria zdjęć apartamentu", "Apartment photo gallery", "Фотогалерея апартамента", "Фотогалерея апартаменту", "ბინის ფოტოგალერეა", "Galería de fotos del apartamento", "Daire fotoğraf galerisi", "معرض صور الشقة", "גלריית תמונות הדירה", "Fotogalerie des Apartments"],
  enlarge: ["Powiększ", "Enlarge", "Увеличить", "Збільшити", "გადიდება", "Ampliar", "Büyüt", "تكبير", "הגדלה", "Vergrößern"],
  filmstrip: ["Klisza filmowa – wszystkie zdjęcia", "Filmstrip – all photos", "Фотолента — все фотографии", "Фотострічка — усі фото", "ფოტოების ზოლი — ყველა ფოტო", "Tira de fotos – todas las imágenes", "Film şeridi – tüm fotoğraflar", "شريط الصور – كل الصور", "רצועת תמונות – כל התמונות", "Filmstreifen – alle Fotos"],
  photoPrompt: ["Pokaż zdjęcie {index} z {total}: {alt}", "Show photo {index} of {total}: {alt}", "Показать фотографию {index} из {total}: {alt}", "Показати фото {index} з {total}: {alt}", "ფოტოს ჩვენება {index}/{total}: {alt}", "Mostrar foto {index} de {total}: {alt}", "{total} fotoğraftan {index}. fotoğrafı göster: {alt}", "عرض الصورة {index} من {total}: {alt}", "הצגת תמונה {index} מתוך {total}: {alt}", "Foto {index} von {total} anzeigen: {alt}"],
  country: ["Gruzja", "Georgia", "Грузия", "Грузія", "საქართველო", "Georgia", "Gürcistan", "جورجيا", "גאורגיה", "Georgien"],
  videoTitle: ["Film z apartamentu", "Apartment video", "Видео апартамента", "Відео апартаменту", "ბინის ვიდეო", "Vídeo del apartamento", "Daire videosu", "فيديو الشقة", "סרטון הדירה", "Video des Apartments"],
  videoDescription: ["Obejrzyj apartament oraz widok z balkonu.", "See the apartment and the view from the balcony.", "Посмотрите апартамент и вид с балкона.", "Подивіться апартамент та краєвид із балкона.", "დაათვალიერეთ ბინა და აივნიდან დანახული ხედი.", "Vea el apartamento y las vistas desde el balcón.", "Daireyi ve balkondan manzarayı izleyin.", "شاهد الشقة والإطلالة من الشرفة.", "צפו בדירה ובנוף מהמרפסת.", "Sehen Sie sich das Apartment und die Aussicht vom Balkon an."],
  videoLabel: ["Film: apartament i widok z balkonu", "Apartment and balcony video", "Видео апартамента и балкона", "Відео апартаменту та балкона", "ბინისა და აივნის ვიდეო", "Vídeo del apartamento y el balcón", "Daire ve balkon videosu", "فيديو الشقة والشرفة", "סרטון הדירה והמרפסת", "Video des Apartments und der Balkonaussicht"],
  openVideo: ["Otwórz film", "Open the video", "Открыть видео", "Відкрити відео", "ვიდეოს გახსნა", "Abrir el vídeo", "Videoyu aç", "فتح الفيديو", "פתיחת הסרטון", "Video öffnen"],
  separateVideo: ["Otwórz film osobno", "Open video separately", "Открыть видео отдельно", "Відкрити відео окремо", "ვიდეოს ცალკე გახსნა", "Abrir el vídeo por separado", "Videoyu ayrı aç", "فتح الفيديو منفصلاً", "פתיחת הסרטון בנפרד", "Video separat öffnen"],
  walkthroughTitle: ["Spacer fotograficzny", "Photo walkthrough", "Фототур", "Фототур апартаментом", "ბინის ფოტოტური", "Visita fotográfica", "Fotoğraflarla daire turu", "جولة مصوّرة", "סיור בתמונות", "Fotografischer Rundgang"],
  walkthroughNote: [
    "Poznaj apartament na zdjęciach opartych na oryginałach właściciela, w tym retuszowanych z użyciem AI. Wybierz pomieszczenie i przeglądaj jego ujęcia.",
    "Explore the apartment through photos based on the owner’s originals, including AI retouching. Select a room and browse its photos.",
    "Познакомьтесь с апартаментом по фотографиям на основе оригиналов хозяина, в том числе обработанным ИИ. Выберите комнату и просмотрите фотографии.",
    "Познайомтеся з апартаментом за фотографіями, створеними на основі оригіналів власника, зокрема ретушованими за допомогою ШІ. Оберіть кімнату та перегляньте її фото.",
    "დაათვალიერეთ ბინა მფლობელის ორიგინალური ფოტოებიდან შექმნილი გამოსახულებებით, მათ შორის ხელოვნური ინტელექტით დამუშავებულით. აირჩიეთ ოთახი და ნახეთ მისი ფოტოები.",
    "Descubra el apartamento a través de fotos basadas en los originales del propietario, algunas retocadas con IA. Elija una estancia y explore sus fotos.",
    "Daireyi, ev sahibinin orijinal fotoğraflarından elde edilen, bazıları yapay zekâ ile rötuşlanmış görsellerle keşfedin. Bir oda seçip fotoğraflarına göz atın.",
    "تعرّف على الشقة من خلال صور تستند إلى الصور الأصلية للمالك، ومنها صور محسّنة بالذكاء الاصطناعي. اختر غرفة وتصفّح صورها.",
    "הכירו את הדירה באמצעות תמונות המבוססות על תצלומי הבעלים המקוריים, שחלקן עברו עיבוד באמצעות בינה מלאכותית. בחרו חדר ועיינו בתמונותיו.",
    "Entdecken Sie das Apartment anhand von Bildern, die auf Originalfotos des Eigentümers basieren und teilweise mit KI retuschiert wurden. Wählen Sie einen Raum und sehen Sie sich seine Fotos an.",
  ],
  calendarTitle: ["Kalendarz pobytu i lotów", "Availability & travel calendar", "Календарь проживания и рейсов", "Календар проживання та рейсів", "განთავსებისა და ფრენების კალენდარი", "Calendario de disponibilidad y vuelos", "Konaklama ve uçuş takvimi", "تقويم الإقامة والرحلات الجوية", "לוח זמינות וטיסות", "Verfügbarkeits- und Flugkalender"],
  galleryNote: [
    "Zdjęcia apartamentu opracowane z użyciem AI: światło, kolor i perspektywa. Drobne detale mogą odbiegać od oryginałów.",
    "Apartment photographs enhanced with AI retouching of light, colour and perspective. Fine details may differ from the originals.",
    "Фотографии апартамента обработаны ИИ: свет, цвет и перспектива. Мелкие детали могут отличаться от оригиналов.",
    "Фото апартаменту оброблено ШІ: світло, колір і перспективу. Дрібні деталі можуть відрізнятися від оригіналів.",
    "ბინის ფოტოები დამუშავებულია ხელოვნური ინტელექტით: განათება, ფერები და პერსპექტივა. მცირე დეტალები შესაძლოა ორიგინალებისგან განსხვავდებოდეს.",
    "Fotografías del apartamento retocadas con IA en luz, color y perspectiva. Los pequeños detalles pueden diferir de los originales.",
    "Daire fotoğraflarında ışık, renk ve perspektif yapay zekâ ile rötuşlanmıştır. Küçük ayrıntılar orijinallerden farklı olabilir.",
    "صور الشقة محسّنة بالذكاء الاصطناعي من حيث الإضاءة والألوان والمنظور. قد تختلف التفاصيل الصغيرة عن الصور الأصلية.",
    "תצלומי הדירה עובדו באמצעות בינה מלאכותית לתיקון התאורה, הצבע והפרספקטיבה. פרטים קטנים עשויים להיות שונים מהמקור.",
    "Die Fotos des Apartments wurden hinsichtlich Licht, Farbe und Perspektive mit KI bearbeitet. Kleine Details können von den Originalen abweichen.",
  ],
} satisfies Record<string, Ten>;

export type HomeTileKey = keyof typeof copy;
export const homeTileKeys = Object.keys(copy) as HomeTileKey[];

export function tileText(locale: Locale, key: HomeTileKey): string {
  return copy[key][order.indexOf(locale)];
}

export function galleryPhotoPrompt(locale: Locale, index: number, total: number, alt: string): string {
  const values = { index: String(index), total: String(total), alt };
  return tileText(locale, "photoPrompt").replace(/\{(index|total|alt)\}/g, (_, key: keyof typeof values) => values[key]);
}
