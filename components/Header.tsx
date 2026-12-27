"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button, Container, Picture, Widget } from "@/components/ui";
import { HOME_URL, type Lang, type SiteContent, whatsapp } from "@/content";
import { asset, cx, withBase } from "@/lib/cx";

const LANGUAGES = { ar: "Arabic", en: "English" } as const;

export default function Header({ lang, content }: { lang: Lang; content: SiteContent }) {
  const { general, menu } = content;
  const other: Lang = lang === "ar" ? "en" : "ar";

  const nav = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [languages, setLanguages] = useState(false);
  const [left, setLeft] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1024px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Below 1025px the menu opens as a full-width panel under the header.
  useEffect(() => {
    if (!open) return;
    const place = () => setLeft(-(nav.current!.offsetParent as HTMLElement).getBoundingClientRect().left);
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [open]);

  return (
    <header id="masthead">
      <div className="elementor elementor-660">
        <Container id="cee7512" parent>
          <Container id="ab9d4fd" boxed>
            <Container id="478ba5d">
              <Picture id="4b2400f" {...general.logo} alt="Sky Colors" />
            </Container>
            <Container id="7e17f49">
              <Widget
                id="ed50d6a"
                type="navigation-menu"
                className="hfe-nav-menu__align-right elementor-widget__width-inherit hfe-submenu-icon-arrow hfe-submenu-animation-none hfe-link-redirect-child hfe-nav-menu__breakpoint-tablet"
              >
                <div className="hfe-nav-menu hfe-layout-horizontal hfe-nav-menu-layout horizontal hfe-pointer__none">
                  <div
                    role="button"
                    tabIndex={0}
                    className={cx("hfe-nav-menu__toggle", open && "hfe-active-menu hfe-active-menu-full-width")}
                    aria-label="Menu"
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter" && event.key !== " ") return;
                      event.preventDefault();
                      setOpen(!open);
                    }}
                  >
                    <div className="hfe-nav-menu-icon">
                      <i aria-hidden="true" className={open ? "far fa-window-close" : "fas fa-align-justify"} />
                    </div>
                  </div>
                  <nav
                    ref={nav}
                    className={cx(
                      "hfe-nav-menu__layout-horizontal hfe-nav-menu__submenu-arrow",
                      compact && "hfe-dropdown",
                      open && "menu-is-active",
                    )}
                    style={open ? { width: "100vw", maxWidth: "100vw", left, zIndex: 9999 } : undefined}
                  >
                    <ul className="hfe-nav-menu">
                      {menu.items.map((item, i) => (
                        <li key={i} className={cx("menu-item", "parent")}>
                          <a className="hfe-menu-item" href={item.link || withBase(HOME_URL[lang])} onClick={() => setOpen(false)}>
                            {item.label}
                          </a>
                        </li>
                      ))}
                      <li className="trp-language-switcher-container menu-item menu-item-has-children parent parent-has-child hfe-has-submenu">
                        <div className={cx("hfe-has-submenu-container", languages && "sub-menu-active")}>
                          <a
                            className="hfe-menu-item"
                            href={withBase(HOME_URL[lang])}
                            aria-haspopup="true"
                            aria-expanded={languages}
                            onClick={(event) => {
                              event.preventDefault();
                              setLanguages(!languages);
                            }}
                          >
                            <span>
                              <img className="trp-flag-image" src={asset(`flag-${lang}.png`)} width={18} height={12} alt="" />
                              <span className="trp-ls-language-name">{LANGUAGES[lang]}</span>
                            </span>
                            <span className="hfe-menu-toggle sub-arrow">
                              <i className="fa" />
                            </span>
                          </a>
                        </div>
                        <ul className={cx("sub-menu", languages && "sub-menu-open")}>
                          <li className="trp-language-switcher-container menu-item">
                            <Link className="hfe-sub-menu-item" href={HOME_URL[other]}>
                              <span>
                                <img className="trp-flag-image" src={asset(`flag-${other}.png`)} width={18} height={12} alt="" />
                                <span className="trp-ls-language-name">{LANGUAGES[other]}</span>
                              </span>
                            </Link>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </nav>
                </div>
              </Widget>
            </Container>
            <Container id="824e8fc" className="elementor-hidden-tablet elementor-hidden-mobile">
              <Container id="f562344">
                <Button
                  id="798747f"
                  className="elementor-widget__width-inherit elementor-align-justify"
                  href={whatsapp(general.orderPhone)}
                >
                  {general.orderButton}
                </Button>
              </Container>
            </Container>
          </Container>
        </Container>
      </div>
    </header>
  );
}
