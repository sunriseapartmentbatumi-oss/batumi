import { apartmentArea } from "@/lib/site";
import { HOLD_HOURS } from "@/lib/booking/policy";
import { extraLocales, languageInfo, type ExtraLocale } from "./languages";
import { extraText, type ExtraText } from "./extra-translations";
import type { uiEn } from "./ui-strings";

// Pełne lokalizacje interfejsu. Kolejność każdego wiersza jest taka sama jak extraLocales.
// Nazwy własne (Sunrise Apartment Batumi, Google Maps, WhatsApp itp.) pozostają bez zmian.
type Row = readonly [string, string, string, string, string, string, string];
const rows = {
  switchPolish: ["Перемкнути мову на польську", "პოლონურ ენაზე გადართვა", "Cambiar el idioma a polaco", "Dili Lehçeye çevir", "التبديل إلى اللغة البولندية", "החלפת השפה לפולנית", "Auf Polnisch umschalten"],
  credits: ["Джерела та ліцензії фотографій", "ფოტოების წყაროები და ლიცენზიები", "Fuentes y licencias de fotos", "Fotoğraf kaynakları ve lisansları", "مصادر الصور وتراخيصها", "מקורות ורישיונות תמונות", "Bildquellen und Lizenzen"],
  siteDescription: ["Апартаменти біля моря в Батумі: близько {area} м² і балкон, краєвид з 13-го поверху, район Адлія. Короткострокова оренда та пряме онлайн-бронювання.", "აპარტამენტი ბათუმში, ზღვასთან: დაახლოებით {area} მ² და აივანი, ხედი მე-13 სართულიდან, ადლიის რაიონი. მოკლევადიანი ქირაობა და პირდაპირი ონლაინ დაჯავშნა.", "Apartamento en Batumi junto al mar: unos {area} m² más balcón, vistas desde la planta 13 en la zona de Adlia. Alquiler de corta estancia y reserva directa en línea.", "Batum'da deniz kenarında daire: yaklaşık {area} m² ve balkon, Adlia bölgesinde 13. kattan manzara. Kısa süreli kiralama ve doğrudan çevrimiçi rezervasyon.", "شقة على البحر في باتومي: نحو {area} م² بالإضافة إلى شرفة وإطلالة من الطابق 13 قرب أدليا. إيجار قصير الأجل وحجز مباشر عبر الإنترنت.", "דירה ליד הים בבטומי: כ־{area} מ״ר ומרפסת, נוף מקומה 13 ליד אדליה. השכרה לטווח קצר והזמנה ישירה באינטרנט.", "Apartment am Meer in Batumi: ca. {area} m² plus Balkon, Aussicht vom 13. Stock nahe Adlia. Kurzzeitmiete und direkte Online-Buchung."],
  guideDescription: ["Путівник Батумі від господаря апартаментів біля моря: що подивитися, де поїсти та як спланувати перебування. Ознайомтеся й бронюйте безпосередньо.", "ბათუმის გზამკვლევი ზღვისპირა აპარტამენტის მასპინძლისგან: რა ნახოთ, სად მიირთვათ და როგორ დაგეგმოთ დასვენება. გაეცანით და დაჯავშნეთ პირდაპირ.", "Guía de Batumi del anfitrión de un apartamento junto al mar: qué ver, dónde comer y cómo planificar tu estancia. Descúbrela y reserva directamente.", "Deniz kenarındaki dairenin ev sahibinden Batum rehberi: görülecek yerler, yemek ve konaklamanızı planlama. Keşfedin ve doğrudan rezervasyon yapın.", "دليل باتومي من مضيف الشقة الساحلية: ما الذي تزوره وأين تأكل وكيف تخطط لإقامتك. استكشف واحجز مباشرةً.", "מדריך בטומי מאת מארח הדירה ליד הים: מה לראות, היכן לאכול וכיצד לתכנן את השהייה. קראו והזמינו ישירות.", "Batumis Reiseführer vom Gastgeber des Apartments am Meer: Sehenswürdigkeiten, Restaurants und Aufenthaltsplanung. Entdecken und direkt buchen."],
  contactDescription: ["Зв’яжіться з господарем апартаментів біля моря в Батумі електронною поштою або через WhatsApp. Запитайте про вільні дати й бронюйте напряму, без посередників.", "დაუკავშირდით ბათუმის ზღვისპირა აპარტამენტის მასპინძელს ელფოსტით ან WhatsApp-ით. იკითხეთ თავისუფალი თარიღები და დაჯავშნეთ პირდაპირ, შუამავლების გარეშე.", "Contacta con el anfitrión del apartamento junto al mar en Batumi por correo electrónico o WhatsApp. Consulta fechas disponibles y reserva directamente, sin intermediarios.", "Batum'daki deniz kenarındaki dairenin ev sahibiyle e-posta veya WhatsApp üzerinden iletişime geçin. Müsait tarihleri sorun ve aracısız rezervasyon yapın.", "تواصل مع مضيف الشقة الساحلية في باتومي بالبريد الإلكتروني أو WhatsApp. استفسر عن المواعيد المتاحة واحجز مباشرةً دون وسطاء.", "צרו קשר עם מארח הדירה ליד הים בבטומי בדוא״ל או ב־WhatsApp. שאלו על תאריכים פנויים והזמינו ישירות, ללא מתווכים.", "Kontaktieren Sie den Gastgeber des Apartments am Meer in Batumi per E-Mail oder WhatsApp. Fragen Sie verfügbare Termine an und buchen Sie direkt ohne Vermittler."],
  bookingDescription: ["Забронюйте апартаменти біля моря в Батумі напряму: виберіть дати, надішліть запит, і ми заблокуємо їх на {hours} годин до підтвердження господарем.", "დაჯავშნეთ ბათუმის ზღვისპირა აპარტამენტი პირდაპირ: აირჩიეთ თარიღები, გაგზავნეთ მოთხოვნა და მათ {hours} საათით დავაკავებთ მასპინძლის დადასტურებამდე.", "Reserva directamente el apartamento junto al mar en Batumi: elige fechas, envía una solicitud y las bloquearemos durante {hours} horas hasta que el anfitrión confirme.", "Batum'daki deniz kenarındaki daireyi doğrudan ayırtın: tarihleri seçin, talebinizi gönderin; ev sahibi onaylayana kadar tarihleri {hours} saat tutacağız.", "احجز الشقة الساحلية في باتومي مباشرةً: اختر التواريخ وأرسل طلبًا وسنحجزها مؤقتًا لمدة {hours} ساعة حتى يؤكد المضيف الطلب.", "הזמינו ישירות דירה ליד הים בבטומי: בחרו תאריכים, שלחו בקשה ונשמור אותם למשך {hours} שעות עד לאישור המארח.", "Buchen Sie das Apartment am Meer in Batumi direkt: Wählen Sie Termine, senden Sie eine Anfrage, und wir halten die Termine {hours} Stunden bis zur Bestätigung durch den Gastgeber frei."],
  photosDescription: ["Джерела й ліцензії фото на сайті апартаментів біля моря в Батумі: автори, типи ліцензій та посилання на оригінали й візуалізації.", "ბათუმის ზღვისპირა აპარტამენტის ვებსაიტის ფოტოების წყაროები და ლიცენზიები: ავტორები, ლიცენზიების ტიპები და ორიგინალური მასალისა და ვიზუალიზაციების ბმულები.", "Fuentes y licencias de imágenes del sitio del apartamento junto al mar en Batumi: autores, tipos de licencia y enlaces a originales y visualizaciones.", "Batum'daki deniz kenarındaki dairenin sitesindeki fotoğrafların kaynak ve lisansları: yazarlar, lisans türleri, özgün materyal ve görselleştirme bağlantıları.", "مصادر صور موقع الشقة الساحلية في باتومي وتراخيصها: المؤلفون وأنواع التراخيص وروابط المواد الأصلية والتصورات.", "מקורות ורישיונות התמונות באתר הדירה ליד הים בבטומי: יוצרים, סוגי רישיונות וקישורים לחומרים המקוריים ולהדמיות.", "Quellen und Lizenzen der Bilder auf der Website des Apartments am Meer in Batumi: Urheber, Lizenzarten und Links zu Originalmaterialien und Visualisierungen."],
  roomTour: ["Екскурсія кімнатами", "ოთახების დათვალიერება", "Recorrido por las habitaciones", "Oda oda tur", "جولة في الغرف", "סיור בין החדרים", "Rundgang durch die Räume"],
  map: ["Карта", "რუკა", "Mapa", "Harita", "الخريطة", "מפה", "Karte"],
  mapTitle: ["Карта околиць готелю La Quinta by Wyndham Batumi", "La Quinta by Wyndham Batumi სასტუმროს მიმდებარე ტერიტორიის რუკა", "Mapa de los alrededores del hotel La Quinta by Wyndham Batumi", "La Quinta by Wyndham Batumi otelinin çevre haritası", "خريطة محيط فندق La Quinta by Wyndham Batumi", "מפת אזור המלון La Quinta by Wyndham Batumi", "Karte der Umgebung des Hotels La Quinta by Wyndham Batumi"],
  streetTitle: ["Панорама Street View біля готелю", "სასტუმროს მიდამოების Street View პანორამა", "Panorámica Street View de los alrededores del hotel", "Otel çevresinin Street View panoraması", "بانوراما Street View لمحيط الفندق", "תצוגה פנורמית של סביבת המלון ב־Street View", "Street-View-Panorama der Hotelumgebung"],
  mapLoad: ["Завантажити Google Maps", "Google Maps-ის ჩატვირთვა", "Cargar Google Maps", "Google Maps'i yükle", "تحميل خرائط Google", "טעינת מפות Google", "Google Maps laden"],
  mapHint: ["Переміщуйте карту, щоб оглянути околиці готелю. Виберіть Street View для зміни вигляду в цьому ж вікні.", "გადაადგილეთ რუკა, რათა გაეცნოთ სასტუმროს მიდამოებს. იმავე პანელში ხედის შესაცვლელად აირჩიეთ Street View.", "Desplaza el mapa para explorar los alrededores del hotel. Selecciona Street View para cambiar la vista en el mismo panel.", "Otel çevresini keşfetmek için haritayı kaydırın. Aynı panelde görünümü değiştirmek için Street View’u seçin.", "حرّك الخريطة لاستكشاف محيط الفندق. اختر Street View لتغيير العرض في اللوحة نفسها.", "הזיזו את המפה כדי להכיר את סביבת המלון. בחרו Street View כדי להחליף תצוגה באותו חלון.", "Verschieben Sie die Karte, um die Hotelumgebung zu erkunden. Wählen Sie Street View, um die Ansicht im selben Bereich zu wechseln."],
  mapHintUnavailable: ["Переміщуйте карту, щоб оглянути околиці готелю. Перевірена панорама Street View біля входу до рецепції наразі недоступна.", "გადაადგილეთ რუკა, რათა გაეცნოთ სასტუმროს მიდამოებს. მიმღების შესასვლელთან დადასტურებული Street View პანორამა ამჟამად მიუწვდომელია.", "Desplaza el mapa para explorar los alrededores del hotel. Por ahora no hay una panorámica Street View verificada en la entrada de recepción.", "Otel çevresini keşfetmek için haritayı kaydırın. Resepsiyon girişinde doğrulanmış Street View panoraması şu anda kullanılamıyor.", "حرّك الخريطة لاستكشاف محيط الفندق. بانوراما Street View الموثّقة عند مدخل الاستقبال غير متاحة حاليًا.", "הזיזו את המפה כדי להכיר את סביבת המלון. כרגע אין תצוגת Street View מאומתת בכניסה לקבלה.", "Verschieben Sie die Karte, um die Hotelumgebung zu erkunden. Ein bestätigtes Street-View-Panorama am Eingang zur Rezeption ist derzeit nicht verfügbar."],
  mapPrivacy: ["Завантаження карти встановлює з’єднання з Google Maps. Google може отримати дані вашого браузера.", "რუკის ჩატვირთვისას Google Maps-ს უკავშირდებით. Google-მა შესაძლოა თქვენი ბრაუზერის მონაცემები მიიღოს.", "Al cargar el mapa se establece una conexión con Google Maps. Google puede recibir información de tu navegador.", "Harita yüklenince Google Maps'e bağlanılır. Google tarayıcınızdan bilgi alabilir.", "يؤدي تحميل الخريطة إلى الاتصال بخرائط Google. قد تتلقى Google معلومات من متصفحك.", "טעינת המפה מתחברת למפות Google. ייתכן ש־Google תקבל מידע מהדפדפן שלכם.", "Beim Laden der Karte wird eine Verbindung zu Google Maps hergestellt. Google kann Informationen von Ihrem Browser erhalten."],
  mapPrivacyLink: ["Конфіденційність Google", "Google-ის კონფიდენციალურობა", "Privacidad de Google", "Google gizliliği", "خصوصية Google", "פרטיות Google", "Datenschutz von Google"],
  mapUnavailableTitle: ["Street View біля готелю недоступний", "სასტუმროსთან Street View მიუწვდომელია", "Street View en el hotel no está disponible", "Otelde Street View kullanılamıyor", "عرض Street View عند الفندق غير متاح", "Street View במלון אינו זמין", "Street View am Hotel ist nicht verfügbar"],
  mapUnavailable: ["Google наразі не надає перевіреної панорами біля входу до рецепції. Ви можете й надалі переміщувати карту околиць.", "Google ამჟამად მიმღების შესასვლელთან დადასტურებულ პანორამას არ გთავაზობთ. შეგიძლიათ კვლავ გადაადგილოთ მიდამოების რუკა.", "Actualmente Google no ofrece una panorámica verificada en la entrada de recepción. Puedes seguir explorando el mapa de los alrededores.", "Google şu anda resepsiyon girişinde doğrulanmış panorama sunmuyor. Çevrenin haritasını kullanmaya devam edebilirsiniz.", "لا تقدم Google حاليًا بانوراما موثّقة عند مدخل الاستقبال. يمكنك متابعة استكشاف خريطة المنطقة.", "Google אינה מספקת כרגע תצוגה פנורמית מאומתת בכניסה לקבלה. עדיין אפשר להמשיך לנווט במפת הסביבה.", "Google stellt derzeit kein bestätigtes Panorama am Eingang zur Rezeption bereit. Sie können weiterhin die Umgebungskarte erkunden."],
  mapBack: ["Повернутися до карти", "რუკაზე დაბრუნება", "Volver al mapa", "Haritaya dön", "العودة إلى الخريطة", "חזרה למפה", "Zurück zur Karte"],
  mapClose: ["Закрити карту", "რუკის დახურვა", "Cerrar el mapa", "Haritayı kapat", "إغلاق الخريطة", "סגירת המפה", "Karte schließen"],
  mapAddress: ["Як доїхати до готелю", "სასტუმრომდე მისვლა", "Cómo llegar al hotel", "Otele ulaşım", "الوصول إلى الفندق", "הגעה למלון", "Anfahrt zum Hotel"],
  mapOpen: ["Відкрити в Google Maps", "Google Maps-ში გახსნა", "Abrir en Google Maps", "Google Maps'te aç", "فتح في خرائط Google", "פתיחה במפות Google", "In Google Maps öffnen"],
  carousel: ["карусель", "კარუსელი", "carrusel", "karusel", "عرض دوّار", "קרוסלה", "Karussell"],
  batumiPhotos: ["Фото Батумі", "ბათუმის ფოტოები", "Fotos de Batumi", "Batum fotoğrafları", "صور باتومي", "תמונות בטומי", "Fotos von Batumi"],
  illustrative: ["Ілюстративне фото:", "საილუსტრაციო ფოტო:", "Foto ilustrativa:", "Temsili fotoğraf:", "صورة توضيحية:", "תמונה להמחשה:", "Illustratives Foto:"],
  attribution: ["авторство", "ავტორობა", "créditos", "kaynak", "الإسناد", "קרדיט", "Bildnachweis"],
  photoPrev: ["Попереднє фото", "წინა ფოტო", "Foto anterior", "Önceki fotoğraf", "الصورة السابقة", "התמונה הקודמת", "Vorheriges Foto"],
  photoNext: ["Наступне фото", "შემდეგი ფოტო", "Foto siguiente", "Sonraki fotoğraf", "الصورة التالية", "התמונה הבאה", "Nächstes Foto"],
  photoIndex: ["Фото {i} з {n}", "ფოტო {i} / {n}", "Foto {i} de {n}", "Fotoğraf {i} / {n}", "الصورة {i} من {n}", "תמונה {i} מתוך {n}", "Foto {i} von {n}"],
  zoom: ["Збільшити фото {i} з {n}: {alt}", "ფოტოს გადიდება {i} / {n}: {alt}", "Ampliar foto {i} de {n}: {alt}", "Fotoğrafı büyüt {i} / {n}: {alt}", "تكبير الصورة {i} من {n}: {alt}", "הגדלת תמונה {i} מתוך {n}: {alt}", "Foto {i} von {n} vergrößern: {alt}"],
  galleryDialog: ["Галерея, фото {i} з {n}", "გალერეა, ფოტო {i} / {n}", "Galería, foto {i} de {n}", "Galeri, fotoğraf {i} / {n}", "المعرض، الصورة {i} من {n}", "גלריה, תמונה {i} מתוך {n}", "Galerie, Foto {i} von {n}"],
  galleryClose: ["Закрити галерею", "გალერეის დახურვა", "Cerrar galería", "Galeriyi kapat", "إغلاق المعرض", "סגירת הגלריה", "Galerie schließen"],
  rooms: ["Кімнати", "ოთახები", "Habitaciones", "Odalar", "الغرف", "חדרים", "Räume"],
  planLabel: ["Схематичний план апартаментів, без масштабу", "აპარტამენტის სქემატური გეგმა, მასშტაბის გარეშე", "Plano esquemático del apartamento, sin escala", "Dairenin şematik planı, ölçeksiz", "مخطط تقريبي للشقة، دون مقياس رسم", "תרשים כללי של הדירה, ללא קנה מידה", "Schematischer Grundriss des Apartments, nicht maßstabsgetreu"],
  showRoom: ["Показати: {name}", "ჩვენება: {name}", "Mostrar: {name}", "Göster: {name}", "عرض: {name}", "הצגה: {name}", "Anzeigen: {name}"],
  planNote: ["Спрощений план без масштабу. Площа апартаментів близько {area} м², балкона — близько {balcony} м².", "გამარტივებული გეგმა მასშტაბის გარეშე. აპარტამენტის ფართობია დაახლოებით {area} მ², აივნისა კი დაახლოებით {balcony} მ².", "Plano simplificado sin escala. El apartamento tiene unos {area} m² y el balcón unos {balcony} m².", "Ölçeksiz basitleştirilmiş plan. Daire yaklaşık {area} m², balkon yaklaşık {balcony} m².", "مخطط مبسّط دون مقياس رسم. تبلغ مساحة الشقة نحو {area} م² ومساحة الشرفة نحو {balcony} م².", "תרשים פשוט ללא קנה מידה. שטח הדירה כ־{area} מ״ר ושטח המרפסת כ־{balcony} מ״ר.", "Vereinfachter Grundriss, nicht maßstabsgetreu. Das Apartment ist ca. {area} m² groß, der Balkon ca. {balcony} m²."],
  noPhotos: ["Фото цієї кімнати додамо незабаром.", "ამ ოთახის ფოტოებს მალე დავამატებთ.", "Pronto añadiremos fotos de esta habitación.", "Bu odanın fotoğrafları yakında eklenecek.", "ستُضاف صور هذه الغرفة قريبًا.", "תמונות החדר יתווספו בקרוב.", "Fotos dieses Raums werden demnächst ergänzt."],
  roomVideo: ["Відеокліп: {name}", "ვიდეოკლიპი: {name}", "Vídeo: {name}", "Video klip: {name}", "مقطع فيديو: {name}", "סרטון: {name}", "Videoclip: {name}"],
  roomPano: ["Панорама 360°: {name}", "360° პანორამა: {name}", "Panorámica 360°: {name}", "360° panorama: {name}", "بانوراما 360°: {name}", "תצוגה פנורמית 360°: {name}", "360°-Panorama: {name}"],
  tourOpen: ["Поглянути, як виглядають апартаменти всередині", "დაათვალიერეთ აპარტამენტი შიგნიდან", "Mira el apartamento por dentro", "Dairenin içini görün", "ألقِ نظرة على الشقة من الداخل", "הציצו לתוך הדירה", "Das Apartment von innen ansehen"],
  tourTitle: ["Фотоекскурсія апартаментами", "აპარტამენტის ფოტოტური", "Recorrido fotográfico por el apartamento", "Dairenin fotoğraf turu", "جولة مصوّرة في الشقة", "סיור מצולם בדירה", "Fotorundgang durch das Apartment"],
  tourClose: ["Закрити екскурсію", "ტურის დახურვა", "Cerrar el recorrido", "Turu kapat", "إغلاق الجولة", "סגירת הסיור", "Rundgang schließen"],
  globePlay: ["Увімкнути обертання Землі", "დედამიწის ბრუნვის ჩართვა", "Iniciar la rotación de la Tierra", "Dünya'nın dönüşünü başlat", "بدء دوران الأرض", "הפעלת סיבוב כדור הארץ", "Erdrotation starten"],
  globePause: ["Призупинити обертання Землі", "დედამიწის ბრუნვის შეჩერება", "Pausar la rotación de la Tierra", "Dünya'nın dönüşünü duraklat", "إيقاف دوران الأرض مؤقتًا", "השהיית סיבוב כדור הארץ", "Erdrotation pausieren"],
  globeCredit: ["Знімки Землі:", "დედამიწის ფოტოები:", "Imágenes de la Tierra:", "Dünya görüntüleri:", "صور الأرض:", "תמונות כדור הארץ:", "Erdbilder:"],
  source: ["Джерело (переглянуто 29.12.2026)", "წყარო (ნანახია 29.12.2026)", "Fuente (consultada el 29/12/2026)", "Kaynak (erişim: 29.12.2026)", "المصدر (اطُّلع عليه في 29/12/2026)", "מקור (נבדק ב־29.12.2026)", "Quelle (Abruf: 29.12.2026)"],
  askDriver: ["Запитайте господаря про водія", "ჰკითხეთ მასპინძელს მძღოლის შესახებ", "Pregunta al anfitrión por un conductor", "Ev sahibine şoför hakkında danışın", "اسأل المضيف عن سائق", "שאלו את המארח על נהג", "Fragen Sie den Gastgeber nach einem Fahrer"],
  imageNote: ["Ці дорожні ілюстрації створені ШІ за мотивами місць; це не документальні фотографії й не знімки конкретних послуг.", "ეს სამოგზაურო ილუსტრაციები AI-ითაა შექმნილი ადგილების შთაგონებით; ისინი არ არის დოკუმენტური ფოტოები ან კონკრეტული სერვისების ამსახველი სურათები.", "Estas ilustraciones de viaje generadas por IA se inspiran en los lugares; no son fotografías documentales ni imágenes de servicios concretos.", "Yapay zekâyla oluşturulan bu seyahat görselleri mekânlardan esinlenmiştir; belgesel fotoğraflar veya belirli hizmetlerin görüntüleri değildir.", "هذه الرسوم السياحية المنشأة بالذكاء الاصطناعي مستوحاة من الأماكن؛ وليست صورًا توثيقية أو صورًا لخدمات محددة.", "איורי התיירות שנוצרו בבינה מלאכותית בהשראת המקומות אינם תצלומים תיעודיים או תמונות של שירותים מסוימים.", "Diese KI-Reiseillustrationen sind von den Orten inspiriert; es handelt sich weder um dokumentarische Fotos noch um Bilder bestimmter Dienstleistungen."],
  contactIntro: ["Є запитання щодо апартаментів або дат? Напишіть нам.", "გაქვთ კითხვები აპარტამენტის ან თარიღების შესახებ? მოგვწერეთ.", "¿Tienes preguntas sobre el apartamento o las fechas? Escríbenos.", "Daire veya tarihler hakkında sorunuz mu var? Bize yazın.", "هل لديك أسئلة حول الشقة أو التواريخ؟ راسلنا.", "יש שאלות על הדירה או התאריכים? כתבו לנו.", "Fragen zum Apartment oder zu Terminen? Schreiben Sie uns."],
  facebookProfile: ["профіль Sunrise Apartment Batumi", "Sunrise Apartment Batumi-ის პროფილი", "perfil de Sunrise Apartment Batumi", "Sunrise Apartment Batumi profili", "الملف الشخصي لـ Sunrise Apartment Batumi", "הפרופיל של Sunrise Apartment Batumi", "Profil von Sunrise Apartment Batumi"],
  ourProfile: ["наш профіль", "ჩვენი პროფილი", "nuestro perfil", "profilimiz", "ملفنا الشخصي", "הפרופיל שלנו", "unser Profil"],
  formIntro: ["Бажаєте одразу запитати про конкретні дати? Скористайтеся", "გირჩევნიათ პირდაპირ იკითხოთ კონკრეტული თარიღების შესახებ? გამოიყენეთ", "¿Prefieres consultar directamente unas fechas concretas? Utiliza el", "Belirli tarihleri doğrudan sormak mı istiyorsunuz? Şunu kullanın:", "هل تفضّل الاستفسار فورًا عن تواريخ محددة؟ استخدم", "מעדיפים לשאול מיד על תאריכים מסוימים? השתמשו ב", "Möchten Sie gleich bestimmte Termine anfragen? Nutzen Sie das"],
  formLink: ["формою запиту", "მოთხოვნის ფორმა", "formulario de consulta", "talep formu", "نموذج الاستفسار", "טופס הפנייה", "Anfrageformular"],
  formNote: ["Надсилання форми не є підтвердженим бронюванням.", "ფორმის გაგზავნა არ არის დადასტურებული ჯავშანი.", "Enviar el formulario no supone una reserva confirmada.", "Formun gönderilmesi onaylanmış rezervasyon anlamına gelmez.", "إرسال النموذج لا يعني تأكيد الحجز.", "שליחת הטופס אינה אישור הזמנה.", "Das Absenden des Formulars ist keine bestätigte Buchung."],
  mailSubject: ["Запит щодо вільних дат – Sunrise Apartment Batumi", "თავისუფალი თარიღების მოთხოვნა – Sunrise Apartment Batumi", "Consulta de disponibilidad – Sunrise Apartment Batumi", "Müsaitlik talebi – Sunrise Apartment Batumi", "استفسار عن التوافر – Sunrise Apartment Batumi", "בירור זמינות – Sunrise Apartment Batumi", "Verfügbarkeitsanfrage – Sunrise Apartment Batumi"],
  whatsappText: ["Добрий день, пишу щодо апартаментів Sunrise Apartment Batumi.", "გამარჯობა, გწერთ Sunrise Apartment Batumi აპარტამენტის შესახებ.", "Hola, escribo por el apartamento Sunrise Apartment Batumi.", "Merhaba, Sunrise Apartment Batumi dairesi hakkında yazıyorum.", "مرحبًا، أراسلكم بشأن شقة Sunrise Apartment Batumi.", "שלום, אני פונה בקשר לדירת Sunrise Apartment Batumi.", "Guten Tag, ich schreibe Ihnen wegen des Apartments Sunrise Apartment Batumi."],
  photosIntro: [
    "Зображення в заголовку головної сторінки — художні ілюстрації ШІ за мотивами Батумі, а не документальні фотографії чи фото апартаментів. Фотографії апартаментів у галереї належать власнику. У чотирьох інформаційних картках апартаментів перші два зображення створено на основі фотографій власника, оброблених ШІ; інші два — ілюстрації ШІ, а не знімки апартаментів чи краєвиду з вікон. Зображення правил перебування — ілюстрації ШІ, а не фото справжніх гостей, набережної чи рецепції будівлі. Шість зображень пам’яток — ілюстрації ШІ за мотивами місць, а не документальні фото чи знімки реальних послуг.",
    "მთავარი გვერდის სათაურის სურათები ბათუმით შთაგონებული AI-ის მხატვრული ილუსტრაციებია და არა დოკუმენტური ან აპარტამენტის ფოტოები. გალერეაში აპარტამენტის ფოტოები მფლობელს ეკუთვნის. აპარტამენტის ოთხ საინფორმაციო ბარათში პირველი ორი სურათი ეფუძნება მფლობელის AI-ით დამუშავებულ ფოტოებს; დანარჩენი ორი AI-ის ილუსტრაციაა და არა აპარტამენტის ან ფანჯრიდან ხედის ფოტო. საცხოვრებელი წესების სურათები AI-ის ილუსტრაციებია და არა ნამდვილი სტუმრების, პრომენადის ან შენობის მიმღების ფოტოები. ღირსშესანიშნაობების ექვსი სურათი ადგილებით შთაგონებული AI-ის ილუსტრაციებია და არა დოკუმენტური ფოტოები ან რეალური მომსახურების სურათები.",
    "Las imágenes de la cabecera de la página principal son ilustraciones artísticas de IA inspiradas en Batumi, no fotografías documentales ni del apartamento. Las fotos del apartamento de la galería pertenecen al propietario. De las cuatro tarjetas informativas del apartamento, las dos primeras imágenes se basan en fotografías del propietario retocadas con IA; las otras dos son ilustraciones de IA, no fotos del apartamento ni de sus vistas. Las imágenes de las normas de estancia son ilustraciones de IA, no fotos de huéspedes reales, del paseo marítimo o de la recepción del edificio. Las seis imágenes de las atracciones son ilustraciones de IA inspiradas en los lugares, no fotografías documentales ni imágenes de servicios reales.",
    "Ana sayfanın başlığındaki görseller, Batum'dan esinlenen sanatsal yapay zekâ çizimleridir; belgesel fotoğraf veya daire fotoğrafı değildir. Galerideki daire fotoğrafları mülk sahibine aittir. Daire bölümündeki dört bilgi kartının ilk iki görseli, mülk sahibinin yapay zekâyla düzenlenmiş fotoğraflarına dayanır; diğer iki görsel yapay zekâ çizimidir, dairenin veya pencerelerinden görünen manzaranın fotoğrafı değildir. Konaklama kurallarındaki görseller yapay zekâ çizimleridir; gerçek konukların, gezinti yolunun veya bina resepsiyonunun fotoğrafı değildir. Gezilecek yerlerdeki altı görsel, mekânlardan esinlenen yapay zekâ çizimleridir; belgesel fotoğraf veya gerçek hizmet görüntüsü değildir.",
    "صور رأس الصفحة الرئيسية رسوم فنية منشأة بالذكاء الاصطناعي ومستوحاة من باتومي، وليست صورًا توثيقية أو صورًا للشقة. صور الشقة في المعرض ملك لصاحبها. في بطاقات معلومات الشقة الأربع تستند الصورتان الأوليان إلى صور المالك المعالجة بالذكاء الاصطناعي، أما الصورتان الأخريان فرسوم بالذكاء الاصطناعي وليستا صورًا للشقة أو لإطلالتها. صور قواعد الإقامة رسوم بالذكاء الاصطناعي وليست صورًا لضيوف حقيقيين أو للممشى أو لاستقبال المبنى. الصور الست للمعالم رسوم بالذكاء الاصطناعي مستوحاة من الأماكن وليست صورًا توثيقية أو صورًا لخدمات حقيقية.",
    "התמונות בכותרת דף הבית הן איורים אמנותיים שנוצרו בבינה מלאכותית בהשראת בטומי, ולא תצלומים תיעודיים או תמונות של הדירה. תמונות הדירה בגלריה שייכות לבעלים. בארבעת כרטיסי המידע על הדירה, שתי התמונות הראשונות מבוססות על תצלומי הבעלים שעובדו בבינה מלאכותית; שתי התמונות האחרות הן איורים ולא תצלומים של הדירה או של הנוף ממנה. תמונות כללי השהייה הן איורי בינה מלאכותית ולא תצלומים של אורחים אמיתיים, הטיילת או קבלת הבניין. שש תמונות האטרקציות הן איורי בינה מלאכותית בהשראת המקומות, ולא תצלומים תיעודיים או תמונות של שירותים אמיתיים.",
    "Die Bilder im Kopfbereich der Startseite sind künstlerische KI-Illustrationen, inspiriert von Batumi, keine dokumentarischen Fotos oder Aufnahmen des Apartments. Die Apartmentfotos in der Galerie gehören dem Eigentümer. In den vier Informationskacheln des Apartments basieren die ersten beiden Bilder auf KI-bearbeiteten Fotos des Eigentümers; die anderen beiden sind KI-Illustrationen, keine Fotos des Apartments oder der Aussicht. Die Bilder bei den Aufenthaltsregeln sind KI-Illustrationen, keine Fotos tatsächlicher Gäste, der Promenade oder der Rezeption des Gebäudes. Die sechs Bilder der Attraktionen sind von den Orten inspirierte KI-Illustrationen, keine dokumentarischen Fotos oder Bilder realer Dienstleistungen."
  ],
  noneTaken: ["Немає відомих майбутніх блокувань (доступність потребує підтвердження).", "მომავალი დაკავებული თარიღები ცნობილი არ არის (ხელმისაწვდომობა დასადასტურებელია).", "No se conocen bloqueos futuros (hay que confirmar la disponibilidad).", "Bilinen gelecekteki blokaj yok (müsaitlik doğrulanmalıdır).", "لا توجد مواعيد محجوزة مؤقتًا معروفة في المستقبل (يلزم تأكيد التوافر).", "אין חסימות עתידיות ידועות (יש לאשר את הזמינות).", "Keine bekannten künftigen Sperren (Verfügbarkeit muss bestätigt werden)."],
  requestedUnavailable: ["Не вдалося перевірити доступність раніше вибраних дат. Виберіть дати знову.", "ადრე არჩეული თარიღების ხელმისაწვდომობა ვერ გადამოწმდა. ხელახლა აირჩიეთ თარიღები.", "No hemos podido comprobar la disponibilidad de las fechas seleccionadas antes. Elige de nuevo tus fechas.", "Önceden seçtiğiniz tarihlerin müsaitliği doğrulanamadı. Lütfen tarihlerinizi yeniden seçin.", "تعذّر التحقق من توافر التواريخ التي اخترتها سابقًا. يرجى اختيار التواريخ مرة أخرى.", "לא הצלחנו לבדוק את זמינות התאריכים שבחרתם קודם. בחרו תאריכים מחדש.", "Die Verfügbarkeit Ihrer zuvor ausgewählten Termine konnte nicht geprüft werden. Wählen Sie die Termine erneut."],
  thanks: ["Дякуємо — ваш запит збережено", "გმადლობთ — თქვენი მოთხოვნა შენახულია", "Gracias: hemos guardado tu solicitud", "Teşekkürler, talebiniz kaydedildi", "شكرًا، تم حفظ طلبك", "תודה, בקשתכם נשמרה", "Vielen Dank – Ihre Anfrage wurde gespeichert"],
  reference: ["Номер бронювання:", "ჯავშნის ნომერი:", "Número de referencia:", "Referans numarası:", "الرقم المرجعي:", "מספר אסמכתה:", "Referenznummer:"],
  referenceNote: ["(збережіть його для перевірки статусу).", "(შეინახეთ: სტატუსის შესამოწმებლად დაგჭირდებათ).", "(guárdalo para consultar el estado).", "(saklayın; durumu kontrol etmek için gerekecek).", "(احتفظ به للتحقق من الحالة).", "(שמרו אותו לבדיקת הסטטוס).", "(Bitte aufbewahren; Sie benötigen sie zur Statusprüfung)."],
  statusLead: ["Статус:", "სტატუსი:", "Estado:", "Durum:", "الحالة:", "סטטוס:", "Status:"],
  datesLead: ["Дати:", "თარიღები:", "Fechas:", "Tarihler:", "التواريخ:", "תאריכים:", "Termine:"],
  adultsLower: ["дорослі", "მოზრდილი", "adultos", "yetişkin", "بالغون", "מבוגרים", "Erwachsene"],
  childrenLower: ["діти", "ბავშვი", "niños", "çocuk", "أطفال", "ילדים", "Kinder"],
  holdLead: ["Дати попередньо заблоковані приблизно до", "თარიღები წინასწარ დაკავებულია დაახლოებით ამ დრომდე:", "Las fechas están bloqueadas provisionalmente hasta aproximadamente", "Tarihler yaklaşık şu zamana kadar geçici olarak tutuluyor:", "التواريخ محجوزة مؤقتًا حتى نحو", "התאריכים שמורים באופן זמני עד בערך", "Die Termine sind vorläufig reserviert bis ca."],
  holdTail: ["; після цього блокування спливає.", "; ამის შემდეგ დაკავება გაუქმდება.", "; transcurrido ese plazo, caduca el bloqueo.", "; bu süreden sonra geçici blokaj sona erer.", "؛ بعد ذلك ينتهي الحجز المؤقت.", "; לאחר מכן השמירה הזמנית תפוג.", "; danach verfällt die Reservierung der Termine."],
  priceTbc: ["Можливі додаткові збори й умови оплати узгодьте з господарем. Ця форма не приймає онлайн-платежів.", "შესაძლო დამატებითი გადასახადები და გადახდის პირობები მასპინძელთან შეათანხმეთ. ფორმით ონლაინ გადახდა არ ხდება.", "Acuerda con el anfitrión posibles cargos adicionales y las condiciones de pago. Este formulario no cobra en línea.", "Olası ek ücretleri ve ödeme koşullarını ev sahibiyle görüşün. Bu form çevrimiçi ödeme almaz.", "اتفق مع المضيف على أي رسوم إضافية وترتيبات الدفع. لا يجمع هذا النموذج مدفوعات عبر الإنترنت.", "תאמו עם המארח עמלות נוספות אם קיימות ותנאי תשלום. טופס זה אינו גובה תשלום מקוון.", "Vereinbaren Sie mögliche zusätzliche Gebühren und Zahlungsmodalitäten mit dem Gastgeber. Über dieses Formular werden keine Online-Zahlungen eingezogen."],
  honeypot: ["Залиште це поле порожнім", "ეს ველი ცარიელი დატოვეთ", "Deja este campo vacío", "Bu alanı boş bırakın", "اترك هذا الحقل فارغًا", "השאירו שדה זה ריק", "Lassen Sie dieses Feld leer"],
  terms: ["умови перебування", "წესებსა და პირობებს", "condiciones", "şartlar ve koşullar", "الشروط والأحكام", "תנאים וההגבלות", "Allgemeinen Geschäftsbedingungen"],
  termsPre: ["Я приймаю", "ვეთანხმები", "Acepto las", "Kabul ediyorum:", "أوافق على", "אני מסכים/ה ל", "Ich akzeptiere die"],
  privacy: ["політику конфіденційності", "კონფიდენციალურობის პოლიტიკას", "política de privacidad", "gizlilik politikası", "سياسة الخصوصية", "מדיניות הפרטיות", "Datenschutzerklärung"],
  privacyPre: ["Я ознайомився(-лася) з", "გავეცანი", "He leído la", "Okudum:", "قرأت", "קראתי את", "Ich habe gelesen:"],
  submit: ["Забронювати ці дати", "ამ თარიღების დაჯავშნა", "Reservar estas fechas", "Bu tarihleri ayırt", "احجز هذه التواريخ", "הזמנת התאריכים האלה", "Diese Termine buchen"],
  datesTitle: ["Дати перебування", "დასვენების თარიღები", "Fechas de estancia", "Konaklama tarihleri", "تواريخ الإقامة", "תאריכי השהייה", "Aufenthaltszeitraum"],
  calPrev: ["Попередній місяць", "წინა თვე", "Mes anterior", "Önceki ay", "الشهر السابق", "החודש הקודם", "Vorheriger Monat"],
  calNext: ["Наступний місяць", "შემდეგი თვე", "Mes siguiente", "Sonraki ay", "الشهر التالي", "החודש הבא", "Nächster Monat"],
  calHint: ["Виберіть дату заїзду, потім дату виїзду.", "აირჩიეთ ჩამოსვლის, შემდეგ კი გამგზავრების თარიღი.", "Selecciona la fecha de llegada y después la de salida.", "Önce giriş, sonra çıkış tarihini seçin.", "اختر تاريخ الوصول ثم تاريخ المغادرة.", "בחרו תאריך הגעה, ולאחר מכן תאריך עזיבה.", "Wählen Sie das Anreise- und danach das Abreisedatum."],
  calPickOut: ["Тепер виберіть дату виїзду.", "ახლა აირჩიეთ გამგზავრების თარიღი.", "Selecciona ahora la fecha de salida.", "Şimdi çıkış tarihini seçin.", "اختر الآن تاريخ المغادرة.", "בחרו עכשיו את תאריך העזיבה.", "Wählen Sie nun das Abreisedatum."],
  calBlocked: ["Ця ніч недоступна.", "ეს ღამე დაკავებულია.", "Esta noche no está disponible.", "Bu gece müsait değil.", "هذه الليلة غير متاحة.", "לילה זה אינו פנוי.", "Diese Nacht ist nicht verfügbar."],
  calOutOfSeason: ["Ця дата поза сезоном бронювання.", "ეს თარიღი დაჯავშნის სეზონის ფარგლებს გარეთაა.", "Esta fecha está fuera de la temporada de reservas.", "Bu tarih rezervasyon sezonu dışında.", "هذا التاريخ خارج موسم الحجز.", "תאריך זה מחוץ לעונת ההזמנות.", "Dieses Datum liegt außerhalb der Buchungssaison."],
  calCheckoutAllowed: ["Виїзд дозволено", "გამგზავრება შესაძლებელია", "Salida permitida", "Çıkış yapılabilir", "المغادرة مسموحة", "אפשר לעזוב בתאריך זה", "Abreise möglich"],
  calConflict: ["Деякі ночі вибраного періоду недоступні. Виберіть інші дати.", "არჩეულ პერიოდში ზოგიერთი ღამე დაკავებულია. აირჩიეთ სხვა თარიღები.", "Algunas noches del período seleccionado no están disponibles. Elige otras fechas.", "Seçilen aralıktaki bazı geceler müsait değil. Başka tarihler seçin.", "بعض الليالي في الفترة المحددة غير متاحة. يرجى اختيار تواريخ أخرى.", "חלק מהלילות בטווח שנבחר אינם פנויים. בחרו תאריכים אחרים.", "Einige Nächte im ausgewählten Zeitraum sind nicht verfügbar. Wählen Sie andere Termine."],
  calClear: ["Очистити дати", "თარიღების გასუფთავება", "Borrar fechas", "Tarihleri temizle", "مسح التواريخ", "ניקוי תאריכים", "Termine löschen"],
  needDates: ["Виберіть дати в календарі, щоб надіслати запит.", "მოთხოვნის გასაგზავნად კალენდარში აირჩიეთ თარიღები.", "Selecciona fechas en el calendario para enviar la solicitud.", "Talebi göndermek için takvimden tarihleri seçin.", "اختر التواريخ في التقويم لإرسال الطلب.", "בחרו תאריכים בלוח השנה כדי לשלוח את הבקשה.", "Wählen Sie die Termine im Kalender aus, um die Anfrage zu senden."],
  adultsMore: ["Додати дорослого", "მოზრდილის დამატება", "Añadir un adulto", "Yetişkin ekle", "إضافة شخص بالغ", "הוספת מבוגר", "Erwachsenen hinzufügen"],
  adultsLess: ["Видалити дорослого", "მოზრდილის წაშლა", "Quitar un adulto", "Yetişkin çıkar", "إزالة شخص بالغ", "הסרת מבוגר", "Erwachsenen entfernen"],
  childrenMore: ["Додати дитину", "ბავშვის დამატება", "Añadir un niño", "Çocuk ekle", "إضافة طفل", "הוספת ילד", "Kind hinzufügen"],
  childrenLess: ["Видалити дитину", "ბავშვის წაშლა", "Quitar un niño", "Çocuk çıkar", "إزالة طفل", "הסרת ילד", "Kind entfernen"],
  guestsLimit: ["Апартаменти вміщують 3 дорослих або 2 дорослих і 2 дітей.", "აპარტამენტში თავსდება 3 მოზრდილი ან 2 მოზრდილი და 2 ბავშვი.", "El apartamento aloja a 3 adultos o 2 adultos y 2 niños.", "Daire 3 yetişkin veya 2 yetişkin ve 2 çocuk barındırır.", "تتسع الشقة لـ3 بالغين أو بالغين وطفلين.", "הדירה מתאימה ל־3 מבוגרים או ל־2 מבוגרים ו־2 ילדים.", "Das Apartment bietet Platz für 3 Erwachsene oder 2 Erwachsene mit 2 Kindern."],
  statusReference: ["Номер бронювання", "ჯავშნის ნომერი", "Referencia de reserva", "Rezervasyon referansı", "مرجع الحجز", "אסמכתת הזמנה", "Buchungsreferenz"],
  statusEmail: ["Електронна пошта, вказана в бронюванні", "ჯავშნისას მითითებული ელფოსტა", "Correo electrónico utilizado en la reserva", "Rezervasyonda kullanılan e-posta", "البريد الإلكتروني المستخدم في الحجز", "כתובת הדוא״ל ששימשה להזמנה", "Bei der Buchung verwendete E-Mail-Adresse"],
  statusChecking: ["Перевірка…", "მოწმდება…", "Comprobando…", "Kontrol ediliyor…", "جارٍ التحقق…", "מתבצעת בדיקה…", "Wird geprüft…"],
  statusHold: ["Дати попередньо заблоковано до:", "თარიღები წინასწარ დაკავებულია ამ დრომდე:", "Las fechas están bloqueadas provisionalmente hasta:", "Tarihler geçici olarak şu zamana kadar tutuluyor:", "التواريخ محجوزة مؤقتًا حتى:", "התאריכים שמורים באופן זמני עד:", "Die Termine sind vorläufig reserviert bis:"],
  statusIntro: ["Введіть номер бронювання й електронну пошту, яку вказали у формі.", "შეიყვანეთ ჯავშნის ნომერი და ფორმაში მითითებული ელფოსტა.", "Introduce tu referencia de reserva y el correo electrónico utilizado en el formulario.", "Rezervasyon referansını ve formda kullandığınız e-postayı girin.", "أدخل الرقم المرجعي للحجز والبريد الإلكتروني المستخدم في النموذج.", "הזינו את אסמכתת ההזמנה ואת כתובת הדוא״ל ששימשה בטופס.", "Geben Sie Ihre Buchungsreferenz und die im Formular verwendete E-Mail-Adresse ein."],
  statusBack: ["Повернутися до бронювання", "ჯავშანზე დაბრუნება", "Volver a la reserva", "Rezervasyona dön", "العودة إلى الحجز", "חזרה להזמנה", "Zurück zur Buchung"],
  expired: ["Термін минув (дати більше не заблоковані)", "ვადა ამოიწურა (თარიღები აღარ არის დაკავებული)", "Caducada (ha vencido el bloqueo de fechas)", "Süresi doldu (tarih blokajı sona erdi)", "انتهت الصلاحية (انتهى حجز التواريخ المؤقت)", "פג התוקף (השמירה הזמנית של התאריכים הסתיימה)", "Abgelaufen (die Terminsperre ist verfallen)"],
  holdSuffix: ["(час Батумі)", "(ბათუმის დროით)", "(hora de Batumi)", "(Batum saati)", "(بتوقيت باتومي)", "(לפי שעון בטומי)", "(Ortszeit Batumi)"],
  email: ["Електронна пошта", "ელფოსტა", "Correo electrónico", "E-posta", "البريد الإلكتروني", "דוא״ל", "E-Mail"],
  guideTitle: ["Путівник", "გზამკვლევი", "Guía", "Rehber", "الدليل السياحي", "מדריך", "Reiseführer"],
} satisfies Record<string, Row>;

