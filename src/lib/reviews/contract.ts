import { z } from "zod";
import { locales } from "@/lib/languages";

export const REVIEW_MIN = 10;
export const REVIEW_MAX = 1500;
export const REVIEW_NAME_MAX = 40;

// Opinie są tekstem, nie kanałem kontaktu ani miejscem na adresy i reklamy.
export function containsContact(value: string) {
  if (/(?:https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[^\s@]+)/iu.test(value)) return true;
  // Daty pobytu nie są numerami telefonu.
  const withoutDates = value.replace(/\b(?:\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{4})\b/g, " ");
  return /(?:\+?\d[\s().-]*){8,}/u.test(withoutDates);
}

const clean = (value: string) => !containsContact(value) && !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value);
export const reviewSchema = z.object({
  rating: z.string().regex(/^[1-5]$/).transform(Number),
  name: z.string().trim().max(REVIEW_NAME_MAX).refine(clean),
  text: z.string().trim().min(REVIEW_MIN).max(REVIEW_MAX).refine(clean),
  locale: z.enum(locales),
  consent: z.literal("yes"),
});

export const publicReviewSchema = z.object({
  id: z.string().uuid(),
  display_name: z.string().nullable(),
  rating: z.number().int().min(1).max(5),
  body: z.string(),
  locale: z.enum(locales),
  published_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
export const publicReviewsSchema = z.array(publicReviewSchema);
export type PublicReview = z.infer<typeof publicReviewSchema>;
export const reviewStatuses = ["pending", "published", "rejected"] as const;
export type ReviewStatus = (typeof reviewStatuses)[number];
export type ReviewResult = "submitted" | "invalid" | "rateLimited" | "unavailable";
