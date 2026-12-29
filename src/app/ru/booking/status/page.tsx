import type { Metadata } from "next";
import { StatusView } from "@/components/views/status-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("ru").meta.statusTitle,
  robots: { index: false },
  alternates: alternates("status", "ru"),
};

export default function StatusPageRu() {
  return <StatusView locale="ru" />;
}
