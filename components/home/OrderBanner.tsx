import { Container, Heading, Button } from "@/components/ui";
import { ORDER_URL } from "@/content/site";
import type { HomeContent } from "@/content/home";

export default function OrderBanner({ t }: { t: HomeContent["orderBanner"] }) {
  return (
    <Container id="57cd0525" parent>
      <Container id="2811dffa" boxed>
        <Container id="46ded154">
          <Container id="339f8bf">
            <Heading id="7753beae">{t.heading1}</Heading>
          </Container>
          <Container id="e2e01bf">
            <Button id="3ab30fd" href={ORDER_URL}>
              {t.button1}
            </Button>
          </Container>
        </Container>
      </Container>
    </Container>
  );
}
