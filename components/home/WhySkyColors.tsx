import { Container, Heading, ImageBox, Picture, Divider } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function WhySkyColors({ t }: { t: HomeContent["whySkyColors"] }) {
  return (
    <Container id="c6923ec" parent>
      <Container id="15f9a70a" anchor="about-us" className="about-us" boxed>
        <Container id="5ff06e15">
          <Picture id="72a23e27" animation="fadeInLeft" src="why-sky-colors.jpg" width={1536} height={1024} />
        </Container>
        <Container id="4d485792">
          <ImageBox
            id="2800570"
            className="elementor-position-right elementor-vertical-align-middle elementor-position-right"
            animation="fadeInDown"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box1.title}
          />
          <Heading id="3c3db6fd" animation="fadeInDown">
            {t.heading1}
          </Heading>
          <Divider id="1aa25b2f" className="elementor-widget-divider--view-line" />
          <Heading id="48cde5f">{t.heading2}</Heading>
          <ImageBox
            id="2560b624"
            className="elementor-position-right elementor-vertical-align-top"
            animation="fadeInRight"
            image={{ src: "Frame-1.png", width: 24, height: 26 }}
            title={t.box2.title}
          />
          <ImageBox
            id="26190212"
            className="elementor-position-right elementor-vertical-align-top"
            animation="fadeInRight"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box3.title}
          />
          <ImageBox
            id="7061cdd4"
            className="elementor-position-right elementor-vertical-align-top"
            animation="fadeInRight"
            image={{ src: "Frame-1.png", width: 24, height: 26 }}
            title={t.box4.title}
          />
          <ImageBox
            id="68ca5b7a"
            className="elementor-position-right elementor-vertical-align-top"
            animation="fadeInRight"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box5.title}
          />
          <ImageBox
            id="667753a"
            className="elementor-position-right elementor-vertical-align-top"
            animation="fadeInRight"
            image={{ src: "Group.png", width: 24, height: 26 }}
            title={t.box6.title}
          />
        </Container>
      </Container>
    </Container>
  );
}
