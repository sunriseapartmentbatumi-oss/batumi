import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("ru").meta.contactTitle,
  description: getUi("ru").meta.contactDescription,
  alternates: alternates("contact", "ru"),
};

export default function ContactPageRu() {
  return <ContactView locale="ru" />;
}
