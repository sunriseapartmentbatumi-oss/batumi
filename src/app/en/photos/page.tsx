import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("en").meta.photosTitle,
  alternates: alternates("photos", "en"),
};

export default function PhotoCreditsPageEn() {
  return <PhotosView locale="en" />;
}
