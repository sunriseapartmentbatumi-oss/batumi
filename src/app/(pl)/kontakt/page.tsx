import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("pl").meta.contactTitle,
  description: getUi("pl").meta.contactDescription,
  alternates: alternates("contact", "pl"),
};

export default function ContactPage() {
  return <ContactView locale="pl" />;
}
