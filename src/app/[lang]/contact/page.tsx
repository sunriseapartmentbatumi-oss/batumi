import { notFound } from "next/navigation";
import { ContactView } from "@/components/views/contact-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { title:getUi(lang).meta.contactTitle,description:getUi(lang).meta.contactDescription,robots:{index:false,follow:false} };
}
export default async function Page({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return <ContactView locale={lang} />;
}
