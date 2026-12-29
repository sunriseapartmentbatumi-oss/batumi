import type { Metadata } from "next";
import { BookingView } from "@/components/views/booking-view";
import { alternates, getUi } from "@/lib/i18n";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getUi("pl").meta.bookingTitle,
  description: getUi("pl").meta.bookingDescription,
  alternates: alternates("booking", "pl"),
};

export default async function BookingPage({ searchParams }: { searchParams: Promise<{ check_in?: string | string[]; check_out?: string | string[] }> }) {
  const { check_in, check_out } = await searchParams;
  const requested = typeof check_in === "string" && typeof check_out === "string" ? { checkIn: check_in, checkOut: check_out } : undefined;
  return <BookingView locale="pl" requested={requested} />;
}
