import type { ReactNode } from "react";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductPopups from "@/components/ProductPopups";
import WhatsAppButton from "@/components/WhatsAppButton";
import { type Lang, site } from "@/content/site";

/** Header, footer and floating buttons shared by all pages. */
export default function Page({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <a className="skip-link screen-reader-text" href="#content">
        {site[lang].skip}
      </a>
      <div id="page" className="hfeed site">
        <Header lang={lang} />
        <div id="content" className="site-content">
          <div className="ast-container">
            <div className="elementor elementor-1648">{children}</div>
          </div>
        </div>
        <Footer lang={lang} />
      </div>
      <BackToTop />
      <ProductPopups lang={lang} />
      <WhatsAppButton />
    </>
  );
}
