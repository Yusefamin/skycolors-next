import { Container, Heading, ImageBox, GoogleMap, SocialIcons } from "@/components/ui";
import { MAP_URL } from "@/content/site";
import type { HomeContent } from "@/content/home";

export default function Contact({ t }: { t: HomeContent["contact"] }) {
  return (
    <Container id="48a62646" anchor="contact" className="contact" parent>
      <Container id="18fab579" boxed>
        <Container id="2265e272">
          <ImageBox
            id="1f2dc3f9"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box1.title}
          />
          <ImageBox
            id="37692b36"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000001390-1.webp", width: 92, height: 96 }}
            href={MAP_URL}
            title={t.box2.title}
            text={t.box2.text}
          />
          <ImageBox
            id="1231cd9c"
            className="elementor-position-right elementor-vertical-align-middle"
            image={{ src: "Group-1000001390-3.webp", width: 92, height: 96 }}
            title={t.box3.title}
            text={t.box3.text}
          />
          <SocialIcons id="e5a83c5" className="elementor-shape-rounded elementor-grid-0 e-grid-align-center" />
        </Container>
        <Container id="3204964e">
          <GoogleMap id="1bf6afcf" />
          <Heading id="34a01ab" href={MAP_URL}>
            {t.heading1}
          </Heading>
          <Heading id="0e0f91b" href={MAP_URL}>
            {t.heading2}
          </Heading>
          <Heading id="87667f9" href={MAP_URL}>
            {t.heading3}
          </Heading>
        </Container>
      </Container>
    </Container>
  );
}
