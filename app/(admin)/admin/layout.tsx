import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/fonts.css";
import "@/styles/admin.css";

export const metadata: Metadata = { title: "Sky Colors admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
