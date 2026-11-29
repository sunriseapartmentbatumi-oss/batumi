import { DM_Sans, Fraunces } from "next/font/google";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-body-src" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-head-src" });

export const fontClass = `${dmSans.variable} ${fraunces.variable}`;
