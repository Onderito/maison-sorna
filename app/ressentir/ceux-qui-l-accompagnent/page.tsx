import { pageMetadata } from "@/app/lib/seo/site";
import ContributorsSection from "../_components/contributors-section";
import UniversHero from "@/components/univers-hero";

export const metadata = pageMetadata(
  "/ressentir/ceux-qui-l-accompagnent",
  "Ceux qui l’accompagnent | SÖRNA",
  "Une maison se construit aussi avec ceux qui lui donnent une voix, une image et une présence.",
  "/ressentir/introductions/ceux-accompagnent.webp",
);

export default function Page() {
  return (
    <>
      <UniversHero
        id="ceux-qui-l-accompagnent"
        scrollTarget="#les-contributeurs"
        imageSrc="/ressentir/introductions/ceux-accompagnent.webp"
        title={<>Ceux qui<br /> l’accompagnent</>}
      />
      <ContributorsSection />
    </>
  );
}
