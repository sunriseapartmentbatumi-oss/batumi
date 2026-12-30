import { notFound } from "next/navigation";
import { GuideView } from "@/components/views/guide-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { title:getUi(lang).meta.guideTitle,description:getUi(lang).meta.guideDescription,robots:{index:false,follow:false} };
}
export default async function Page({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return <GuideView locale={lang} />;
}
