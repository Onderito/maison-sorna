"use client";

import type { ReactNode } from "react";
import { useHospitalityEntrance } from "@/animations/use-hospitality-entrance";

export default function HospitalityReveal({ className, children }: { className: string; children: ReactNode }) {
  const sectionRef = useHospitalityEntrance();
  return <section ref={sectionRef} className={className} aria-labelledby="hospitality-title">{children}</section>;
}
