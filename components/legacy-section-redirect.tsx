"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LegacySectionRedirect({ sections, fallback }: {
  sections: Record<string, string>;
  fallback: string;
}) {
  const router = useRouter();
  useEffect(() => {
    const section = window.location.hash.slice(1);
    router.replace(Object.hasOwn(sections, section) ? sections[section] : fallback);
  }, [router, sections, fallback]);

  return <noscript><Link href={fallback}>Accéder à la rubrique</Link></noscript>;
}
