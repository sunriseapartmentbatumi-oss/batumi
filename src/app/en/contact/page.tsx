import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("contact", "en", getUi("en").meta.contactTitle, getUi("en").meta.contactDescription);

export default function ContactPageEn() {
  return <ContactView locale="en" />;
}
