import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "latin-ext", "cyrillic"], display: "swap" });

export const fontClass = manrope.className;
