import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("photos", "en", getUi("en").meta.photosTitle, getUi("en").meta.photosDescription);

export default function PhotoCreditsPageEn() {
  return <PhotosView locale="en" />;
}
