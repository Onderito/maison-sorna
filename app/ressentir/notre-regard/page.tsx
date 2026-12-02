import { pageMetadata } from "@/app/lib/seo/site";
import RegardSections from "../_components/regard-sections";
import UniversHero from "@/components/univers-hero";

export const metadata = pageMetadata(
  "/ressentir/notre-regard",
  "Notre regard | SÖRNA",
  "Grandir au milieu des vignes laisse des habitudes : goûter avant de juger, et ne jamais séparer un goût de son lieu.",
  "/ressentir/introductions/notre-regard.webp",
);

export default function Page() {
  return (
    <>
      <UniversHero
        id="le-regard"
        scrollTarget="#le-the"
        imageSrc="/ressentir/introductions/notre-regard-bol.webp"
        title="Notre regard"
      />
      <RegardSections />
    </>
  );
}
