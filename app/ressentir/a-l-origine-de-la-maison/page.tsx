import { pageMetadata } from "@/app/lib/seo/site";
import FoundersSection from "../_components/founders-section";
import UniversHero from "@/components/univers-hero";

export const metadata = pageMetadata(
  "/ressentir/a-l-origine-de-la-maison",
  "À l’origine de la Maison | SÖRNA",
  "C’est par le vin que Julien est venu au thé.",
  "/ressentir/introductions/origine-maison.webp",
);

export default function Page() {
  return (
    <>
      <UniversHero
        id="a-l-origine-de-la-maison"
        scrollTarget="#les-fondateurs"
        imageSrc="/ressentir/introductions/origine-maison.webp"
        title={<>À l’origine de<br /> la Maison</>}
      />
      <FoundersSection />
    </>
  );
}
