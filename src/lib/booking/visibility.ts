// Sekcja "Zajęte terminy" jest widoczna tylko poza produkcją (staging/Preview/dev).
export function showUnavailableRanges(env: string | undefined = process.env.VERCEL_ENV): boolean {
  return env !== "production";
}
