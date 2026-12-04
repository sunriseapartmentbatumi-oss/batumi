import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminBar } from "@/components/admin-bar";

export const metadata: Metadata = { title: "Panel administracyjny", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="page admin">
      <AdminBar />
      {children}
    </div>
  );
}
