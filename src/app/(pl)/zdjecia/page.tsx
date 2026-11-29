import type { Metadata } from "next";
import { PhotosView } from "@/components/views/photos-view";
import { alternates, getUi } from "@/lib/i18n";

export const metadata: Metadata = {
  title: getUi("pl").meta.photosTitle,
  alternates: alternates("photos", "pl"),
};

export default function PhotoCreditsPage() {
  return <PhotosView locale="pl" />;
}
