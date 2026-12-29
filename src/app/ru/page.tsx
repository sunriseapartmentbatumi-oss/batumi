import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("home", "ru") };

export default function HomePageRu() {
  return <HomeView locale="ru" />;
}
