export const BATUMI_TIME_ZONE = "Asia/Tbilisi";

export const mealLabels = {
  breakfast: ["Pora na śniadanie", "Breakfast time", "Время завтрака"],
  lunch: ["Pora na lunch", "Lunchtime", "Время обеда"],
  afternoon: ["Pora na obiad", "Afternoon meal", "Время полдника"],
  supper: ["Pora na kolację", "Dinner time", "Время ужина"],
  night: ["Spokojna noc", "A peaceful night", "Спокойной ночи"],
} as const;

export type MealPeriod = keyof typeof mealLabels;

const localHour = new Intl.DateTimeFormat("en-GB", {
  timeZone: BATUMI_TIME_ZONE, hour: "2-digit", hourCycle: "h23",
});

/** Illustrative meal times, not local business or meal service hours. */
export function mealPeriod(date: Date): MealPeriod {
  const hour = Number(localHour.format(date));
  if (hour < 6 || hour >= 23) return "night";
  if (hour < 11) return "breakfast";
  if (hour < 14) return "lunch";
  if (hour < 18) return "afternoon";
  return "supper";
}

/** Normalized lunar illumination mask: the same phase at any rendered diameter. */
export function moonIlluminationPolygon(fraction: number, waxing: boolean): string {
  const lit = Math.max(0, Math.min(1, fraction));
  const sign = waxing ? 1 : -1;
  const samples = 48;
  const point = (index: number, horizontal: number) => {
    const angle = Math.PI * index / samples;
    const x = 50 + horizontal * 50 * Math.sin(angle);
    const y = 50 - 50 * Math.cos(angle);
    return `${x.toFixed(3)}% ${y.toFixed(3)}%`;
  };
  const limb = Array.from({ length: samples + 1 }, (_, i) => point(i, sign));
  const terminator = Array.from({ length: samples + 1 }, (_, i) => point(samples - i, sign * (1 - 2 * lit)));
  return `polygon(${[...limb, ...terminator].join(", ")})`;
}
