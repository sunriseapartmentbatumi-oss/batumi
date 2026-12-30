import { extraLocales, type ExtraLocale, type Locale } from "@/lib/languages";
import { apartmentArea } from "@/lib/site";

// Kolejność: ukraiński, gruziński, hiszpański, turecki, arabski, hebrajski, niemiecki.
// Tylko opisy istniejących zdjęć i pomieszczeń; układ i pliki pozostają w manifeście.
type Seven = readonly [string, string, string, string, string, string, string];
const photoDescriptions: Record<string, Seven> = {
  "apartament-widok-ogolny.jpg": [
    "Інтер’єр апартаменту: диван і крісло біля дерев’яної рейкової перегородки, у глибині — ліжко й велике балконне вікно",
    "ბინის ინტერიერი: დივანი და სავარძელი ხის ლარტყების ტიხართან, სიღრმეში საწოლი და დიდი აივნის ფანჯარა",
    "Interior del apartamento: sofá y sillón junto a un separador de listones de madera, con la cama y una gran ventana al balcón al fondo",
    "Dairenin içi: ahşap çıtalı bölmenin yanında kanepe ve koltuk, arka planda yatak ve geniş balkon penceresi",
    "داخل الشقة: أريكة وكرسي بذراعين بجوار فاصل من شرائح خشبية، وفي الخلف سرير ونافذة كبيرة على الشرفة",
    "פנים הדירה: ספה וכורסה ליד מחיצה מעץ עם שלבים, וברקע מיטה וחלון מרפסת גדול",
    "Apartmentinneres: Sofa und Sessel an einer Holzlamellenwand, im Hintergrund das Bett und ein großes Balkonfenster",
  ],
  "sypialnia-okno.jpg": [
    "Спальна зона з великим ліжком, м’яким узголів’ям і темно-синіми шторами біля засклених балконних дверей",
    "საძინებელი დიდი საწოლით, რბილი საზურგითა და მუქი ლურჯი ფარდებით აივნის მინის კართან",
    "Dormitorio con una cama grande, cabecero tapizado y cortinas azul marino junto a las puertas acristaladas del balcón",
    "Geniş yataklı, döşemeli yatak başlıklı ve cam balkon kapılarının yanında lacivert perdeli yatak odası",
    "غرفة نوم بسرير كبير ولوح رأس مبطّن وستائر كحلية بجوار أبواب الشرفة الزجاجية",
    "חדר שינה עם מיטה גדולה, ראש מיטה מרופד ווילונות כחולים כהים ליד דלתות הזכוכית למרפסת",
    "Schlafzimmer mit großem Bett, gepolstertem Kopfteil und dunkelblauen Vorhängen an den verglasten Balkontüren",
  ],
  "balkon-4.jpg": [
    "Гірський хребет над забудовою Батумі — краєвид із балкона, обробка ШІ",
    "მთათა ქედი ბათუმის შენობების მიღმა — ხედი აივნიდან, ხელოვნური ინტელექტით დამუშავებული",
    "Cordillera sobre los edificios de Batumi: vistas desde el balcón, retoque con IA",
    "Batumi binalarının üzerinde dağ silsilesi — balkondan manzara, yapay zekâ düzenlemesi",
    "سلسلة جبلية فوق مباني باتومي — إطلالة من الشرفة، معالجة بالذكاء الاصطناعي",
    "רכס הרים מעל לבנייני בטומי — נוף מהמרפסת, עיבוד באמצעות בינה מלאכותית",
    "Gebirgskette über den Gebäuden Batumis – Aussicht vom Balkon, KI-Bearbeitung",
  ],
  "aneks-blat.jpg": [
    "Кухонна зона: варильна поверхня, мийка, змішувач, витяжка та чайник на темній стільниці",
    "სამზარეულო: ქურა, ნიჟარა, ონკანი, გამწოვი და ჩაიდანი მუქ სამუშაო ზედაპირზე",
    "Cocina americana: placa de cocción, fregadero, grifo, campana extractora y hervidor sobre una encimera oscura",
    "Mini mutfak: ocak, evye, musluk, davlumbaz ve koyu renk tezgahta su ısıtıcısı",
    "مطبخ صغير: موقد وحوض وصنبور وشفاط وغلاية على سطح عمل داكن",
    "מטבחון: כיריים, כיור, ברז, קולט אדים וקומקום על משטח עבודה כהה",
    "Küchenzeile: Kochfeld, Spüle, Wasserhahn, Dunstabzugshaube und Wasserkocher auf einer dunklen Arbeitsplatte",
  ],
  "prysznic.jpg": [
    "Душ із тропічною лійкою, вбудованим змішувачем, ручною лійкою та кутовою полицею; стіни зі світлої плитки",
    "საშხაპე წვიმის ტიპის შხაპის თავით, ჩაშენებული შემრევით, ხელის შხაპითა და კუთხის თაროთი; ღია ფერის ფილების კედლები",
    "Ducha con rociador de lluvia, mezclador empotrado, alcachofa de mano y balda esquinera; paredes de azulejos claros",
    "Yağmur duş başlığı, ankastre batarya, el duşu ve köşe raflı duş; açık renk fayanslı duvarlar",
    "دش برأس مطري وخلاط مخفي ورشاش يدوي ورف زاوية، مع جدران مكسوّة ببلاط فاتح",
    "מקלחת עם ראש גשם, ברז ערבוב סמוי, ידית רחצה ומדף פינתי; קירות מחופים באריחים בהירים",
    "Dusche mit Regenduschkopf, Unterputzarmatur, Handbrause und Eckablage; hell geflieste Wände",
  ],
  "strefa-dzienna.jpg": [
    "Вітальня: синє крісло, дерев’яний столик із кошиком, диван і велике дзеркало на стіні",
    "მისაღები სივრცე: ლურჯი სავარძელი, ხის მაგიდა კალათით, დივანი და დიდი სარკე კედელზე",
    "Zona de estar: sillón azul, mesa de madera con una cesta, sofá y un espejo grande en la pared",
    "Oturma alanı: mavi koltuk, sepetli ahşap masa, kanepe ve duvarda büyük ayna",
    "منطقة الجلوس: كرسي أزرق وطاولة خشبية عليها سلة وأريكة ومرآة كبيرة على الحائط",
    "אזור הישיבה: כורסה כחולה, שולחן עץ עם סלסילה, ספה ומראה גדולה על הקיר",
    "Wohnbereich: blauer Sessel, Holztisch mit Korb, Sofa und großer Wandspiegel",
  ],
  "sypialnia-lozko.jpg": [
    "Велике ліжко з білою білизною та м’яким узголів’ям, поруч приліжкова тумба й синя рейкова перегородка",
    "დიდი საწოლი თეთრი თეთრეულითა და რბილი საზურგით, გვერდით ტუმბო და ლურჯი ლარტყების ტიხარი",
    "Cama grande con ropa de cama blanca y cabecero tapizado, una mesita de noche y un separador de listones azul al lado",
    "Beyaz nevresimli, döşemeli başlıklı geniş yatak; yanında komodin ve mavi çıtalı bölme",
    "سرير كبير ببياضات بيضاء ولوح رأس مبطّن، وبجواره طاولة سرير وفاصل أزرق من الشرائح",
    "מיטה גדולה עם מצעים לבנים וראש מיטה מרופד, ולצדה שידת לילה ומחיצה כחולה עם שלבים",
    "Großes Bett mit weißer Bettwäsche und gepolstertem Kopfteil, daneben Nachttisch und blaue Lamellenwand",
  ],
  "balkon-3.jpg": [
    "Широкий краєвид із балкона на околиці, будівництво та гори — обробка ШІ",
    "აივნიდან ფართო ხედი უბანზე, მშენებლობებსა და მთებზე — ხელოვნური ინტელექტით დამუშავებული",
    "Vista amplia desde el balcón del barrio, las obras y las montañas: retoque con IA",
    "Balkondan çevreye, inşaatlara ve dağlara geniş bakış — yapay zekâ düzenlemesi",
    "إطلالة واسعة من الشرفة على الحي ومواقع البناء والجبال — معالجة بالذكاء الاصطناعي",
    "נוף רחב מהמרפסת של השכונה, אתרי הבנייה וההרים — עיבוד באמצעות בינה מלאכותית",
    "Weitläufige Aussicht vom Balkon auf Umgebung, Baustellen und Berge – KI-Bearbeitung",
  ],
  "przedpokoj.jpg": [
    "Передпокій із дерев’яною підлогою, вішаком і лавкою; ліворуч ванна кімната, у глибині спальня з вікном",
    "შემოსასვლელი ხის იატაკით, საკიდითა და სკამით; მარცხნივ აბაზანა, სიღრმეში საძინებელი ფანჯრით",
    "Recibidor con suelo de madera, perchero y banco; a la izquierda el baño y al fondo el dormitorio con ventana",
    "Ahşap zeminli, askılıklı ve oturaklı antre; solda banyo, ileride pencereli yatak odası",
    "ردهة بأرضية خشبية وعلاقة ملابس ومقعد؛ الحمام على اليسار وغرفة النوم ذات النافذة في الخلف",
    "מבואה עם רצפת עץ, מתלה מעילים וספסל; משמאל חדר הרחצה ובקצה חדר השינה עם חלון",
    "Flur mit Holzboden, Garderobe und Sitzbank; links das Bad, im Hintergrund das Schlafzimmer mit Fenster",
  ],
  "lazienka-suszarka.jpg": [
    "Ванна кімната з умивальником, дзеркалом із підсвіткою та настінним феном",
    "აბაზანა ნიჟარით, განათებული სარკითა და კედელზე დამაგრებული თმის საშრობით",
    "Baño con lavabo, espejo iluminado y secador de pelo montado en la pared",
    "Lavabo, aydınlatmalı ayna ve duvara monte saç kurutma makineli banyo",
    "حمام بحوض غسيل ومرآة مضاءة ومجفّف شعر مثبّت على الحائط",
    "חדר רחצה עם כיור, מראה מוארת ומייבש שיער המותקן על הקיר",
    "Bad mit Waschbecken, beleuchtetem Spiegel und wandmontiertem Haartrockner",
  ],
  "aneks-kanapa.jpg": [
    "Кухонна зона з білими меблями, перед нею столик, синє крісло й диван",
    "სამზარეულო თეთრი კარადებით, წინ მაგიდა, ლურჯი სავარძელი და დივანი",
    "Cocina americana de muebles blancos, con una mesa, sillón azul y sofá delante",
    "Beyaz dolaplı mini mutfak; önünde masa, mavi koltuk ve kanepe",
    "مطبخ صغير بخزائن بيضاء، وأمامه طاولة وكرسي أزرق وأريكة",
    "מטבחון עם ארונות לבנים, ולפניו שולחן, כורסה כחולה וספה",
    "Küchenzeile mit weißen Einbauschränken, davor Tisch, blauer Sessel und Sofa",
  ],
  "sypialnia-wezglowie.jpg": [
    "М’яке панельне узголів’я ліжка, дві подушки, розетки біля ліжка та темно-синя штора",
    "საწოლის საზურგე რბილი პანელებით, ორი ბალიში, როზეტები საწოლთან და მუქი ლურჯი ფარდა",
    "Cabecero de la cama con paneles tapizados, dos almohadas, enchufes junto a la cama y cortina azul marino",
    "Döşemeli panelli yatak başlığı, iki yastık, yatak yanı prizler ve lacivert perde",
    "لوح رأس السرير بألواح مبطّنة، ووسادتان ومقابس قرب السرير وستارة كحلية",
    "ראש מיטה עם לוחות מרופדים, שתי כריות, שקעי חשמל ליד המיטה ווילון כחול כהה",
    "Bettkopfteil mit gepolsterten Paneelen, zwei Kissen, Steckdosen neben dem Bett und dunkelblauem Vorhang",
  ],
  "strefa-dzienna-kanapa.jpg": [
    "Розкладний диван, дерев’яний столик і синє крісло біля рейкової перегородки; у глибині ліжко",
    "გასაშლელი დივანი, ხის მაგიდა და ლურჯი სავარძელი ლარტყების ტიხართან; სიღრმეში საწოლი",
    "Sofá cama, mesa de madera y sillón azul junto al separador de listones; al fondo la cama",
    "Çıtalı bölmenin yanında açılır kanepe, ahşap masa ve mavi koltuk; arka planda yatak",
    "أريكة تتحول إلى سرير وطاولة خشبية وكرسي أزرق بجوار الفاصل ذي الشرائح؛ وفي الخلف السرير",
    "ספה נפתחת, שולחן עץ וכורסה כחולה ליד מחיצת השלבים; ברקע המיטה",
    "Schlafsofa, Holztisch und blauer Sessel an der Lamellenwand; im Hintergrund das Bett",
  ],
  "balkon-2.jpg": [
    "Панорама гір та околиць із будівельними кранами на передньому плані — обробка ШІ",
    "მთებისა და უბნის პანორამა წინა პლანზე ამწეებით — ხელოვნური ინტელექტით დამუშავებული",
    "Panorámica de las montañas y el barrio con grúas en primer plano: retoque con IA",
    "Ön planda vinçlerle dağ ve çevre panoraması — yapay zekâ düzenlemesi",
    "مشهد بانورامي للجبال والحي مع رافعات البناء في المقدمة — معالجة بالذكاء الاصطناعي",
    "פנורמה של ההרים והשכונה עם עגורני בנייה בחזית — עיבוד באמצעות בינה מלאכותית",
    "Panorama von Bergen und Umgebung mit Kränen im Vordergrund – KI-Bearbeitung",
  ],
  "sypialnia-telewizor.jpg": [
    "Ліжко з білою білизною, телевізор на стіні та синя рейкова перегородка",
    "საწოლი თეთრი თეთრეულით, ტელევიზორი კედელზე და ლურჯი ლარტყების ტიხარი",
    "Cama con ropa de cama blanca, televisor en la pared y separador de listones azul",
    "Beyaz nevresimli yatak, duvar televizyonu ve mavi çıtalı bölme",
    "سرير ببياضات بيضاء وتلفاز على الحائط وفاصل أزرق من الشرائح",
    "מיטה עם מצעים לבנים, טלוויזיה על הקיר ומחיצה כחולה עם שלבים",
    "Bett mit weißer Bettwäsche, Fernseher an der Wand und blaue Lamellenwand",
  ],
  "aneks-kuchenny.jpg": [
    "Білі кухонні меблі з кухонною зоною, диван, столик із кошиком і синє крісло",
    "თეთრი ჩაშენებული სამზარეულო, დივანი, მაგიდა კალათით და ლურჯი სავარძელი",
    "Muebles blancos de cocina, sofá, mesa con una cesta y sillón azul",
    "Beyaz dolaplı mini mutfak, kanepe, sepetli masa ve mavi koltuk",
    "خزائن مطبخ بيضاء وأريكة وطاولة عليها سلة وكرسي أزرق",
    "מטבחון עם ארונות לבנים, ספה, שולחן עם סלסילה וכורסה כחולה",
    "Weiße Einbauschränke mit Küchenzeile, Sofa, Tisch mit Korb und blauer Sessel",
  ],
  "sypialnia-lamele.jpg": [
    "Ліжко з білою білизною, вид від входу, із синьою рухомою перегородкою з вертикальних рейок",
    "შემოსასვლელიდან დანახული საწოლი თეთრი თეთრეულით და მოძრავი ლურჯი ვერტიკალური ლარტყების ტიხარი",
    "Cama con ropa de cama blanca vista desde la entrada, con un separador azul móvil de listones verticales",
    "Girişten görünen beyaz nevresimli yatak ve dikey çıtalı hareketli mavi bölme",
    "سرير ببياضات بيضاء كما يبدو من جهة المدخل، مع فاصل أزرق متحرك من شرائح عمودية",
    "מיטה עם מצעים לבנים במבט מהכניסה, לצד מחיצה כחולה ניידת העשויה משלבים אנכיים",
    "Bett mit weißer Bettwäsche vom Eingang aus gesehen, mit blauer beweglicher Wand aus vertikalen Lamellen",
  ],
  "balkon-1.jpg": [
    "Засніжені гори за забудовою Батумі й кранами — краєвид із балкона, обробка ШІ",
    "თოვლიანი მთები ბათუმის შენობებისა და ამწეების უკან — ხედი აივნიდან, ხელოვნური ინტელექტით დამუშავებული",
    "Montañas nevadas tras los edificios y las grúas de Batumi: vistas desde el balcón, retoque con IA",
    "Batumi binaları ve vinçlerin arkasındaki karlı dağlar — balkondan manzara, yapay zekâ düzenlemesi",
    "جبال مكسوّة بالثلوج خلف مباني باتومي ورافعاتها — إطلالة من الشرفة، معالجة بالذكاء الاصطناعي",
    "הרים מושלגים מאחורי הבניינים ועגורני הבנייה של בטומי — נוף מהמרפסת, עיבוד באמצעות בינה מלאכותית",
    "Schneebedeckte Berge hinter den Gebäuden und Kränen Batumis – Aussicht vom Balkon, KI-Bearbeitung",
  ],
};

