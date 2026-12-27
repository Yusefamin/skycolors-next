import { Container, Heading, Button } from "@/components/ui";
import type { SiteContent } from "@/content";

export default function OrderBanner({ t, orderUrl }: { t: SiteContent["banner"]; orderUrl: string }) {
  return (
    <Container id="57cd0525" parent>
      <Container id="2811dffa" boxed>
        <Container id="46ded154">
          <Container id="339f8bf">
            <Heading id="7753beae">{t.text}</Heading>
          </Container>
          <Container id="e2e01bf">
            <Button id="3ab30fd" href={orderUrl}>
              {t.button}
            </Button>
          </Container>
        </Container>
      </Container>
    </Container>
  );
}
