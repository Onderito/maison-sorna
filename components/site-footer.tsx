import Image from "next/image";
import { TransitionLink as Link } from "@/components/page-transition";
import styles from "./site-footer.module.css";
import { footerNavigationGroups } from "./navigation-submenu-links";

const linkClass = "w-fit underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

export default function SiteFooter() {
  return (
    <footer id="footer" className={styles.footer} aria-label="Pied de page">
      <div className={styles.paper}>
        <div className={styles.columns}>
          <div className={styles.contact}>
            <h2 className={`${styles.heading} uppercase`}>Contact</h2>
            <a href="mailto:contact@sorna.fr" className={`inline-block ${styles.mail} ${linkClass}`}>contact@sorna.fr</a>
            <p className={styles.description}>Une question, une demande&nbsp;: écrivez-nous.</p>
          </div>
          {footerNavigationGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className={`${styles.heading} uppercase`}>{group.title}</h2>
              <ul className={styles.links}>
                {group.links.map((link) => <li key={link.label}><Link href={link.href} className={`inline-block ${linkClass}`}>{link.label}</Link></li>)}
              </ul>
            </nav>
          ))}
          <div>
            <h2 className={`${styles.heading} uppercase`}>Nos réseaux</h2>
            <ul className={styles.links}>
              <li><a href="https://www.instagram.com/sorna_fr/" target="_blank" rel="noopener noreferrer" className={`inline-block ${linkClass}`}>Instagram<span className="sr-only"> (nouvel onglet)</span></a></li>
              <li><a href="https://www.linkedin.com/company/maison-s%C3%B6rna/posts/?feedView=all" target="_blank" rel="noopener noreferrer" className={`inline-block ${linkClass}`}>LinkedIn<span className="sr-only"> (nouvel onglet)</span></a></li>
            </ul>
          </div>
        </div>
        <div className={styles.legal}>
          <span>Mentions légales</span>
          <span>CGV</span>
          <div className="text-right">
            <span>Confidentialité</span>
            <p className={styles.copyright}>© 2026</p>
          </div>
        </div>
      </div>
      <div className={`${styles.photo} image-grain`}>
        <Image src="/figma/footer/window.webp" alt="Une fenêtre ouverte sur les collines, éclairée par une lumière dorée." fill sizes="100vw" className="object-cover" />
        <p className={styles.signature}>SÖRNA</p>
      </div>
    </footer>
  );
}
