import type { Metadata } from "next";
import { ContactView } from "@/components/views/contact-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("contact", "pl", getUi("pl").meta.contactTitle, getUi("pl").meta.contactDescription);

export default function ContactPage() {
  return <ContactView locale="pl" />;
}
