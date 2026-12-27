import { Container, Heading, ImageBox } from "@/components/ui";
import MaterialsSlider from "@/components/MaterialsSlider";
import type { HomeContent } from "@/content/home";

export default function Materials({ t }: { t: HomeContent["materials"] }) {
  return (
    <Container id="79a6f2d9" anchor="services" className="services" parent>
      <Container id="1ae7d725" boxed>
        <ImageBox
          id="3ac94c7c"
          className="elementor-position-right elementor-vertical-align-middle elementor-widget__width-inherit"
          image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
          title={t.box1.title}
        />
        <Heading id="4f100d1c" className="elementor-widget__width-inherit">
          {t.heading1}
        </Heading>
        <MaterialsSlider id="2e8ebf9b" className="elementor-widget__width-initial" />
      </Container>
    </Container>
  );
}
