import { notFound } from "next/navigation";
import { HomeView } from "@/components/views/home-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { description:getUi(lang).meta.siteDescription,robots:{index:false,follow:false} };
}
export default async function Page({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return <HomeView locale={lang} />;
}
