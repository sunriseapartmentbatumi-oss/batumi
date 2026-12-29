import type { Metadata } from "next";
import { BookingView } from "@/components/views/booking-view";
import { alternates, getUi } from "@/lib/i18n";
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: getUi("ru").meta.bookingTitle,
  description: getUi("ru").meta.bookingDescription,
  alternates: alternates("booking", "ru"),
};

export default async function BookingPageRu({ searchParams }: { searchParams: Promise<{ check_in?: string | string[]; check_out?: string | string[] }> }) {
  const { check_in, check_out } = await searchParams;
  const requested = typeof check_in === "string" && typeof check_out === "string" ? { checkIn: check_in, checkOut: check_out } : undefined;
  return <BookingView locale="ru" requested={requested} />;
}
