import { Container, Heading, ImageBox, Picture, Divider } from "@/components/ui";
import type { SiteContent } from "@/content";

/** Style blocks for the list, in order. Extra lines reuse them. */
const OFFER_BLOCKS = ["2560b624", "26190212", "7061cdd4", "68ca5b7a", "667753a"];

export default function WhySkyColors({ t }: { t: SiteContent["why"] }) {
  return (
    <Container id="c6923ec" parent>
      <Container id="15f9a70a" anchor="about-us" className="about-us" boxed>
        <Container id="5ff06e15">
          <Picture id="72a23e27" animation="fadeInLeft" {...t.image} />
        </Container>
        <Container id="4d485792">
          <ImageBox
            id="2800570"
            className="elementor-position-right elementor-vertical-align-middle elementor-position-right"
            animation="fadeInDown"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.title}
          />
          <Heading id="3c3db6fd" animation="fadeInDown">
            {t.text}
          </Heading>
          <Divider id="1aa25b2f" className="elementor-widget-divider--view-line" />
          <Heading id="48cde5f">{t.offerTitle}</Heading>
          {t.offers.map((offer, i) => (
            <ImageBox
              key={i}
              id={OFFER_BLOCKS[i % OFFER_BLOCKS.length]}
              className="elementor-position-right elementor-vertical-align-top"
              animation="fadeInRight"
              image={{ src: i % 2 || i === 4 ? "Group.png" : "Frame-1.png", width: 24, height: 26 }}
              title={offer.name}
            />
          ))}
        </Container>
      </Container>
    </Container>
  );
}
