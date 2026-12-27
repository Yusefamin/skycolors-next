import { Container, Heading } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function ReviewsIntro({ t }: { t: HomeContent["reviewsIntro"] }) {
  return (
    <Container id="23b63091" anchor="client" className="client" parent>
      <Container id="34885df1" boxed>
        <Heading id="2f430a48">{t.heading1}</Heading>
        <Heading id="522b8c0c" className="elementor-widget__width-initial">
          {t.heading2}
        </Heading>
      </Container>
    </Container>
  );
}
