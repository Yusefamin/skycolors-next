import { Container, Heading, ImageBox, Picture, Button } from "@/components/ui";
import type { SiteContent } from "@/content";

export default function Hero({ t }: { t: SiteContent["hero"] }) {
  return (
    <Container id="17224aeb" parent>
      <Container id="28ffd7ee" boxed>
        <Container id="297f44ab">
          <ImageBox
            id="565449c0"
            className="elementor-position-right elementor-vertical-align-middle"
            animation="fadeInDown"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.title}
          />
          <Heading id="9f0f3eb" animation="fadeInDown">
            {t.text}
          </Heading>
          <Button id="74608ba3" className="elementor-mobile-align-center" href="#">
            {t.banner}
          </Button>
        </Container>
        <Container id="5fae4f5">
          <Picture id="1b5ca2b" {...t.image} />
        </Container>
      </Container>
    </Container>
  );
}
