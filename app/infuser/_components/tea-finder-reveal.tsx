"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Holds the section's masked lines below their masks until it scrolls into
// view, then lets the CSS transitions bring them up once.
export default function TeaFinderReveal({ className, labelledBy, children }: {
  className: string;
  labelledBy: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (section.getBoundingClientRect().top < innerHeight * 0.75) return;
    section.dataset.pending = "";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      delete section.dataset.pending;
      observer.disconnect();
    }, { rootMargin: "0px 0px -25% 0px" });
    observer.observe(section);
    return () => {
      observer.disconnect();
      delete section.dataset.pending;
    };
  }, []);

  return <section ref={sectionRef} className={className} aria-labelledby={labelledBy}>{children}</section>;
}
