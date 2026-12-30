import Link from "next/link";
import { StatusForm } from "@/app/(pl)/rezerwacja/status/form";
import { getUi, routePath, type Locale } from "@/lib/i18n";

export function StatusView({ locale }: { locale: Locale }) {
  const ui = getUi(locale).statusPage;
  return (
    <main className="page">
      <h1>{ui.title}</h1>
      <p>{ui.intro}</p>
      <StatusForm locale={locale} />
      <p><Link href={routePath("booking", locale)}>{ui.back}</Link></p>
    </main>
  );
}
