import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("ru").meta.guideTitle,
  description: getUi("ru").meta.guideDescription,
  alternates: alternates("guide", "ru"),
};

export default function GuidePageRu() {
  return <GuideView locale="ru" />;
}
