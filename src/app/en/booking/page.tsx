import type { Metadata } from "next";
import { BookingView } from "@/components/views/booking-view";
import { alternates, getUi } from "@/lib/i18n";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getUi("en").meta.bookingTitle,
  description: getUi("en").meta.bookingDescription,
  alternates: alternates("booking", "en"),
};

export default async function BookingPageEn() {
  return <BookingView locale="en" />;
}
