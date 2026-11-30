import type { Metadata } from "next";
import { BookingView } from "@/components/views/booking-view";
import { alternates, getUi } from "@/lib/i18n";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getUi("pl").meta.bookingTitle,
  description: getUi("pl").meta.bookingDescription,
  alternates: alternates("booking", "pl"),
};

export default async function BookingPage() {
  return <BookingView locale="pl" />;
}
