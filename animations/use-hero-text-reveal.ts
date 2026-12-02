"use client";

import { useRef } from "react";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP } from "./gsap";
import { ScrollTrigger } from "./scroll-trigger";
import { appendEditorialTextReveal } from "./create-editorial-text-reveal";

gsap.registerPlugin(SplitText, CustomEase);

type AfterPageReveal = (callback: () => void) => () => void;

/** Homepage-only pieces of the entrance: the image, the commitments band and the nav. */
function getHomeIntro(section: HTMLElement) {
  const media = section.querySelector<HTMLElement>("[data-hero-media-reveal]");
  if (!media) return null;
  const inner = media.firstElementChild instanceof HTMLElement ? media.firstElementChild : null;
  // The nav itself mounts later (portal); it reads --hero-nav from <body>.
  const nav = document.body;
  const rule = section.querySelector<HTMLElement>("[data-hero-rule]");
  const commitments = Array.from(section.querySelectorAll<HTMLElement>("[data-hero-commitment]"));
  return { media, inner, nav, rule, commitments, all: [media, inner, rule, ...commitments].filter(Boolean) as HTMLElement[] };
}

export function useHeroTextReveal(afterPageReveal?: AfterPageReveal) {
  const contentRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const finishRef = useRef<(() => void) | null>(null);

  useGSAP(() => {
    const content = contentRef.current;
    const section = content?.closest("section");
    const title = content?.querySelector<HTMLElement>("[data-hero-title]");
    if (!content || !section || !title) return;

    const media = gsap.matchMedia();
    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      reduced: "(prefers-reduced-motion: reduce)",
    }, (context) => {
      if (context.conditions?.reduced || started.current) {
        started.current = true;
        delete content.dataset.heroPending;
        return;
      }

      const copy = content.querySelector<HTMLElement>("[data-hero-copy]");
      const actions = Array.from(content.querySelectorAll<HTMLElement>("[data-hero-action]"));
      const fixedTitle = title.querySelector<HTMLElement>("[data-hero-title-line]");
      const fixedCopy = copy?.querySelector<HTMLElement>("[data-hero-copy-line]");
      // The title can keep its fixed mask while a longer copy is split into
      // masked lines so each word rises on its own.
      const fixedLines = fixedTitle ? [fixedTitle, ...(fixedCopy ? [fixedCopy] : [])] : [];
      // Letter-by-letter title: the mask is cut to the glyphs' real height, so
      // each letter travels exactly that distance and the stagger stays even.
      const titleLetters = Array.from(fixedTitle?.querySelectorAll<HTMLElement>("[data-hero-letter]") ?? []);
      const titleMask = titleLetters.length ? fixedTitle?.parentElement ?? null : null;
      const letterPieces = titleMask ? [titleMask, ...titleLetters] : [];
      const intro = getHomeIntro(section);
      // CTAs wrapped in a mask rise like the text instead of fading in.
      const maskedActions = actions.filter(action => action.parentElement?.hasAttribute("data-hero-mask"));
      const fadedActions = actions.filter(action => !maskedActions.includes(action));
      let trigger: ScrollTrigger | undefined;
      let cancelStart: (() => void) | undefined;
      let frame = 0;
      let generation = 0;
      const stopObserving = () => {
        generation++;
        window.cancelAnimationFrame(frame);
        trigger?.kill();
        cancelStart?.();
        trigger = undefined;
        cancelStart = undefined;
      };

      const buildEntrance = (self: Pick<SplitText, "lines" | "words">) => {
        stopObserving();
        if (started.current) {
          // A font or width change settles the composition being read.
          finishRef.current = null;
          gsap.set([...fixedLines, ...letterPieces, ...actions], { clearProps: "opacity,transform" });
          if (intro) {
            gsap.set(intro.all, { clearProps: "clipPath,opacity,visibility,transform,willChange" });
            intro.nav.style.removeProperty("--hero-nav");
          }
          return;
        }

        const titleLines = fixedTitle ? [fixedTitle] : self.lines.filter(line => title.contains(line));
        // The homepage's fixed masks include accent space. Move the whole
        // line beyond that space so no dots or letter fragments peek out.
        if (titleMask) {
          gsap.set(titleMask, { opacity: 0 });
          gsap.set(titleLetters, { y: () => titleMask.offsetHeight });
        } else {
          gsap.set(titleLines, { yPercent: fixedLines.length ? 150 : 115 });
        }
        if (fixedTitle && fixedCopy) gsap.set(fixedCopy, { yPercent: 150 });
        gsap.set(fadedActions, { opacity: 0, y: 8 });
        gsap.set(maskedActions, { yPercent: 130 });
        // The opening is drawn with transforms only (no clip-path repaint over
        // the playing video): the frame scales open from its centre while the
        // video inside is counter-scaled by the inverse, so it never stretches.
        // sx/sy = frame scale, zoom = the landscape's own slow zoom-out.
        const opening = { sx: 0.002, sy: 0.004, zoom: 1.3 };
        const applyOpening = () => {
          if (!intro) return;
          gsap.set(intro.media, { scaleX: opening.sx, scaleY: opening.sy });
          if (intro.inner) gsap.set(intro.inner, { scaleX: opening.zoom / opening.sx, scaleY: opening.zoom / opening.sy });
        };
        if (intro) {
          gsap.set([intro.media, intro.inner].filter(Boolean), { transformOrigin: "50% 50%", willChange: "transform" });
          applyOpening();
          gsap.set(intro.nav, { "--hero-nav": 0 });
          if (intro.rule) gsap.set(intro.rule, { scaleX: 0 });
          gsap.set(intro.commitments, { yPercent: 220, visibility: "visible" });
        }
        // Homepage: the horizon opens first, then the text follows in its wake.
        const timing = intro
          ? { titre: 1.15, sousTitre: 1.4, invitation: 1.6, cadre: 1.8, duration: 1, ease: "expo.out" }
          : { titre: 0.14, sousTitre: 0.44, invitation: 0.68, cadre: 0, duration: 0.8, ease: "power2.out" };
        const entrance = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.out" },
          onStart: () => { started.current = true; },
          onComplete: () => {
            // Keep measured line masks to preserve the centered composition.
            gsap.set([...fixedLines, ...letterPieces, ...self.lines, ...self.words, ...actions], { clearProps: "transform,opacity" });
            if (intro) {
              gsap.set(intro.all, { clearProps: "clipPath,opacity,visibility,transform,willChange" });
              intro.nav.style.removeProperty("--hero-nav");
            }
          },
        })
          .addLabel("titre", timing.titre);

        if (titleMask) {
          // Opacity on the whole word, stagger on movement only.
          entrance
            .to(titleMask, { opacity: 1, duration: 0.6, ease: "power1.out" }, "titre")
            .to(titleLetters, { y: 0, duration: 1.2, ease: "expo.out", stagger: 0.05 }, "titre");
        } else {
          entrance.to(titleLines, { yPercent: 0, duration: timing.duration, ease: timing.ease, stagger: 0.08 }, "titre");
        }

        entrance
          .addLabel("sous-titre", timing.sousTitre)
          .addLabel("invitation", timing.invitation);

        if (intro) {
          const horizon = CustomEase.create("", "0.77,0,0.175,1");
          // A hairline is drawn across the middle, then the landscape opens from it.
          entrance
            .to(opening, { sx: 1, duration: 0.6, ease: "power3.inOut", onUpdate: applyOpening }, 0)
            .to(opening, { sy: 1, duration: 1.05, ease: horizon, onUpdate: applyOpening }, 0.55)
            .to(opening, { zoom: 1, duration: 1.6, ease: "expo.out", onUpdate: applyOpening }, 0.55);
          entrance.addLabel("cadre", timing.cadre);
          entrance.to(intro.nav, { "--hero-nav": 1, duration: 0.9, ease: "expo.out" }, "cadre");
          if (intro.rule) entrance.to(intro.rule, { scaleX: 1, duration: 1, ease: horizon }, "cadre");
          entrance.to(intro.commitments, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 }, "cadre+=0.1");
        }

        if (fixedTitle && fixedCopy) {
          entrance.to(fixedCopy, { yPercent: 0, duration: timing.duration, ease: timing.ease }, "sous-titre");
        } else if (copy) {
          entrance.add(appendEditorialTextReveal(gsap.timeline(),
            self.lines.filter(line => copy.contains(line)),
            self.words.filter(word => copy.contains(word))), "sous-titre");
        }
        if (fadedActions.length) entrance.to(fadedActions, {
          opacity: 1, y: 0, duration: 0.25, stagger: 0.06,
        }, "invitation");
        if (maskedActions.length) entrance.to(maskedActions, {
          yPercent: 0, duration: timing.duration, ease: timing.ease, stagger: 0.06,
        }, "invitation");

        const finish = () => {
          started.current = true;
          stopObserving();
          entrance.progress(1).pause();
        };
        finishRef.current = finish;
        const begin = () => {
          const currentGeneration = generation;
          const queue = () => {
            if (currentGeneration !== generation) return;
            frame = window.requestAnimationFrame(() => { entrance.play(); });
          };
          // Use the final font metrics, and leave a cancellable frame for
          // Strict Mode's setup/cleanup cycle before starting the passage.
          if (document.fonts.status === "loading") void document.fonts.ready.then(queue);
          else queue();
        };
        let requested = false;
        const play = () => {
          if (requested || started.current) return;
          requested = true;
          if (section.getBoundingClientRect().bottom <= 0) finish();
          else if (afterPageReveal) cancelStart = afterPageReveal(begin);
          else begin();
        };
        const catchUp = () => {
          if (section.getBoundingClientRect().top <= window.innerHeight * 0.8) play();
        };
        trigger = ScrollTrigger.create({
          trigger: section, start: "top 80%", once: true,
          onEnter: play, onEnterBack: play, onRefresh: catchUp,
        });
        delete content.dataset.heroPending;
        catchUp();
        return entrance;
      };
      let active = true;
      let split: SplitText | undefined;
      if (fixedTitle && (fixedCopy || !copy)) {
        // Keep the homepage's React markup intact. Its single-word title and
        // short copy need no splitting or responsive reconstruction.
        const prepare = () => {
          if (active) context.add(() => { buildEntrance({ lines: [], words: [] }); });
        };
        if (document.fonts.status === "loading") void document.fonts.ready.then(prepare);
        else prepare();
      } else {
        split = SplitText.create(fixedTitle ? [copy as HTMLElement] : [title, ...(copy ? [copy] : [])], {
          type: "lines,words", mask: "lines", autoSplit: true, deepSlice: true, aria: "none",
          linesClass: "hero-text-line", wordsClass: "hero-text-word",
          onRevert: stopObserving,
          onSplit: buildEntrance,
        });
      }

      return () => {
        active = false;
        stopObserving();
        finishRef.current = null;
        split?.revert();
      };
    }, content);
    return () => { media.revert(); };
  }, { scope: contentRef });

  return {
    contentRef,
    revealImmediately: () => {
      started.current = true;
      finishRef.current?.();
      if (contentRef.current) delete contentRef.current.dataset.heroPending;
    },
  };
}
