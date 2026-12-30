import type { ReactNode } from "react";
import { fontClass } from "@/components/fonts";
import { getUi } from "@/lib/i18n";
import "../globals.css";

const isProd = process.env.VERCEL_ENV === "production";

// Osobny root layout panelu: bez publicznego nagłówka i stopki gościa.
export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className={fontClass}>
      <body>
        {!isProd && <div className="banner">{getUi("pl").banner}</div>}
        {children}
      </body>
    </html>
  );
}
