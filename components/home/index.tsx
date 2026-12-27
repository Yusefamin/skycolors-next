import Hero from "./Hero";
import WhySkyColors from "./WhySkyColors";
import MissionVision from "./MissionVision";
import Values from "./Values";
import StagesTitle from "./StagesTitle";
import Stages from "./Stages";
import Materials from "./Materials";
import Products from "./Products";
import SectionSpacer from "./SectionSpacer";
import Equipment from "./Equipment";
import ReviewsIntro from "./ReviewsIntro";
import Reviews from "./Reviews";
import Contact from "./Contact";
import OrderBanner from "./OrderBanner";
import { type SiteContent, whatsapp } from "@/content";

export default function HomePage({ content }: { content: SiteContent }) {
  return (
    <>
      <Hero t={content.hero} />
      <WhySkyColors t={content.why} />
      <MissionVision t={content.mission} />
      <Values t={content.values} />
      <StagesTitle t={content.stages} />
      <Stages t={content.stages} />
      <Materials t={content.materials} />
      <Products t={content.products} />
      <SectionSpacer />
      <Equipment t={content.equipment} />
      <ReviewsIntro t={content.reviews} />
      <Reviews photos={content.reviews.photos} />
      <Contact t={content.contact} general={content.general} />
      <OrderBanner t={content.banner} orderUrl={whatsapp(content.general.orderPhone)} />
    </>
  );
}
