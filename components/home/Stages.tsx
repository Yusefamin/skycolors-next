import { Container, ImageBox } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function Stages({ t }: { t: HomeContent["stages"] }) {
  return (
    <Container id="797bc672" parent>
      <Container id="7fd36bac">
        <Container id="53f3be55">
          <ImageBox
            id="2f11be10"
            className="elementor-position-right elementor-position-top elementor-vertical-align-top"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box1.title}
            text={t.box1.text}
          />
        </Container>
        <Container id="1d631fe0">
          <ImageBox
            id="2e4d2555"
            className="elementor-position-right elementor-position-top elementor-vertical-align-top"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box2.title}
            text={t.box2.text}
          />
        </Container>
      </Container>
      <Container id="62b39aee">
        <Container id="424feebb">
          <ImageBox
            id="3558838f"
            className="elementor-position-right elementor-position-top elementor-vertical-align-top"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box3.title}
            text={t.box3.text}
          />
        </Container>
        <Container id="51f4970c">
          <ImageBox
            id="37582d6a"
            className="elementor-position-right elementor-position-top elementor-vertical-align-top"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box4.title}
            text={t.box4.text}
          />
        </Container>
      </Container>
    </Container>
  );
}
