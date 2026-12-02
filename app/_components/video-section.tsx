import Image from "next/image";
import VideoCaption from "./video-caption";
import styles from "./video-section.module.css";

// Full-screen film slot on the homepage, with one sentence on the left that
// brightens as you scroll. A still stands in until the video is ready.
export default function VideoSection() {
  return (
    <section className={styles.section} aria-label="Film SÖRNA">
      <Image src="/accueil/infusion-poster.webp" alt="Thé versé dans un bol en céramique, à la lumière du soir" fill sizes="100vw" className={styles.media} />
      <VideoCaption />
    </section>
  );
}
