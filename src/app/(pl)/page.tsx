import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("home", "pl", undefined, getUi("pl").meta.siteDescription);

export default function HomePage() {
  return <HomeView locale="pl" />;
}
