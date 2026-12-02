"use client";

import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "./gsap";
import { appendEditorialTextReveal } from "./create-editorial-text-reveal";
import { ScrollTrigger } from "./scroll-trigger";

gsap.registerPlugin(SplitText);

// Homepage pro section: title, then copy, rise word by word from their line
// masks (the site's editorial reveal) while the photograph opens like a
// curtain towards the copy; the action follows with a short fade.
export function useHospitalityEntrance() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const title = section.querySelector<HTMLElement>("[data-hospitality-title]");
      const copy = section.querySelector<HTMLElement>("[data-hospitality-copy]");
      const action = section.querySelector<HTMLElement>("[data-hospitality-action]");
      const photo = section.querySelector<HTMLElement>("[data-hospitality-photo]");
      const photoInner = section.querySelector<HTMLElement>("[data-hospitality-photo-inner]");
      if (!title || !copy || !action || !photo || !photoInner) return;
      gsap.set(action, { autoAlpha: 0, y: 8 });
      // Curtain: the photograph opens from its left edge and finishes on the
      // right, leading the eye to the copy and the button beside it. Built from
      // transforms only (no clip-path repaint): the frame starts one width to the
      // left and slides in while the image counter-slides, so it never moves.
      gsap.set(photo, { xPercent: -100 });
      gsap.set(photoInner, { xPercent: 100 });
      // Each part waits for its own place on screen (start = "element edge,
      // viewport height from the top"): the copy and button sit at the foot of
      // the section, so they start later than the title and the photograph.
      gsap.timeline({
        defaults: { duration: 1.2, ease: "power3.inOut" },
        scrollTrigger: { trigger: photoInner, start: "top 75%", once: true },
        onComplete: () => { gsap.set([photo, photoInner], { clearProps: "transform,willChange" }); },
      })
        .set([photo, photoInner], { willChange: "transform" })
        .to(photo, { xPercent: 0 }, 0)
        .to(photoInner, { xPercent: 0 }, 0);
      let played = false;
      const split = SplitText.create([title, copy], {
        type: "lines,words", mask: "lines", autoSplit: true, deepSlice: true, aria: "none",
        onSplit: (self) => {
          if (played) {
            // A reflow after the reveal settles the text instead of replaying it.
            queueMicrotask(() => { if (self.isSplit) self.revert(); });
            return;
          }
          let finished = 0;
          const settle = () => {
            if (++finished < 2) return;
            queueMicrotask(() => {
              if (self.isSplit) self.revert();
              gsap.set(action, { clearProps: "transform,opacity,visibility" });
            });
          };
          const titleReveal = appendEditorialTextReveal(gsap.timeline({
            paused: true, onStart: () => { played = true; }, onComplete: settle,
          }), self.lines.filter((line) => title.contains(line)), self.words.filter((word) => title.contains(word)));
          const copyReveal = appendEditorialTextReveal(gsap.timeline({
            paused: true, onStart: () => { played = true; }, onComplete: settle,
          }), self.lines.filter((line) => copy.contains(line)), self.words.filter((word) => copy.contains(word)))
            .to(action, { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.4);
          ScrollTrigger.create({ trigger: title, start: "top 80%", once: true, onEnter: () => titleReveal.play() });
          ScrollTrigger.create({ trigger: copy, start: "top 90%", once: true, onEnter: () => copyReveal.play() });
        },
      });
      return () => { split.revert(); gsap.set(action, { clearProps: "transform,opacity,visibility" }); gsap.set([photo, photoInner], { clearProps: "transform,willChange" }); };
    });
    return () => media.revert();
  }, { scope: sectionRef });

  return sectionRef;
}
