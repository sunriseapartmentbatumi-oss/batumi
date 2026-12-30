"use client";
import { useParams } from "next/navigation";
import { ErrorView } from "@/components/error-view";
import { isExtraLocale } from "@/lib/languages";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  return <ErrorView locale={isExtraLocale(lang) ? lang : "en"} reset={reset} />;
}
