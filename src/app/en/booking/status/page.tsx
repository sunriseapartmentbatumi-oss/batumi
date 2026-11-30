import type { Metadata } from "next";
import { StatusView } from "@/components/views/status-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("en").meta.statusTitle,
  robots: { index: false },
  alternates: alternates("status", "en"),
};

export default function StatusPageEn() {
  return <StatusView locale="en" />;
}
