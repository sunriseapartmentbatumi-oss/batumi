import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("pl").meta.guideTitle,
  description: getUi("pl").meta.guideDescription,
  alternates: alternates("guide", "pl"),
};

export default function GuidePage() {
  return <GuideView locale="pl" />;
}
