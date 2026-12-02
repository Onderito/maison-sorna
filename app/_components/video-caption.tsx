"use client";

import { useScrollBrighten } from "@/animations/use-scroll-brighten";
import styles from "./video-section.module.css";

export default function VideoCaption() {
  const textRef = useScrollBrighten<HTMLParagraphElement>();
  return <p ref={textRef} className={styles.caption}>Laisser à la feuille le temps de&nbsp;s’ouvrir.</p>;
}
