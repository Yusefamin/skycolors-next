import { Container, Heading } from "@/components/ui";
import type { SiteContent } from "@/content";

export default function ReviewsIntro({ t }: { t: SiteContent["reviews"] }) {
  return (
    <Container id="23b63091" anchor="client" className="client" parent>
      <Container id="34885df1" boxed>
        <Heading id="2f430a48">{t.title}</Heading>
        <Heading id="522b8c0c" className="elementor-widget__width-initial">
          {t.text}
        </Heading>
      </Container>
    </Container>
  );
}
