import { Container } from "@/components/ui";
import Carousel from "@/components/Carousel";
import type { Photo } from "@/content";

export default function Reviews({ photos }: { photos: Photo[] }) {
  return (
    <Container id="1ad8141b" parent boxed>
      <Carousel
        id="7e3c039c"
        className="elementor-pagination-position-outside"
        slides={3}
        gap={20}
        delay={1000}
        navigation="dots"
        images={photos}
      />
    </Container>
  );
}
