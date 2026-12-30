import type { Metadata } from "next";
import { BookingView } from "@/components/views/booking-view";
import { getUi, pageMetadata } from "@/lib/i18n";
export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMetadata("booking", "en", getUi("en").meta.bookingTitle, getUi("en").meta.bookingDescription);

export default async function BookingPageEn({ searchParams }: { searchParams: Promise<{ check_in?: string | string[]; check_out?: string | string[] }> }) {
  const { check_in, check_out } = await searchParams;
  const requested = typeof check_in === "string" && typeof check_out === "string" ? { checkIn: check_in, checkOut: check_out } : undefined;
  return <BookingView locale="en" requested={requested} />;
}
