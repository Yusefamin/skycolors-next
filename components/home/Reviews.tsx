import { Container } from "@/components/ui";
import Carousel from "@/components/Carousel";

export default function Reviews() {
  return (
    <Container id="1ad8141b" parent boxed>
      <Carousel
        id="7e3c039c"
        className="elementor-pagination-position-outside"
        slides={3}
        gap={20}
        delay={1000}
        navigation="dots"
        images={[
          { src: "IMG-20250705-WA0054.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0055.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0056.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0058.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0059.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0060.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0061.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0062.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0063.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0064.webp", width: 718, height: 281 },
          { src: "IMG-20250705-WA0065.webp", width: 718, height: 281 },
        ]}
      />
    </Container>
  );
}