function format(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (original, key: string) => key in values ? String(values[key]) : original);
}

function nightCount(locale: ExtraLocale, n: number): string {
  const count = new Intl.NumberFormat(languageInfo[locale].intl).format(n);
  switch (locale) {
    case "uk": {
      const ending = new Intl.PluralRules("uk").select(n);
      return `${count} ${ending === "one" ? "ніч" : ending === "few" ? "ночі" : "ночей"}`;
    }
    case "ka": return `${count} ღამე`;
    case "es": return `${count} ${n === 1 ? "noche" : "noches"}`;
    case "tr": return `${count} gece`;
    case "ar": {
      const ending = new Intl.PluralRules("ar").select(n);
      if (ending === "one") return "ليلة واحدة";
      if (ending === "two") return "ليلتان";
      return `${count} ${ending === "few" ? "ليالٍ" : "ليلة"}`;
    }
    case "he": return n === 1 ? "לילה אחד" : n === 2 ? "שני לילות" : `${count} לילות`;
    case "de": return `${count} ${n === 1 ? "Nacht" : "Nächte"}`;
  }
}

function unavailableDates(locale: ExtraLocale) {
  const caveat: Row = ["Це не означає, що дати вільні.", "ეს არ ნიშნავს, რომ თარიღები თავისუფალია.", "Esto no significa que las fechas estén libres.", "Bu, tarihlerin boş olduğu anlamına gelmez.", "هذا لا يعني أن التواريخ متاحة.", "הדבר אינו מעיד שהתאריכים פנויים.", "Das bedeutet nicht, dass die Termine frei sind."];
  return `${extraText(locale, "noAvailability", "")} ${caveat[extraLocales.indexOf(locale)]}`;
}

