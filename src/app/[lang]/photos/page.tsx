import { notFound } from "next/navigation";
import { PhotosView } from "@/components/views/photos-view";
import { isExtraLocale } from "@/lib/languages";
import { getUi } from "@/lib/i18n";
export async function generateMetadata({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return { title:getUi(lang).meta.photosTitle,description:getUi(lang).meta.photosDescription,robots:{index:false,follow:false} };
}
export default async function Page({params}:{params:Promise<{lang:string}>}) {
 const {lang} = await params;
 if (!isExtraLocale(lang)) notFound();
 return <PhotosView locale={lang} />;
}
