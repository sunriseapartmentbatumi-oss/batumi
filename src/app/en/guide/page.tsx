import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("guide", "en", getUi("en").meta.guideTitle, getUi("en").meta.guideDescription);

export default function GuidePageEn() {
  return <GuideView locale="en" />;
}
