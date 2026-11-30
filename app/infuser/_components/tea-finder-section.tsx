import Image from "next/image";
import type { CSSProperties } from "react";
import { getProduct } from "@/app/lib/shopify/products";
import { getTeaTastingNotes } from "@/app/lib/shopify/tea-description";
import { getTeaCardEntry, teaEditions } from "../tea-editions";
import TeaFinder, { type TeaFinderCru } from "./tea-finder";
import TeaFinderReveal from "./tea-finder-reveal";
import styles from "./tea-finder-section.module.css";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

async function loadCrus(): Promise<TeaFinderCru[]> {
  return Promise.all(teaEditions.map(async (edition) => {
    const product = await getProduct(edition.handle).catch(() => null);
    const teaEntry = product ? getTeaCardEntry(product) : null;
    const variants = product?.variants.nodes ?? [];
    const available = variants.filter((item) => item.availableForSale);
    const minimum = (available.length ? available : variants).map((item) => item.price)
      .reduce<{ amount: string; currencyCode: string } | null>((current, price) =>
        !current || Number(price.amount) < Number(current.amount) ? price : current, null);
    return {
      handle: edition.handle,
      title: product?.title ?? edition.title,
      family: teaEntry?.teaType || edition.family,
      notes: getTeaTastingNotes(teaEntry?.sections ?? []),
      price: minimum ? new Intl.NumberFormat("fr-FR", {
        style: "currency", currency: minimum.currencyCode, maximumFractionDigits: 2, minimumFractionDigits: 0,
      }).format(Number(minimum.amount)) : null,
      photograph: teaEntry?.photograph ?? edition.photograph,
      photographAlt: teaEntry?.photographAlt ?? edition.photographAlt,
    };
  }));
}

// Homepage: a quiet invitation after the five crus; the quiz opens in a drawer.
export default async function TeaFinderSection() {
  const crus = await loadCrus();

  return (
    <TeaFinderReveal className={styles.section} labelledBy="tea-finder-section-title">
      <h2 id="tea-finder-section-title" className={styles.title}><span className={styles.mask}><span className={styles.rise} style={order(0)}>Quel thé est fait pour vous ?</span></span></h2>
      <ul className={styles.leaves} aria-hidden="true">
        {crus.map((cru, index) => (
          <li key={cru.handle} className={styles.leaf} style={order(index + 1)}>
            <Image src={cru.photograph} alt="" fill sizes="56px" className={styles.leafImage} />
          </li>
        ))}
      </ul>
      <span className={styles.buttonMask}>
        <span className={styles.riseButton} style={order(6)}>
          <TeaFinder crus={crus} triggerLabel="Commencer" triggerClassName={styles.start} />
        </span>
      </span>
    </TeaFinderReveal>
  );
}
