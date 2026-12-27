import { Container, Heading, ImageBox, Picture, Button } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function Hero({ t }: { t: HomeContent["hero"] }) {
  return (
    <Container id="17224aeb" parent>
      <Container id="28ffd7ee" boxed>
        <Container id="297f44ab">
          <ImageBox
            id="565449c0"
            className="elementor-position-right elementor-vertical-align-middle"
            animation="fadeInDown"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box1.title}
          />
          <Heading id="9f0f3eb" animation="fadeInDown">
            {t.heading1}
          </Heading>
          <Button id="74608ba3" className="elementor-mobile-align-center" href="#">
            {t.button1}
          </Button>
        </Container>
        <Container id="5fae4f5">
          <Picture id="1b5ca2b" src="Screenshot_2025-07-28_225344-removebg-preview.png" width={637} height={392} />
        </Container>
      </Container>
    </Container>
  );
}
