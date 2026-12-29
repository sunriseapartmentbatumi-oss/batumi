import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("ru").meta.photosTitle,
  alternates: alternates("photos", "ru"),
};

export default function PhotoCreditsPageRu() {
  return <PhotosView locale="ru" />;
}
