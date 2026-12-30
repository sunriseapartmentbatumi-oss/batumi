import { describe, expect, it } from "vitest";
import { publicReviewsSchema, reviewSchema } from "./contract";

const sample = { rating: "5", name: "", text: "Test techniczny formularza (bez zapisu)", locale: "pl", consent: "yes" };
describe("formularz opinii", () => {
  it("przyjmuje poprawny tekst i anonimowy pseudonim", () => {
    const result = reviewSchema.safeParse(sample);
    expect(result.success && result.data.rating).toBe(5);
  });
  it("wymaga oceny, tekstu, jawnego potwierdzenia publikacji i obsługiwanego języka", () => {
    for (const patch of [{rating:"6"}, {rating:"0"}, {text:" "}, {consent:"no"}, {locale:"zz"}, {name:"x".repeat(41)}, {text:"x".repeat(1501)}]) {
      expect(reviewSchema.safeParse({...sample,...patch}).success).toBe(false);
    }
  });
  it("odrzuca jawne dane kontaktowe i odsyłacze", () => {
    for (const text of ["Pisz na xx@example.org", "https://example.org", "Telefon +48 123-456-789"]) {
      expect(reviewSchema.safeParse({...sample,text}).success).toBe(false);
    }
    expect(reviewSchema.safeParse({...sample,name:"x@example.org"}).success).toBe(false);
  });
  it("nie myli dat pobytu z numerem telefonu", () => {
    for (const text of ["Pobyt rozpoczął się 2027-01-04", "Pobyt był w dniu 04.01.2027", "Pobyt 04.01.2027; telefon +48 123-456-789"]) {
      expect(reviewSchema.safeParse({...sample,text}).success).toBe(!text.includes("telefon"));
    }
  });
  it("akceptuje język gościa, niezależnie od języka strony", () => {
    expect(reviewSchema.safeParse({...sample, locale:"ar", text:"نص اختبار تقني فقط"}).success).toBe(true);
  });
  it("akceptuje pustą listę bez fikcyjnych opinii; odrzuca złą strukturę", () => {
    expect(publicReviewsSchema.safeParse([]).success).toBe(true);
    expect(publicReviewsSchema.safeParse([{ rating: 7 }]).success).toBe(false);
  });
});
