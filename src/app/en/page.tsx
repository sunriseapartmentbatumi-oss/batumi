import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("home", "en", undefined, getUi("en").meta.siteDescription);

export default function HomePageEn() {
  return <HomeView locale="en" />;
}
