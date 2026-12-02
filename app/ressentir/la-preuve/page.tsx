import { pageMetadata } from "@/app/lib/seo/site";
import UniversHero from "@/components/univers-hero";
import AuthenticitySection from "../_components/authenticity-section";

export const metadata = pageMetadata(
  "/ressentir/la-preuve",
  "La preuve | SÖRNA",
  "Découvrez les engagements de la Maison et ses analyses indépendantes.",
  "/figma/ressentir/authenticite/analyse-the.webp",
);

export default function Page() {
  return (
    <>
      <UniversHero id="la-preuve" title="La preuve" imageSrc="/figma/ressentir/authenticite/hero-feuille.webp" scrollTarget="#engagements" />
      <AuthenticitySection />
    </>
  );
}
