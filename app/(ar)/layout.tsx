import type { ReactNode } from "react";
import "@/styles/fonts.css";
import "@/styles/site.rtl.css";

export default function ArabicLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="rtl ehf-header ast-desktop ast-page-builder-template ast-hfb-header elementor-template-full-width elementor-kit-4 elementor-page">
        {children}
      </body>
    </html>
  );
}
