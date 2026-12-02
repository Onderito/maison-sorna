import { pageMetadata } from "@/app/lib/seo/site";
import PlantProcess from "../_components/plant-process";
import { processSteps } from "../process-steps";

export const metadata = pageMetadata(
  "/infuser/le-geste",
  "Le geste | SÖRNA",
  "De la cueillette à la torréfaction, cinq gestes façonnent nos thés.",
  "/figma/infuser/process/le-geste-cueillette.webp",
);

export default function Page() {
  return (
    <PlantProcess steps={processSteps} />
  );
}
