import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("en").meta.contactTitle,
  description: getUi("en").meta.contactDescription,
  alternates: alternates("contact", "en"),
};

export default function ContactPageEn() {
  return <ContactView locale="en" />;
}
