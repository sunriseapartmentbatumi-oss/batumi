import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { getUi, pageMetadata } from "@/lib/i18n";

export const metadata: Metadata = pageMetadata("photos", "pl", getUi("pl").meta.photosTitle, getUi("pl").meta.photosDescription);

export default function PhotoCreditsPage() {
  return <PhotosView locale="pl" />;
}