const roomDescriptions: Record<string, { names: Seven; descriptions: Seven }> = {
  przedpokoj: {
    names: ["Передпокій", "შემოსასვლელი", "Recibidor", "Antre", "الردهة", "מבואה", "Flur"],
    descriptions: [
      "Вхід до апартаменту: вішак і лавка. З одного боку двері до ванної кімнати, далі — спальна зона з вікном.",
      "ბინის შესასვლელი: საკიდი და სკამი. ერთ მხარეს აბაზანის კარია, უფრო შორს — საძილე სივრცე ფანჯრით.",
      "Entrada del apartamento: un perchero y un banco. A un lado está la puerta del baño, y más adelante la zona de dormitorio con ventana.",
      "Dairenin girişi: askılık ve oturak. Bir tarafta banyo kapısı, ileride pencereli uyuma alanı bulunur.",
      "مدخل الشقة: علاقة ملابس ومقعد. على أحد الجانبين باب الحمام، وفي الداخل منطقة النوم مع نافذة.",
      "הכניסה לדירה: מתלה מעילים וספסל. בצד אחד דלת חדר הרחצה, ובהמשך אזור השינה עם חלון.",
      "Eingang des Apartments: Garderobe und Sitzbank. Auf einer Seite liegt die Badezimmertür, dahinter der Schlafbereich mit Fenster.",
    ],
  },
  dzienna: {
    names: ["Вітальня", "მისაღები", "Zona de estar", "Oturma alanı", "منطقة الجلوس", "אזור הישיבה", "Wohnbereich"],
    descriptions: [
      "Диван (розкладний — для одного дорослого або максимум двох дітей), крісло, столик і велике дзеркало. Від спальної зони його відділяє рухома перегородка з вертикальних рейок.",
      "გასაშლელი დივანი (ერთი ზრდასრულისთვის ან მაქსიმუმ ორი ბავშვისთვის), სავარძელი, მაგიდა და დიდი სარკე. საძინებლისგან მოძრავი ვერტიკალური ლარტყების ტიხარი გამოყოფს.",
      "Un sofá (sofá cama para un adulto o hasta dos niños), un sillón, una mesa y un espejo grande. Un separador móvil de listones verticales lo separa del dormitorio.",
      "Kanepe (bir yetişkin veya en fazla iki çocuk için açılır yatak), koltuk, masa ve büyük ayna. Dikey çıtalardan oluşan hareketli bölme alanı yatak odasından ayırır.",
      "أريكة قابلة للتحويل إلى سرير لشخص بالغ واحد أو طفلين كحدّ أقصى، وكرسي بذراعين وطاولة ومرآة كبيرة. يفصل المنطقة عن غرفة النوم فاصل متحرك من شرائح عمودية.",
      "ספה נפתחת למבוגר אחד או עד שני ילדים, כורסה, שולחן ומראה גדולה. מחיצה ניידת עם שלבים אנכיים מפרידה את האזור מחדר השינה.",
      "Ein Sofa (Schlafsofa für einen Erwachsenen oder bis zu zwei Kinder), Sessel, Tisch und großer Spiegel. Eine bewegliche Wand aus vertikalen Lamellen trennt ihn vom Schlafzimmer.",
    ],
  },
  sypialnia: {
    names: ["Спальня", "საძინებელი", "Dormitorio", "Yatak odası", "غرفة النوم", "חדר שינה", "Schlafzimmer"],
    descriptions: [
      "Велике ліжко 200 × 220 см із м’яким узголів’ям, телевізор і засклені двері на балкон.",
      "დიდი საწოლი 200 × 220 სმ რბილი საზურგით, ტელევიზორი და აივნის მინის კარები.",
      "Cama grande de 200 × 220 cm con cabecero tapizado, televisor y puertas acristaladas al balcón.",
      "Döşemeli başlıklı 200 × 220 cm geniş yatak, televizyon ve balkona açılan cam kapılar.",
      "سرير كبير بمقاس 200 × 220 سم مع لوح رأس مبطّن، وتلفاز وأبواب زجاجية إلى الشرفة.",
      "מיטה גדולה בגודל 200 × 220 ס״מ עם ראש מיטה מרופד, טלוויזיה ודלתות זכוכית למרפסת.",
      "Großes Bett (200 × 220 cm) mit gepolstertem Kopfteil, Fernseher und verglasten Türen zum Balkon.",
    ],
  },
  aneks: {
    names: ["Кухонна зона", "სამზარეულო", "Cocina americana", "Mini mutfak", "المطبخ الصغير", "מטבחון", "Küchenzeile"],
    descriptions: [
      "Кухонні меблі з варильною поверхнею, витяжкою, мийкою та чайником. Духовки, мікрохвильової печі та кавомашини немає.",
      "სამზარეულოს კარადები ქურით, გამწოვით, ნიჟარითა და ჩაიდნით. ღუმელი, მიკროტალღური ღუმელი და ყავის აპარატი არ არის.",
      "Muebles de cocina con placa de cocción, campana extractora, fregadero y hervidor. No hay horno, microondas ni cafetera.",
      "Ocak, davlumbaz, evye ve su ısıtıcılı mutfak dolapları. Mini mutfakta fırın, mikrodalga veya kahve makinesi yoktur.",
      "خزائن تضم موقداً وشفاطاً وحوضاً وغلاية. لا يوجد فرن أو ميكروويف أو ماكينة قهوة في المطبخ الصغير.",
      "ארונות מטבח עם כיריים, קולט אדים, כיור וקומקום. אין במטבחון תנור, מיקרוגל או מכונת קפה.",
      "Küchenzeile mit Kochfeld, Dunstabzugshaube, Spüle und Wasserkocher. Es gibt keinen Backofen, keine Mikrowelle und keine Kaffeemaschine.",
    ],
  },
  lazienka: {
    names: ["Ванна кімната", "აბაზანა", "Baño", "Banyo", "الحمام", "חדר רחצה", "Badezimmer"],
    descriptions: [
      "Душ із тропічною лійкою, умивальник і дзеркало з підсвіткою. Поруч з умивальником — настінний фен для гостей.",
      "წვიმის ტიპის შხაპი, ნიჟარა და განათებული სარკე. ნიჟარასთან სტუმრებისთვის კედელზე დამაგრებული თმის საშრობია.",
      "Ducha con rociador de lluvia, lavabo y espejo iluminado. Junto al lavabo hay un secador de pelo montado en la pared a disposición de los huéspedes.",
      "Yağmur duş başlığı, lavabo ve aydınlatmalı ayna. Lavabonun yanında konukların kullanabileceği duvara monte saç kurutma makinesi bulunur.",
      "دش برأس مطري وحوض غسيل ومرآة مضاءة. يتوفر للضيوف مجفّف شعر مثبت على الحائط بجانب الحوض.",
      "מקלחת עם ראש גשם, כיור ומראה מוארת. ליד הכיור יש מייבש שיער המותקן על הקיר לרשות האורחים.",
      "Dusche mit Regenduschkopf, Waschbecken und beleuchtetem Spiegel. Neben dem Waschbecken steht den Gästen ein wandmontierter Haartrockner zur Verfügung.",
    ],
  },
  balkon: {
    names: ["Балкон і краєвид", "აივანი და ხედი", "Balcón y vistas", "Balkon ve manzara", "الشرفة والإطلالة", "מרפסת ונוף", "Balkon und Aussicht"],
    descriptions: [
      `Балкон площею близько ${apartmentArea.balconyM2} м² із краєвидом на Кавказькі гори. Фото оброблено ШІ: гори підкреслено й трохи збільшено, тому масштаб ілюстративний. Поблизу видно будівельні роботи.`,
      `აივანი დაახლოებით ${apartmentArea.balconyM2} მ² ფართობით და კავკასიონის მთების ხედით. ფოტოები ხელოვნური ინტელექტით დამუშავდა: მთები გამოიკვეთა და ოდნავ გადიდდა; ხედის მასშტაბი საილუსტრაციოა. ახლომახლო მიმდინარე მშენებლობები ჩანს.`,
      `Balcón de unos ${apartmentArea.balconyM2} m² con vistas a las montañas del Cáucaso. Las imágenes se retocaron con IA para realzar y ampliar ligeramente las montañas; la escala es ilustrativa. Se ven obras en las inmediaciones.`,
      `Yaklaşık ${apartmentArea.balconyM2} m² büyüklüğünde Kafkas Dağları manzaralı balkon. Fotoğraflar yapay zekâ ile düzenlenmiş; dağlar vurgulanıp biraz büyütülmüştür. Manzaranın ölçeği örnek niteliğindedir. Yakında devam eden inşaatlar görünür.`,
      `شرفة بمساحة نحو ${apartmentArea.balconyM2} م² تطلّ على جبال القوقاز. عولجت الصور بالذكاء الاصطناعي لإبراز الجبال وتكبيرها قليلاً، لذا فإن مقياس المنظر توضيحي. تظهر في الجوار أعمال بناء جارية.`,
      `מרפסת בשטח של כ-${apartmentArea.balconyM2} מ״ר עם נוף להרי הקווקז. התמונות עובדו באמצעות בינה מלאכותית כדי להדגיש ולהגדיל מעט את ההרים; קנה המידה להמחשה בלבד. באזור נראים אתרי בנייה פעילים.`,
      `Balkon von etwa ${apartmentArea.balconyM2} m² mit Blick auf das Kaukasusgebirge. Die Fotos wurden mit KI bearbeitet, um die Berge hervorzuheben und geringfügig zu vergrößern. Der Maßstab dient der Veranschaulichung. Laufende Bauarbeiten in der Umgebung sind sichtbar.`,
    ],
  },
};