/** Pełny typ uiEn wymusza obecność każdego pola; brak angielskiego fallbacku. */
export function getExtraUi(locale: ExtraLocale): typeof uiEn {
  const t = (key: keyof typeof rows) => rows[key][extraLocales.indexOf(locale)];
  // Wszystkie wykorzystane klucze mają 7 tłumaczeń, locale jest zawsze ExtraLocale.
  const x = (key: ExtraText) => extraText(locale, key, "");
  const area = { area: apartmentArea.interiorM2, balcony: apartmentArea.balconyM2 };
  return {
    htmlLang: locale,
    intlLocale: languageInfo[locale].intl,
    banner: `STAGING – ${x("test")}`,
    nav: {
      brand: "Sunrise Apartment Batumi", home: x("home"), apartment: x("apartment"), guide: x("guide"),
      now: x("now"), tour: x("walkthrough"), video: x("video"), calendar: x("calendar"),
      directions: x("directions"), gallery: x("gallery"), rules: x("rules"), area: x("area"),
      insurance: x("insurance"), contact: x("contact"), cta: x("ask"), aria: x("menu"),
      open: x("open"), close: x("close"), switchAria: t("switchPolish"), switchShort: "PL", switchLang: "pl",
    },
    footer: { credits: t("credits") },
    meta: {
      siteDescription: format(t("siteDescription"), area),
      guideTitle: t("guideTitle"), guideDescription: t("guideDescription"),
      contactTitle: x("contact"), contactDescription: t("contactDescription"),
      bookingTitle: x("booking"), bookingDescription: format(t("bookingDescription"), { hours: HOLD_HOURS }),
      statusTitle: x("status"), photosTitle: t("credits"), photosDescription: t("photosDescription"),
    },
    home: { apartment: x("apartment"), tour: t("roomTour"), seeGuide: x("guideLink") + " →", insuranceNotice: x("insuranceNotice") },
    neighbourhood: {
      map: t("map"), street: "Street View", mapTitle: t("mapTitle"), streetTitle: t("streetTitle"), load: t("mapLoad"),
      mapHint: t("mapHint"), mapHintUnavailable: t("mapHintUnavailable"), privacy: t("mapPrivacy"),
      privacyLink: t("mapPrivacyLink"), unavailableTitle: t("mapUnavailableTitle"), unavailable: t("mapUnavailable"),
      back: t("mapBack"), close: t("mapClose"), addressLabel: t("mapAddress"), openMaps: t("mapOpen"),
    },
    hero: {
      roleDescription: t("carousel"), label: t("batumiPhotos"), credit: t("illustrative"), attribution: t("attribution"),
      prev: t("photoPrev"), next: t("photoNext"), dot: (i, n) => format(t("photoIndex"), { i, n }),
    },
    gallery: {
      zoom: (i, n, alt) => format(t("zoom"), { i, n, alt }),
      dialog: (i, n) => format(t("galleryDialog"), { i, n }),
      close: t("galleryClose"), prev: t("photoPrev"), next: t("photoNext"),
    },
    tour: {
      rooms: t("rooms"), planLabel: t("planLabel"), show: name => format(t("showRoom"), { name }),
      note: format(t("planNote"), area), noPhotos: t("noPhotos"),
      video: name => format(t("roomVideo"), { name }), pano: name => format(t("roomPano"), { name }),
      prev: t("photoPrev"), next: t("photoNext"),
    },
    tourGlobe: {
      open: t("tourOpen"), title: t("tourTitle"), close: t("tourClose"), play: t("globePlay"),
      pause: t("globePause"), credit: t("globeCredit"),
    },
    guide: { source: t("source"), back: x("back"), askDriver: t("askDriver"), imageNote: t("imageNote") },
    contact: {
      title: x("contact"), intro: t("contactIntro"), email: t("email"),
      whatsapp: "WhatsApp", facebook: "Facebook", facebookLink: t("facebookProfile"),
      instagram: "Instagram", instagramLink: t("ourProfile"), formIntro: t("formIntro"),
      formLink: t("formLink"), formNote: t("formNote"), mailSubject: t("mailSubject"), whatsappText: t("whatsappText"),
    },
    photos: { title: t("credits"), intro: t("photosIntro") },
    booking: {
      title: x("booking"), taken: x("taken"), noneTaken: t("noneTaken"), availabilityUnavailable: unavailableDates(locale),
      requestedUnavailable: t("requestedUnavailable"), seasonNotConfigured: x("season"), notConfirmed: x("confirmation"),
      checkStatus: x("checkStatus"), backHome: x("back"),
    },
    form: {
      thanks: t("thanks"), referenceLead: t("reference"), referenceNote: t("referenceNote"),
      statusLead: t("statusLead"), statusPending: x("pending"), dates: t("datesLead"),
      adults: t("adultsLower"), children: t("childrenLower"), holdLead: t("holdLead"),
      holdTail: t("holdTail"), priceTbc: t("priceTbc"), checkStatus: x("checkStatus"), honeypot: t("honeypot"),
      checkIn: x("arrival"), checkOut: x("departure"), adultsLabel: x("adults"), childrenLabel: x("children"),
      firstName: x("name"), lastName: x("surname"), email: t("email"), phone: x("phone"), message: x("message"),
      termsPre: t("termsPre"), termsLink: t("terms"), privacyPre: t("privacyPre"), privacyLink: t("privacy"),
      legalClose: x("close"), submit: t("submit"), sending: x("sending"), datesTitle: t("datesTitle"),
      guestsTitle: x("guests"), contactTitle: x("details"), calPrev: t("calPrev"), calNext: t("calNext"),
      calHint: t("calHint"), calPickOut: t("calPickOut"), calBlocked: t("calBlocked"), calOutOfSeason: t("calOutOfSeason"),
      calCheckoutAllowed: t("calCheckoutAllowed"), calConflict: t("calConflict"), calClear: t("calClear"),
      legendFree: x("free"), legendTaken: x("taken"), legendSelected: x("selected"), nights: n => nightCount(locale, n),
      needDates: t("needDates"), adultsMore: t("adultsMore"), adultsLess: t("adultsLess"),
      childrenMore: t("childrenMore"), childrenLess: t("childrenLess"), guestsLimit: t("guestsLimit"),
    },
    statusForm: {
      reference: t("statusReference"), email: t("statusEmail"), submit: x("checkStatus"), checking: t("statusChecking"),
      reservation: x("booking"), statusLead: t("statusLead"), dates: t("datesLead"), adults: t("adultsLower"),
      children: t("childrenLower"), holdLead: t("statusHold"),
    },
    statusPage: { title: x("status"), intro: t("statusIntro"), back: t("statusBack") },
    statusLabels: {
      pending_payment: x("pending"), confirmed: x("confirmed"), cancelled: x("cancelled"),
      expired: t("expired"), completed: x("completed"),
    },
    holdSuffix: t("holdSuffix"),
    // Centralny getUi dołącza osobny pełny słownik komunikatów serwera.
    serverMessages: {},
  };
}
