import Image from "next/image";
import type { ReactNode } from "react";
import SeamlessBackgroundVideo from "@/components/seamless-background-video";
import SiteNavigation from "@/components/site-navigation";
import HeroTextReveal from "@/components/hero-text-reveal";

const defaultVideoSrc =
  "https://cdn.midjourney.com/video/5f955f2a-036c-41d6-8d47-66293ad99aca/1.mp4";

type UniversHeroProps = {
  title?: ReactNode;
  subtitle?: string;
  imageSrc?: string;
  secondary?: boolean;
  id?: string;
  /** Replaces the default video with a custom background element. */
  children?: ReactNode;
  className?: string;
  scrollTarget?: string;
  videoFadeDuration?: number;
  videoSrc?: string;
};

export function UniversHero({
  title = "La maison",
  subtitle,
  imageSrc,
  secondary = false,
  id = "la-maison",
  children,
  className = "",
  scrollTarget = "#ressentir",
  videoFadeDuration = 1.2,
  videoSrc = defaultVideoSrc,
}: UniversHeroProps) {
  const Heading = secondary ? "h2" : "h1";
  return (
    <section
      id={id}
      className={`relative isolate min-h-[100svh] overflow-hidden bg-[#18150f] text-text-on-dark ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div
        className="absolute inset-0 -z-20 overflow-hidden [&>*]:size-full [&_video]:object-cover"
        aria-hidden="true"
      >
        {imageSrc ? (
          <Image src={imageSrc} alt="" fill sizes="100vw" preload={!secondary} className="object-cover brightness-75" />
        ) : children ?? (
          <SeamlessBackgroundVideo
            fadeDuration={videoFadeDuration}
            src={videoSrc}
          />
        )}
        <span className="image-grain-overlay" aria-hidden="true" />
      </div>

      {!secondary && <SiteNavigation overlay tone="light" />}

      <HeroTextReveal>
        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 pt-14 text-center md:px-11 md:pt-0">
          <div className="flex w-full max-w-[1640px] flex-col items-center gap-7 md:gap-10">
            <div className="flex w-full flex-col items-center gap-3 md:gap-4">
              <Heading
                id={`${id}-title`}
                data-hero-title
                className={`w-full font-display ${imageSrc ? "text-[clamp(2rem,9vw,10rem)]" : "text-[length:var(--hero-title-mobile)] md:text-[clamp(3.5rem,11.57vw,12.5rem)]"} leading-[0.85] font-normal tracking-[-0.04em] text-balance uppercase`}
              >
                {title}
              </Heading>
              {subtitle && <p data-hero-copy className="max-w-[36em] px-4 font-sans text-[16px] md:text-[18px] lg:text-[20px] leading-[1.4]">{subtitle}</p>}
            </div>

          </div>
        </div>

        <a
          href={scrollTarget}
          className="absolute bottom-[clamp(1.25rem,2.8vh,1.9375rem)] left-1/2 z-20 flex h-11 w-16 -translate-x-1/2 items-center justify-center transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current active:scale-[0.96] motion-reduce:transition-none"
          aria-label="Découvrir la suite"
        >
          <Image
            data-hero-action
            src="/figma/hero/scroll-indicator.svg"
            alt=""
            width={64}
            height={45}
            className="h-[45px] w-16"
          />
        </a>
      </HeroTextReveal>
    </section>
  );
}

export default UniversHero;
