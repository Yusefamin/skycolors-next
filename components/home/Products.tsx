import { Container, Heading, ImageBox, Picture } from "@/components/ui";
import Tabs from "@/components/Tabs";
import { GALLERY_LAYOUTS } from "./galleryLayouts";
import type { SiteContent } from "@/content";

export default function Products({ t }: { t: SiteContent["products"] }) {
  return (
    <Container id="1f4e32f0" anchor="products" className="products" parent boxed>
      <Container id="a30a871" boxed>
        <ImageBox
          id="363a5288"
          className="elementor-position-right elementor-vertical-align-middle"
          image={{ src: "Group-1000000994.png", width: 38, height: 32 }}
          title={t.title}
        />
        <Heading id="cb55b19" className="elementor-widget__width-initial">
          {t.text}
        </Heading>
        <Tabs id="2537ee2b" className="e-n-tabs-mobile" titles={[...t.galleries.map((gallery) => gallery.title), t.boxesTitle]}>
          {t.galleries.map((gallery, i) => {
            const layout = GALLERY_LAYOUTS[i % GALLERY_LAYOUTS.length];
            return (
              <Container key={i} id={layout.id} boxed>
                {gallery.photos.map((photo, j) => {
                  const [cell, picture] = layout.cells[j % layout.cells.length];
                  return (
                    <Container key={j} id={cell}>
                      <Picture id={picture} {...(photo ?? { src: null })} />
                    </Container>
                  );
                })}
              </Container>
            );
          })}
          <Container id="32cc0d10">
            <Container id="a6a4c30">
              <Container id="4fbc2f03">
                <Container id="68097da0" className="card">
                  <Picture id="da9ce94" popup="0" {...t.boxes[0].image} />
                  <Heading id="436fb1d0">{t.boxes[0].name}</Heading>
                </Container>
                <Container id="72229273" className="card">
                  <Picture id="2b73abfa" popup="1" {...t.boxes[1].image} />
                  <Heading id="571f4847">{t.boxes[1].name}</Heading>
                </Container>
                <Container id="4151736" className="card">
                  <Picture id="3c59e77c" popup="2" {...t.boxes[2].image} />
                  <Heading id="24b08dc">{t.boxes[2].name}</Heading>
                </Container>
              </Container>
              <Container id="2d4a5de8">
                <Container id="8dcb522" className="card">
                  <Picture id="13e15af6" popup="3" {...t.boxes[3].image} />
                  <Heading id="631970d0">{t.boxes[3].name}</Heading>
                </Container>
                <Container id="66fe236e" className="card">
                  <Picture id="2edb046d" popup="4" {...t.boxes[4].image} />
                  <Heading id="6e790182">{t.boxes[4].name}</Heading>
                </Container>
                <Container id="267bde25" className="card">
                  <Picture id="2fdbd5eb" popup="5" {...t.boxes[5].image} />
                  <Heading id="228cbf02">{t.boxes[5].name}</Heading>
                </Container>
              </Container>
            </Container>
            <Container id="6866dd85" className="card">
              <Container id="70b9ad7c">
                <Picture id="6d79cc33" popup="6" {...t.boxes[6].image} />
                <Heading id="62e810f8">{t.boxes[6].name}</Heading>
              </Container>
            </Container>
          </Container>
        </Tabs>
      </Container>
    </Container>
  );
}
