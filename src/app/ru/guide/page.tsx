import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("guide", "ru", getUi("ru").meta.guideTitle, getUi("ru").meta.guideDescription);

export default function GuidePageRu() {
  return <GuideView locale="ru" />;
}
