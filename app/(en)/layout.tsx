import type { ReactNode } from "react";
import "@/styles/fonts.css";
import "@/styles/site.ltr.css";

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" dir="ltr">
      <body className="ehf-header ast-desktop ast-page-builder-template ast-hfb-header elementor-template-full-width elementor-kit-4 elementor-page">
        {children}
      </body>
    </html>
  );
}
