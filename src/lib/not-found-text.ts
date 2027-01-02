import type { Locale } from "@/lib/languages";

export type NotFoundText = {
  title: string;
  lead: string;
  note: string;
  home: string;
  book: string;
  alt: string;
  errorTitle: string;
  errorNote: string;
  retry: string;
};

// Komplet komunikatów błędów i stron 404 we wszystkich językach.
export const notFoundText: Record<Locale, NotFoundText> = {
  pl: { title: "404 – Nic tu nie ma", lead: "Nawet Gruzin nie wie, gdzie to poszło.", note: "Strona, której szukasz, nie istnieje albo została przeniesiona.", home: "Wróć na stronę główną", book: "Zarezerwuj termin", alt: "Ilustracja: uśmiechnięty mężczyzna w berecie wzrusza ramionami. W dymku po gruzińsku: nie wiem.", errorTitle: "Coś poszło nie tak", errorNote: "Spróbuj ponownie za chwilę. Jeśli problem wraca, napisz do nas.", retry: "Spróbuj ponownie" },
  en: { title: "404 – Nothing here", lead: "Not even a Georgian knows where it went.", note: "The page you are looking for does not exist or has moved.", home: "Back to the home page", book: "Book your dates", alt: "Illustration: a smiling man in a beret shrugging. The speech bubble says in Georgian: I don't know.", errorTitle: "Something went wrong", errorNote: "Please try again in a moment. If it keeps happening, write to us.", retry: "Try again" },
  ru: { title: "404 — Здесь ничего нет", lead: "Даже грузин не знает, куда это делось.", note: "Страница, которую вы ищете, не существует или была перемещена.", home: "Вернуться на главную", book: "Забронировать даты", alt: "Иллюстрация: улыбающийся мужчина в берете пожимает плечами. В облачке по-грузински: не знаю.", errorTitle: "Что-то пошло не так", errorNote: "Попробуйте ещё раз через минуту. Если ошибка повторяется, напишите нам.", retry: "Повторить" },
  uk: { title: "404 – Тут нічого немає", lead: "Навіть грузин не знає, куди це поділося.", note: "Сторінки не існує або її переміщено.", home: "На головну", book: "Забронювати дати", alt: "Ілюстрація: усміхнений чоловік у береті знизує плечима. У бульбашці грузинською: не знаю.", errorTitle: "Щось пішло не так", errorNote: "Спробуйте ще раз за хвилину. Якщо проблема повториться, напишіть нам.", retry: "Спробувати ще раз" },
  ka: { title: "404 – აქ არაფერია", lead: "ქართველმაც კი არ იცის, სად წავიდა.", note: "გვერდი არ არსებობს ან გადატანილია.", home: "მთავარ გვერდზე", book: "თარიღების დაჯავშნა", alt: "ილუსტრაცია: მოღიმარი კაცი ბერეტით იჩეჩავს მხრებს. ბუშტში წერია: არ ვიცი.", errorTitle: "რაღაც არასწორად წავიდა", errorNote: "სცადეთ ერთ წუთში თავიდან. თუ პრობლემა განმეორდება, მოგვწერეთ.", retry: "თავიდან ცდა" },
  es: { title: "404 – Aquí no hay nada", lead: "Ni siquiera un georgiano sabe adónde fue a parar.", note: "La página no existe o ha cambiado de lugar.", home: "Volver al inicio", book: "Reservar fechas", alt: "Ilustración: un hombre sonriente con boina se encoge de hombros. El bocadillo dice en georgiano: no lo sé.", errorTitle: "Algo salió mal", errorNote: "Inténtalo de nuevo en un momento. Si el problema se repite, escríbenos.", retry: "Reintentar" },
  tr: { title: "404 – Burada hiçbir şey yok", lead: "Bir Gürcü bile nereye gittiğini bilmiyor.", note: "Sayfa mevcut değil veya taşınmış.", home: "Ana sayfaya dön", book: "Tarih ayırt", alt: "Çizim: bereli, gülümseyen bir adam omuz silkiyor. Konuşma balonunda Gürcüce: bilmiyorum.", errorTitle: "Bir şeyler ters gitti", errorNote: "Lütfen biraz sonra tekrar deneyin. Sorun devam ederse bize yazın.", retry: "Tekrar dene" },
  ar: { title: "404 – لا شيء هنا", lead: "حتى الجورجي لا يعرف أين ذهبت.", note: "الصفحة غير موجودة أو تم نقلها.", home: "العودة إلى الرئيسية", book: "احجز موعدك", alt: "رسم: رجل مبتسم يرتدي قبعة يهز كتفيه. في الفقاعة بالجورجية: لا أعرف.", errorTitle: "حدث خطأ ما", errorNote: "يرجى المحاولة مرة أخرى بعد قليل. إذا تكررت المشكلة، راسلنا.", retry: "حاول مرة أخرى" },
  he: { title: "404 – אין כאן כלום", lead: "אפילו גאורגי לא יודע לאן זה הלך.", note: "הדף אינו קיים או שהועבר.", home: "חזרה לדף הבית", book: "הזמנת תאריכים", alt: "איור: גבר מחייך בכומתה מושך בכתפיו. בבועה בגאורגית: אני לא יודע.", errorTitle: "משהו השתבש", errorNote: "נסו שוב בעוד רגע. אם הבעיה חוזרת, כתבו לנו.", retry: "נסו שוב" },
  de: { title: "404 – Hier ist nichts", lead: "Nicht einmal ein Georgier weiß, wo es hin ist.", note: "Die Seite existiert nicht oder wurde verschoben.", home: "Zur Startseite", book: "Termin buchen", alt: "Illustration: ein lächelnder Mann mit Baskenmütze zuckt mit den Schultern. Die Sprechblase sagt auf Georgisch: Ich weiß es nicht.", errorTitle: "Etwas ist schiefgelaufen", errorNote: "Bitte versuchen Sie es gleich noch einmal. Falls das Problem erneut auftritt, schreiben Sie uns.", retry: "Erneut versuchen" },
  fr: {"title": "404 – Il n’y a rien ici", "lead": "Même un Géorgien ne sait pas où c’est passé.", "note": "La page que vous recherchez n’existe pas ou a été déplacée.", "home": "Retour à l’accueil", "book": "Réserver vos dates", "alt": "Illustration : un homme souriant en béret hausse les épaules. La bulle dit en géorgien : je ne sais pas.", "errorTitle": "Une erreur est survenue", "errorNote": "Réessayez dans un instant. Si le problème persiste, écrivez-nous.", "retry": "Réessayer"},
  ja: {"title": "404 – ここには何もありません", "lead": "ジョージアの人にもどこへ行ったのか分かりません。", "note": "お探しのページは存在しないか移動しました。", "home": "ホームに戻る", "book": "日程を予約する", "alt": "イラスト：ベレー帽の笑顔の男性が肩をすくめています。吹き出しにはジョージア語で「分かりません」と書いてあります。", "errorTitle": "問題が発生しました", "errorNote": "時間をおいて再試行してください。問題が続く場合はお問い合わせください。", "retry": "再試行"},
  zh: {"title": "404 – 这里什么也没有", "lead": "连格鲁吉亚人也不知道它去哪儿了。", "note": "您查找的页面不存在或已被移走。", "home": "返回首页", "book": "预订日期", "alt": "插图：戴贝雷帽的微笑男子耸肩。对话框中的格鲁吉亚语意为“不知道”。", "errorTitle": "出现错误", "errorNote": "请稍后重试。如问题持续，请联系我们。", "retry": "重试"},
  nb: {"title": "404 – Her var det tomt", "lead": "Selv en georgier vet ikke hvor det ble av.", "note": "Siden du leter etter finnes ikke eller er flyttet.", "home": "Tilbake til forsiden", "book": "Bestill datoene dine", "alt": "Illustrasjon: en smilende mann i beret trekker på skuldrene. Snakkeboblen sier på georgisk: Jeg vet ikke.", "errorTitle": "Det oppstod en feil", "errorNote": "Prøv igjen om et øyeblikk. Hvis problemet vedvarer, skriv til oss.", "retry": "Prøv igjen"},
};
