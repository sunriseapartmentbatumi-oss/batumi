import { Manrope } from "next/font/google";

const manrope = Manrope({ subsets: ["latin", "latin-ext"], display: "swap" });

export const fontClass = manrope.className;
