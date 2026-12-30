import { notFound } from "next/navigation";
import { StatusView } from "@/components/views/status-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { title:getUi(lang).meta.statusTitle,robots:{index:false,follow:false} };
}
export default async function Page({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return <StatusView locale={lang} />;
}
