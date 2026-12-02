import { pageMetadata } from "@/app/lib/seo/site";
import UniversHero from "@/components/univers-hero";
import SeamlessBackgroundVideo from "@/components/seamless-background-video";
import SiteFooter from "@/components/site-footer";
import heroMedia from "@/components/hero-media.module.css";
import TeaCollection from "../_components/tea-collection";

export const metadata = pageMetadata(
  "/infuser/les-cinq-crus",
  "Les cinq crus | SÖRNA",
  "Découvrez les cinq crus de la collection Les Cinq Sommets et leurs terroirs.",
  "/figma/infuser/hero-wuyi.webp",
);

export default function Page() {
  return (
    <>
      <main>
        <UniversHero id="les-cinq-crus" title={<>Les cinq<br /> crus</>} scrollTarget="#les-cuvees">
          <SeamlessBackgroundVideo
            src="/videos/infuser-tea-artisan.mp4"
            className={`size-full ${heroMedia.infuser}`}
          />
        </UniversHero>
        <TeaCollection />
      </main>
      <SiteFooter />
    </>
  );
}
