import ScrollImageIntroduction from "@/components/scroll-image-introduction";

export default function ProcessIntroduction() {
  return (
    <ScrollImageIntroduction id="le-geste" imageSrc="/figma/infuser/process/le-geste-cueillette.png" layout="split">
      <h2 id="le-geste-title" className="w-full font-display text-[length:calc(var(--space-unit)*6)] md:text-[clamp(3.5rem,11.57vw,12.5rem)] leading-[0.85] font-normal tracking-[-0.04em] whitespace-nowrap uppercase">
        <span data-introduction-heading-mask>
          <span data-introduction-heading><span data-introduction-word="start">Le</span> <span data-introduction-word="end">geste</span></span>
        </span>
      </h2>
      <p data-introduction-copy className="mx-auto mt-6 max-w-[36em] px-5 font-sans text-[16px] md:text-[clamp(0.875rem,1.16vw,1.25rem)] leading-[1.4] font-normal">
        De la cueillette à la torréfaction, cinq gestes façonnent nos thés.<br className="hidden md:inline" /> Chaque cru les combine à sa façon, et c’est ce chemin qui le distingue.
      </p>
    </ScrollImageIntroduction>
  );
}
