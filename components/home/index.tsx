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
import type { HomeContent } from "@/content/home";

export default function HomePage({ t }: { t: HomeContent }) {
  return (
    <>
      <Hero t={t.hero} />
      <WhySkyColors t={t.whySkyColors} />
      <MissionVision t={t.missionVision} />
      <Values t={t.values} />
      <StagesTitle t={t.stagesTitle} />
      <Stages t={t.stages} />
      <Materials t={t.materials} />
      <Products t={t.products} />
      <SectionSpacer />
      <Equipment t={t.equipment} />
      <ReviewsIntro t={t.reviewsIntro} />
      <Reviews />
      <Contact t={t.contact} />
      <OrderBanner t={t.orderBanner} />
    </>
  );
}
