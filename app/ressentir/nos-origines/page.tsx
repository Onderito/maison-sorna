import { pageMetadata } from "@/app/lib/seo/site";
import OriginChapters from "../_components/origin-chapters";
import UniversHero from "@/components/univers-hero";

export const metadata = pageMetadata(
  "/ressentir/nos-origines",
  "Nos origines | SÖRNA",
  "Un nom façonné par deux lieux, une influence, une même manière de regarder la matière.",
  "/ressentir/introductions/nos-origines.webp",
);

export default function Page() {
  return (
    <>
      <UniversHero
        id="les-origines"
        scrollTarget="#sancerre"
        imageSrc="/ressentir/introductions/nos-origines.webp"
        title="Nos origines"
      />
      <OriginChapters />
    </>
  );
}
