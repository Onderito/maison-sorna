"use client";

import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "./gsap";
import "./scroll-trigger";

gsap.registerPlugin(SplitText);

// Letters start dim and brighten one after another, tied to the scroll
// position (scrubbed): scrolling back dims them again. Opacity only.
export function useScrollBrighten<T extends HTMLElement>() {
  const textRef = useRef<T>(null);

  useGSAP(() => {
    const text = textRef.current;
    if (!text) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(text, { type: "words,chars", aria: "auto" });
      gsap.fromTo(split.chars, { opacity: 0.18 }, {
        opacity: 1,
        ease: "none",
        stagger: 0.05,
        scrollTrigger: {
          trigger: text,
          // From when the sentence enters the lower part of the screen until it
          // reaches the middle.
          start: "top 85%",
          end: "top 40%",
          scrub: 0.6,
        },
      });
      return () => split.revert();
    });
    return () => media.revert();
  }, { scope: textRef });

  return textRef;
}
