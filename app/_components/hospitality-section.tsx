import Image from "next/image";
import { TransitionLink } from "@/components/page-transition";
import HospitalityReveal from "./hospitality-reveal";
import styles from "./hospitality-section.module.css";

// Homepage invitation to professionals: title top left, the photograph on
// columns 3–7, copy and action on columns 8–10 resting on the image's foot.
export default function HospitalitySection() {
  return (
    <HospitalityReveal className={styles.section}>
      <h2 id="hospitality-title" className={styles.title} data-hospitality-title>De nos sommets<br />à votre carte</h2>
      <div className={styles.photo} data-hospitality-photo>
        <div className={styles.photoInner} data-hospitality-photo-inner>
        <Image
          src="/accueil/recevoir-plateau.webp"
          alt="Une main pose une tasse de thé sur un plateau, dans une chambre baignée de lumière."
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={styles.image}
        />
        </div>
      </div>
      <div className={styles.copy}>
        <p data-hospitality-copy>Hôtels, restaurants, bars&nbsp;: proposez nos crus à vos hôtes. Nous vous accompagnons pour la sélection, le service et la formation de vos équipes.</p>
        <TransitionLink href="/recevoir#demande" className={styles.cta} data-hospitality-action>Recevoir SÖRNA</TransitionLink>
      </div>
    </HospitalityReveal>
  );
}
