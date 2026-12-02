import { pageMetadata } from "@/app/lib/seo/site";
import FaqSection from "@/components/faq-section";
import SiteFooter from "@/components/site-footer";
import HeroSection from "@/app/_components/hero-section";
import TeaCollection from "@/app/infuser/_components/tea-collection";
import VideoSection from "@/app/_components/video-section";
import HospitalitySection from "@/app/_components/hospitality-section";

export const metadata = pageMetadata("/", "SÖRNA | Thés de terroir et art du soin", "Découvrez les Cinq Sommets, cinq crus de thé purs, et l’univers de SÖRNA : le goût du terroir, la matière et l’attention portée aux gestes.", "/figma/infuser/hero-wuyi.webp");

export default function Home() {
  return (
    <>
      <main data-home>
        <HeroSection />
        <TeaCollection variant="row" />
        <VideoSection />
        <HospitalitySection />
        <FaqSection />
      </main>
      <SiteFooter />
    </>
  );
}
