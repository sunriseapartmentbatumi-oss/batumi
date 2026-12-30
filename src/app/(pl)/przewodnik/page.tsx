import type { Metadata } from "next";
import { GuideView } from "@/components/views/guide-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("guide", "pl", getUi("pl").meta.guideTitle, getUi("pl").meta.guideDescription);

export default function GuidePage() {
  return <GuideView locale="pl" />;
}
