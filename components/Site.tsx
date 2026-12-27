import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ProductPopups from "@/components/ProductPopups";
import WhatsAppButton from "@/components/WhatsAppButton";
import HomePage from "@/components/home";
import { type Lang, type SiteContent, SKIP_LINK } from "@/content";

/** The whole page. Also used by the admin panel to preview unsaved changes. */
export default function Site({ lang, content }: { lang: Lang; content: SiteContent }) {
  return (
    <>
      <a className="skip-link screen-reader-text" href="#content">
        {SKIP_LINK[lang]}
      </a>
      <div id="page" className="hfeed site">
        <Header lang={lang} content={content} />
        <div id="content" className="site-content">
          <div className="ast-container">
            <div className="elementor elementor-1648">
              <HomePage content={content} />
            </div>
          </div>
        </div>
        <Footer lang={lang} content={content} />
      </div>
      <BackToTop />
      <ProductPopups boxes={content.products.boxes} />
      <WhatsAppButton phone={content.general.chatPhone} />
    </>
  );
}
