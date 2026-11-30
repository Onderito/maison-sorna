"use client";

import { useRef, useState } from "react";
import { CustomEase } from "gsap/CustomEase";
import { gsap, useGSAP } from "./gsap";

gsap.registerPlugin(CustomEase);

type NavigationState = { docked: boolean; surface: boolean };

export function useSiteNavigation(overlay: boolean, pathname: string, hydrated: boolean) {
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<NavigationState>({ docked: !overlay, surface: false });

  useGSAP((_, contextSafe) => {
    const header = headerRef.current;
    const bar = barRef.current;
    const surfaceElement = surfaceRef.current;
    if (!header || !bar || !surfaceElement || !contextSafe) return;

    const ease = CustomEase.create("", "0.2,-0.03,0.52,0.99");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previousState: NavigationState | null = null;

    gsap.set(surfaceElement, { x: 0, xPercent: -50 });

    const update = contextSafe((immediate = false) => {
      const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const y = Math.min(maxY, Math.max(0, window.scrollY));
      const homeMedia = pathname === "/" ? document.querySelector<HTMLElement>("[data-home-hero-media]") : null;
      const overlayEnd = homeMedia ? homeMedia.getBoundingClientRect().bottom + y : window.innerHeight;
      const surface = pathname !== "/panier" && (overlay ? y >= Math.max(48, overlayEnd - 88) : y > 48);
      const docked = !overlay || (homeMedia ? surface : y > 48);
      const next = { docked, surface };
      const duration = !previousState || immediate || reduced.matches ? 0 : 0.3;
      const options = { duration, ease, overwrite: "auto" as const };

      if (!previousState || previousState.docked !== docked || immediate) {
        const homeOffset = window.matchMedia("(max-width: 767px)").matches ? 32 : 40;
        gsap.to(bar, { y: docked ? 0 : pathname === "/" ? homeOffset : Math.min(40, Math.max(16, window.innerHeight * 0.03)), ...options });
      }
      if (!previousState || previousState.surface !== surface || immediate) {
        gsap.to(surfaceElement, { opacity: surface ? 1 : 0, y: surface ? 0 : -8, ...options });
      }

      previousState = next;
      setState((current) => current.docked === docked && current.surface === surface
        ? current : next);
    });

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };
    const updateImmediately = () => update(true);

    update(true);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", updateImmediately);
    reduced.addEventListener("change", updateImmediately);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", updateImmediately);
      reduced.removeEventListener("change", updateImmediately);
    };
  }, { scope: headerRef, dependencies: [overlay, pathname, hydrated], revertOnUpdate: true });

  return { headerRef, barRef, surfaceRef, state };
}
