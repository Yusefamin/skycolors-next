import { Container, ImageBox, Picture } from "@/components/ui";
import type { HomeContent } from "@/content/home";

export default function Values({ t }: { t: HomeContent["values"] }) {
  return (
    <Container id="35fc0a6c" parent>
      <Container id="7292f2da" boxed>
        <Container id="56001d4b">
          <ImageBox
            id="304a84d"
            className="elementor-position-right elementor-widget__width-initial elementor-vertical-align-top"
            image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
            title={t.box1.title}
            text={t.box1.text}
          />
          <Container id="7f4b239f">
            <Container id="4d96f8ed">
              <ImageBox
                id="1e58c06a"
                className="elementor-position-right elementor-vertical-align-middle"
                image={{ src: "Screenshot-2025-08-17-153824.png", width: 172, height: 158 }}
                title={t.box2.title}
              />
            </Container>
            <Container id="b072081">
              <ImageBox
                id="46d31bb2"
                className="elementor-position-right elementor-vertical-align-middle"
                image={{ src: "Screenshot-2025-08-17-153905.png", width: 170, height: 177 }}
                title={t.box3.title}
              />
            </Container>
            <Container id="2e6b7805">
              <Container id="622cbf4">
                <ImageBox
                  id="8a8cd77"
                  className="elementor-position-right elementor-vertical-align-middle"
                  image={{ src: "Screenshot-2025-08-17-153931.png", width: 165, height: 172 }}
                  title={t.box4.title}
                />
              </Container>
            </Container>
          </Container>
          <Container id="7a0812ba">
            <Container id="13ad3d65">
              <ImageBox
                id="5ab8e8cd"
                className="elementor-position-right elementor-vertical-align-middle"
                image={{ src: "Screenshot-2025-08-17-153845.png", width: 205, height: 173 }}
                title={t.box5.title}
              />
            </Container>
            <Container id="11452d45">
              <ImageBox
                id="515b5e93"
                className="elementor-position-right elementor-vertical-align-middle"
                image={{ src: "Screenshot-2025-08-17-153917.png", width: 182, height: 162 }}
                title={t.box6.title}
              />
            </Container>
          </Container>
        </Container>
        <Container id="7625697e">
          <Picture id="581697fc" src="bus1-removebg-preview-1.png" width={593} height={384} />
        </Container>
      </Container>
    </Container>
  );
}
