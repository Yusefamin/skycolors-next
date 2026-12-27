import { Container, Heading, ImageBox, GoogleMap, SocialIcons } from "@/components/ui";
import type { SiteContent } from "@/content";

export default function Contact({ t, general }: { t: SiteContent["contact"]; general: SiteContent["general"] }) {
  return (
    <Container id="48a62646" anchor="contact" className="contact" parent>
      <Container id="18fab579" boxed>
        <Container id="2265e272">
          <ImageBox
            id="1f2dc3f9"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.title}
          />
          <ImageBox
            id="37692b36"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000001390-1.webp", width: 92, height: 96 }}
            href={general.mapLink}
            title={t.addressTitle}
            text={t.address}
          />
          <ImageBox
            id="1231cd9c"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000001390-3.webp", width: 92, height: 96 }}
            title={t.hoursTitle}
            text={t.hours}
          />
          <SocialIcons id="e5a83c5" links={general.social} className="elementor-shape-rounded elementor-grid-0 e-grid-align-center" />
        </Container>
        <Container id="3204964e">
          <GoogleMap id="1bf6afcf" address={general.mapAddress} />
          {/* Invisible links laid over the map, as on the original site. */}
          <Heading id="34a01ab" href={general.mapLink}>
            {t.addressTitle}
          </Heading>
          <Heading id="0e0f91b" href={general.mapLink}>
            {t.addressTitle}
          </Heading>
          <Heading id="87667f9" href={general.mapLink}>
            {t.addressTitle}
          </Heading>
        </Container>
      </Container>
    </Container>
  );
}
