import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("photos", "ru", getUi("ru").meta.photosTitle, getUi("ru").meta.photosDescription);

export default function PhotoCreditsPageRu() {
  return <PhotosView locale="ru" />;
}
