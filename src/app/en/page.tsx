import type { Metadata } from "next";
import { HomeView } from "@/components/views/home-view";
import { alternates } from "@/lib/i18n";

export const metadata: Metadata = { alternates: alternates("home", "en") };

export default function HomePageEn() {
  return <HomeView locale="en" />;
}
