import { Container, ImageBox, Picture } from "@/components/ui";
import type { SiteContent } from "@/content";

export default function Values({ t }: { t: SiteContent["values"] }) {
  return (
    <Container id="35fc0a6c" parent>
      <Container id="7292f2da" boxed>
        <Container id="56001d4b">
          <ImageBox
            id="304a84d"
            className="elementor-position-right elementor-widget__width-initial elementor-vertical-align-top"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.title}
            text={t.text}
          />
          <Container id="7f4b239f">
            <Container id="4d96f8ed">
              <ImageBox
                id="1e58c06a"
                className="elementor-position-right elementor-vertical-align-middle"
                image={t.items[0].icon}
                title={t.items[0].name}
              />
            </Container>
            <Container id="b072081">
              <ImageBox
                id="46d31bb2"
                className="elementor-position-right elementor-vertical-align-middle"
                image={t.items[1].icon}
                title={t.items[1].name}
              />
            </Container>
            <Container id="2e6b7805">
              <Container id="622cbf4">
                <ImageBox
                  id="8a8cd77"
                  className="elementor-position-right elementor-vertical-align-middle"
                  image={t.items[2].icon}
                  title={t.items[2].name}
                />
              </Container>
            </Container>
          </Container>
          <Container id="7a0812ba">
            <Container id="13ad3d65">
              <ImageBox
                id="5ab8e8cd"
                className="elementor-position-right elementor-vertical-align-middle"
                image={t.items[3].icon}
                title={t.items[3].name}
              />
            </Container>
            <Container id="11452d45">
              <ImageBox
                id="515b5e93"
                className="elementor-position-right elementor-vertical-align-middle"
                image={t.items[4].icon}
                title={t.items[4].name}
              />
            </Container>
          </Container>
        </Container>
        <Container id="7625697e">
          <Picture id="581697fc" {...t.image} />
        </Container>
      </Container>
    </Container>
  );
}
