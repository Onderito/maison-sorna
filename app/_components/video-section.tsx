import Image from "next/image";
import styles from "./video-section.module.css";

// Full-screen film slot on the homepage. A still stands in until the video is ready.
export default function VideoSection() {
  return (
    <section className={styles.section} aria-label="Film SÖRNA">
      <Image src="/figma/infuser/landscape.png" alt="" fill sizes="100vw" className={styles.media} />
    </section>
  );
}
