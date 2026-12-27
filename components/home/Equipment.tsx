import { Container, Heading, ImageBox, Picture } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function Equipment({ t }: { t: HomeContent["equipment"] }) {
  return (
    <Container id="3de58ebc" parent>
      <Container id="7d3f99e3" boxed>
        <ImageBox
          id="6beb85f4"
          className="elementor-position-right elementor-vertical-align-middle"
          animation="fadeInDown"
          image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
          title={t.box1.title}
        />
        <Heading id="5e66cced" animation="fadeInDown">
          {t.heading1}
        </Heading>
      </Container>
      <Container id="17e00dfd" boxed>
        <Picture id="51f4d6fa" src="equipment.jpg" width={1536} height={1024} />
      </Container>
    </Container>
  );
}
