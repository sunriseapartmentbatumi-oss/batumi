import type { Metadata } from "next";
import { StatusView } from "@/components/views/status-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("pl").meta.statusTitle,
  robots: { index: false },
  alternates: alternates("status", "pl"),
};

export default function StatusPage() {
  return <StatusView locale="pl" />;
}
