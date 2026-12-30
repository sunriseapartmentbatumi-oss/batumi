import { notFound } from "next/navigation";
import { BookingView } from "@/components/views/booking-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export const dynamic = "force-dynamic";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { title:getUi(lang).meta.bookingTitle,description:getUi(lang).meta.bookingDescription,robots:{index:false,follow:false} };
}
export default async function Page({params,searchParams}:{params:Promise<{lang:string}>;searchParams:Promise<{check_in?:string|string[];check_out?:string|string[]}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 const {check_in,check_out}=await searchParams;
 const requested=typeof check_in==="string"&&typeof check_out==="string"?{checkIn:check_in,checkOut:check_out}:undefined;
 return <BookingView locale={lang} requested={requested} />;
}
