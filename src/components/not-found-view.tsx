import Link from "next/link";
import { routePath, type Locale } from "@/lib/i18n";
import { notFoundText } from "@/lib/not-found-text";
import { ShrugIllustration } from "./shrug-illustration";

export function NotFoundView({ locale }: { locale: Locale }) {
  const t = notFoundText[locale];
  return (
    <main className="page not-found">
      <ShrugIllustration label={t.alt} />
      <h1>{t.title}</h1>
      <p className="not-found-lead">{t.lead}</p>
      <p>{t.note}</p>
      <p className="not-found-actions">
        <Link className="btn" href={routePath("home", locale)}>{t.home}</Link>
        <Link className="btn btn-submit" href={routePath("booking", locale)}>{t.book}</Link>
      </p>
    </main>
  );
}
