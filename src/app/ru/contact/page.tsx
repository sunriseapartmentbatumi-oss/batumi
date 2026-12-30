import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("contact", "ru", getUi("ru").meta.contactTitle, getUi("ru").meta.contactDescription);

export default function ContactPageRu() {
  return <ContactView locale="ru" />;
}
