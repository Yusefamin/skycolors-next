import { Container, ImageBox } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function MissionVision({ t }: { t: HomeContent["missionVision"] }) {
  return (
    <Container id="3d0c4900" parent>
      <Container id="b37c922" boxed>
        <Container id="528cdc2b" animation="fadeInDown">
          <ImageBox
            id="5f803d91"
            className="elementor-position-right elementor-vertical-align-top"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box1.title}
            text={t.box1.text}
          />
        </Container>
        <Container id="4b7e71d4" animation="fadeInDown">
          <ImageBox
            id="5c049266"
            className="elementor-position-right elementor-vertical-align-top"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box2.title}
            text={t.box2.text}
          />
        </Container>
      </Container>
    </Container>
  );
}
