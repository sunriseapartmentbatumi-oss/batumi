import { Manrope, Cormorant_Garamond } from "next/font/google";

const body = Manrope({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-body-src" });
const heading = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500", "600", "700"], display: "swap", variable: "--font-head-src" });

export const fontClass = `${body.variable} ${heading.variable}`;
