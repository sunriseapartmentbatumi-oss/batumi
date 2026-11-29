import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("en").meta.guideTitle,
  description: getUi("en").meta.guideDescription,
  alternates: alternates("guide", "en"),
};

export default function GuidePageEn() {
  return <GuideView locale="en" />;
}