export function getExtraPhotoAlt(locale: ExtraLocale, file: string): string | undefined {
  return photoDescriptions[file]?.[extraLocales.indexOf(locale)];
}

export function getExtraRoom(locale: ExtraLocale, id: string): { name: string; description: string } | undefined {
  const room = roomDescriptions[id];
  const index = extraLocales.indexOf(locale);
  if (!room) return undefined;
  return { name: room.names[index], description: room.descriptions[index] };
}

// Krótkie podpisy planu (nie ucinamy nazw w losowym miejscu przy pierwszej spacji).
const planOrder = ["pl", "en", "ru", ...extraLocales] as const;
type Ten = readonly [string, string, string, string, string, string, string, string, string, string];
const planLabels: Record<string, Ten> = {
  przedpokoj: ["Przedpokój", "Hallway", "Прихожая", "Передпокій", "ჰოლი", "Entrada", "Antre", "الردهة", "מבואה", "Flur"],
  dzienna: ["Salon", "Living", "Гостиная", "Вітальня", "მისაღები", "Salón", "Salon", "الجلوس", "סלון", "Wohnen"],
  sypialnia: ["Sypialnia", "Bedroom", "Спальня", "Спальня", "საძინებელი", "Dormitorio", "Yatak odası", "النوم", "שינה", "Schlafen"],
  aneks: ["Aneks", "Kitchen", "Кухня", "Кухня", "სამზარეულო", "Cocina", "Mutfak", "المطبخ", "מטבחון", "Küche"],
  lazienka: ["Łazienka", "Bathroom", "Ванная", "Ванна", "აბაზანა", "Baño", "Banyo", "الحمام", "רחצה", "Bad"],
  balkon: ["Balkon", "Balcony", "Балкон", "Балкон", "აივანი", "Balcón", "Balkon", "الشرفة", "מרפסת", "Balkon"],
};

export function roomPlanLabel(locale: Locale, id: string, name: string): string {
  return planLabels[id]?.[planOrder.indexOf(locale)] ?? name;
}
