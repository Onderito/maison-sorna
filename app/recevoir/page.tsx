import { pageMetadata } from "@/app/lib/seo/site";
import Image from "next/image";
import SeamlessBackgroundVideo from "@/components/seamless-background-video";
import UniversHero from "@/components/univers-hero";
import SiteFooter from "@/components/site-footer";
import ReceptionForm from "./reception-form";
import ReceptionMotion from "./reception-motion";
import styles from "./recevoir.module.css";
import heroMedia from "@/components/hero-media.module.css";

export const metadata = pageMetadata("/recevoir", "Thés pour hôtels, restaurants et bars | SÖRNA", "Des crus de thé pour les restaurants, les pâtissiers, les bars et les hôtels. Découvrez notre accompagnement et demandez une dégustation professionnelle.", "/recevoir/hero-table.webp");

export default function RecevoirPage() {
  return <>
    <ReceptionMotion className={styles.page}>
      <UniversHero id="recevoir" title={<>Le sens<br />de l’accueil</>} subtitle="Hôtellerie, restauration, bar" scrollTarget="#degustation">
        <SeamlessBackgroundVideo src="/recevoir/hero-table-loop-v1.mp4" poster="/recevoir/hero-table-loop-v1-poster.jpg" seamlessLoop className={`size-full ${heroMedia.reception}`} />
        <div className={styles.heroShade} />
      </UniversHero>

      <section id="degustation" className={styles.tasting} aria-labelledby="tasting-title">
        <p className={styles.eyebrow} data-reception-detail>Une rencontre, cinq crus</p><h2 id="tasting-title" data-reception-text>Goûtons <em>ensemble.</em></h2>
        <p data-reception-text>Nous venons à vous, avec les cinq crus et tout le nécessaire. Quarante-cinq minutes, sans engagement : on goûte ensemble, et vous jugez par vous-même de ce qui fonctionne avec vos assiettes, votre service, vos hôtes.</p>
        <div className={styles.buttons} data-reception-detail><a href="#demande" className={styles.button}>Demander une dégustation <span aria-hidden="true">→</span></a><a href="#demande" className={styles.secondaryButton}>Recevoir le book <span aria-hidden="true">→</span></a></div>
        <p className={styles.tastingNote} data-reception-detail>Notre book professionnel vous est envoyé dès votre demande.<br />Les prix professionnels sont communiqués après le rendez-vous.</p>
      </section>

      <section id="demande" className={styles.request} aria-labelledby="request-title">
        <Image src="/recevoir/entree-hotel.webp" alt="" fill sizes="100vw" className={styles.requestImage} />
        <ReceptionForm introduction={<div className={styles.requestIntro}><p className={styles.eyebrow} data-reception-detail>Faisons connaissance</p><h2 id="request-title" data-reception-text>Votre maison,<br /><em>notre rencontre.</em></h2><p data-reception-text>Un lieu, une envie.<br />Imaginons la suite, ensemble.</p></div>} />
      </section>
    </ReceptionMotion>
    <SiteFooter />
  </>;
}
