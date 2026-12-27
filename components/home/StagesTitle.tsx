import { Container, ImageBox } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function StagesTitle({ t }: { t: HomeContent["stagesTitle"] }) {
  return (
    <Container id="5be95a96" parent>
      <ImageBox
        id="65f27b98"
        className="elementor-widget__width-initial elementor-position-top"
        image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
        title={t.box1.title}
      />
    </Container>
  );
}
