import type { ReactNode } from "react";
import SeamlessBackgroundVideo from "@/components/seamless-background-video";
import SiteNavigation from "@/components/site-navigation";
import { TransitionLink } from "@/components/page-transition";
import HeroTextReveal from "@/components/hero-text-reveal";
import styles from "./hero-section.module.css";
import heroMedia from "@/components/hero-media.module.css";

// Previous mist-loop-v1 and wuyi-mist-loop-v2 assets remain available for comparison.
const defaultVideoSrc = "/figma/hero/wuyi-panorama-loop-v3.mp4";

const commitments = ["Sans arôme ajouté", "Origines identifiées", "Récoltes analysées en laboratoire"];

type HeroSectionProps = {
  /** Replaces the default video with a custom background element. */
  children?: ReactNode;
  className?: string;
  videoFadeDuration?: number;
  videoSrc?: string;
};

export function HeroSection({
  children,
  className = "",
  videoFadeDuration = 1.2,
  videoSrc = defaultVideoSrc,
}: HeroSectionProps) {
  return (
    <section className={`${styles.hero} ${className}`} aria-labelledby="hero-title">
      <div className={styles.media} data-home-hero-media data-hero-media-reveal aria-hidden="true">
        {children ?? (
          <SeamlessBackgroundVideo
            className={heroMedia.home}
            fadeDuration={videoFadeDuration}
            playbackRate={1}
            seamlessLoop={videoSrc === defaultVideoSrc}
            poster={videoSrc === defaultVideoSrc ? "/figma/hero/wuyi-panorama-loop-v3-poster.jpg" : "/figma/hero/video-poster.jpg"}
            src={videoSrc}
          />
        )}
        <span className="image-grain-overlay" />
      </div>
      <SiteNavigation overlay tone="light" />
      <HeroTextReveal>
        <div className={styles.content}>
          <h1 id="hero-title" data-hero-title className={styles.title} aria-label="SÖRNA">
            <span className={styles.letterMask} aria-hidden="true">
              <span data-hero-title-line className={styles.textLine}>
                {Array.from("SÖRNA").map((letter, index) => <span key={index} data-hero-letter className={styles.letter}>{letter}</span>)}
              </span>
            </span>
          </h1>
          <div className={styles.introduction}>
            <p data-hero-copy className={styles.copy}>
              Des crus botaniques aux futurs soins, SÖRNA cultive une même exigence, révéler la richesse de la matière, sans artifice.
            </p>
            <div className={styles.actions}>
              <span className={styles.ctaMask} data-hero-mask>
                <TransitionLink href="/infuser/les-cinq-crus" className={styles.cta} data-hero-action>Découvrir les crus</TransitionLink>
              </span>
              <span className={styles.ctaMask} data-hero-mask>
                <TransitionLink href="/ressentir" className={styles.secondary} data-hero-action>Notre histoire</TransitionLink>
              </span>
            </div>
          </div>
        </div>
      </HeroTextReveal>
      <div className={styles.commitments}>
        <span className={styles.commitmentsRule} data-hero-rule aria-hidden="true" />
        <ul className={styles.commitmentsTrack} aria-label="Nos engagements">
          {commitments.map((item) => <li key={item} data-hero-commitment>{item}</li>)}
        </ul>
        {/* Copy used only by the mobile marquee so the loop is seamless. */}
        <ul className={`${styles.commitmentsTrack} ${styles.commitmentsClone}`} aria-hidden="true">
          {commitments.map((item) => <li key={item} data-hero-commitment>{item}</li>)}
        </ul>
      </div>
    </section>
  );
}

export default HeroSection;
