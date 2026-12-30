import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("home", "ru", undefined, getUi("ru").meta.siteDescription);

export default function HomePageRu() {
  return <HomeView locale="ru" />;
}
