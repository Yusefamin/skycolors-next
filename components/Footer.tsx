import { Container, Heading, LinkList, Picture } from "@/components/ui";
import { HOME_URL, type Lang, site } from "@/content/site";
import { withBase } from "@/lib/cx";

export default function Footer({ lang }: { lang: Lang }) {
  const t = site[lang].footer;
  const links = t.menu.map(({ label, hash }) => ({ label, href: hash ?? withBase(HOME_URL[lang]) }));

  return (
    <footer id="colophon">
      <div className="footer-width-fixer">
        <div className="elementor elementor-1182">
          <Container id="0175dec" parent>
            <Container id="37840e5">
              <Picture id="36f05ce" src="Frame-2-1.png" width={234} height={117} alt="Sky Colors" />
              <Heading id="fb4b906" className="elementor-widget__width-initial">
                {t.about}
              </Heading>
              <LinkList
                id="9a7ae5a"
                className="elementor-icon-list--layout-inline elementor-align-center elementor-mobile-align-center elementor-hidden-tablet elementor-hidden-mobile elementor-list-item-link-full_width"
                links={links}
                inline
              />
              <LinkList
                id="cccb0cd"
                className="elementor-align-center elementor-mobile-align-center elementor-hidden-desktop elementor-icon-list--layout-traditional elementor-list-item-link-full_width"
                links={links}
              />
            </Container>
          </Container>
          <Container id="1baf943" parent>
            <Container id="9af2b63" boxed>
              <Heading id="ca35d70">{t.rights}</Heading>
            </Container>
          </Container>
        </div>
      </div>
    </footer>
  );
}
