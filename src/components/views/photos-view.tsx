import { getUi, type Locale } from "@/lib/i18n";

export function PhotosView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).photos;
  return (
    <main className="band">
      <div className="wrap">
        <h1>{ui.title}</h1>
        <p>{ui.intro}</p>
      </div>
    </main>
  );
}
