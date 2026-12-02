import Image from "next/image";
import Link from "next/link";
import { getProduct } from "@/app/lib/shopify/products";
import { getTeaCardEntry, teaEditions } from "../tea-editions";
import { getTeaCollectionDescription, getTeaTastingNotes } from "@/app/lib/shopify/tea-description";
import ProductDialog from "@/components/product-dialog";
import TeaCardDetails from "./tea-card-details";
import TeaCollectionStatement from "./tea-collection-statement";
import TeaCollectionEntrance from "./tea-collection-entrance";
import TeaFinder from "./tea-finder";
import { loadCrus } from "./load-tea-finder-crus";
import styles from "./tea-collection.module.css";

// "page": Infuser collection with sidebar and closing statement.
// "row": homepage strip, the same cards side by side under a short header.
export default async function TeaCollection({ variant = "page" }: { variant?: "page" | "row" } = {}) {
  const entries = await Promise.all(teaEditions.map(async (edition) => {
    try {
      return { edition, product: await getProduct(edition.handle), failed: false };
    } catch {
      console.error(`Impossible de charger le cru ${edition.handle} depuis Shopify.`);
      return { edition, product: null, failed: true };
    }
  }));
  // Homepage strip: each card arrives whole; only the large Infuser cards
  // reveal their copy line by line. Omitted attributes skip that animation.
  const textReveal = variant === "page" ? "" : undefined;

  const header = (
    <header data-collection-header className={`${styles.header} ${variant === "row" ? styles.rowHeader : ""}`}>
      <h2 id="collection-title"><span className={styles.titleMask}><span data-collection-title>À chacun<br />son sommet</span></span></h2>
      <p data-collection-introduction>Cinq crus à infuser plusieurs fois. À chaque infusion, la feuille révèle de nouvelles nuances.</p>
    </header>
  );

  const cards = (
    <ul className={`${styles.collection} ${variant === "row" ? styles.row : ""}`}>
        {entries.map(({ edition, product, failed }, index) => {
          const isFavorite = edition.handle === "sourcil-dor";
          const teaEntry = product ? getTeaCardEntry(product) : null;
          const photograph = teaEntry?.photograph ?? edition.photograph;
          const photographAlt = teaEntry?.photographAlt ?? edition.photographAlt;
          const variants = product?.variants.nodes ?? [];
          const available = variants.filter((variant) => variant.availableForSale);
          const cheapest = (available.length ? available : variants).reduce<(typeof variants)[number] | null>((current, item) =>
            !current || Number(item.price.amount) < Number(current.price.amount) ? item : current, null);
          const minimum = cheapest?.price ?? null;
          // The format the price buys (e.g. "50 g"), read from the Shopify variant.
          const format = cheapest ? (cheapest.selectedOptions?.find((option) => option.name !== "Title")?.value
            ?? (cheapest.title !== "Default Title" ? cheapest.title : "")) : "";
          const price = minimum ? new Intl.NumberFormat("fr-FR", {
            style: "currency", currency: minimum.currencyCode, maximumFractionDigits: 2, minimumFractionDigits: 0,
          }).format(Number(minimum.amount)) : null;
          const description = getTeaCollectionDescription(teaEntry?.sections ?? []);
          // Homepage strip: the tasting notes alone, not the editorial description.
          const notes = variant === "row" ? getTeaTastingNotes(teaEntry?.sections ?? []) : "";
          const contents = <>
            <span className={styles.family}>{teaEntry?.teaType || edition.family}</span>
            <span className={styles.number} aria-hidden="true">{teaEntry?.cuvee ?? ["I", "II", "III", "IV", "V"][index]}</span>
            {isFavorite && <span className={styles.favoriteLabel}>Notre coup de cœur</span>}
            <div className={styles.artwork} data-product-artwork>
              <Image src={photograph} alt={photographAlt} fill sizes={variant === "row" ? "(min-width: 1200px) 20vw, 80vw" : "(min-width: 1200px) 48vw, 100vw"} className={styles.botanical} />
            </div>
            <div className={styles.copy} data-collection-copy={textReveal}>
              <h3 className={styles.textMask}><span data-collection-reveal={textReveal}>{product?.title ?? edition.title}</span></h3>
              {(notes || description) && <p className={`${styles.description} ${styles.textMask}`}><span data-collection-reveal={textReveal}>{notes || description}</span></p>}
              <div className={styles.textMask}><div className={styles.bottom} data-collection-reveal={textReveal}>
                {price && <p className={styles.price}>{variant === "row" ? (available.length ? null : "Épuisé · ") : available.length ? "À partir de " : "Épuisé · "}<span>{price}</span>{format && <small className={styles.format}>/{format.match(/\d+(?:[.,]\d+)?\s*k?g\b/i)?.[0].replace(/\s*(k?g)$/i, "\u00a0$1") ?? format}</small>}</p>}
                <span className={styles.discover}>{product ? "Découvrir le cru" : failed ? "Indisponible pour le moment" : "Présentation à venir"}</span>
              </div></div>
            </div>
          </>;
          return <li key={edition.handle} id={`collection-${edition.handle}`} data-collection-card data-tea-family={teaEntry?.teaType || edition.family} data-favorite={isFavorite || undefined}>
            {product && teaEntry ? (
              <ProductDialog href={`/produits/${product.handle}`} title={product.title} trigger={contents} triggerClassName={styles.card} image={
                <Image src={photograph} alt={photographAlt} fill loading="eager" sizes="(min-width: 1200px) 50vw, 100vw" className="object-contain" />
              }>
                <TeaCardDetails entry={teaEntry} presentation="dialog" />
              </ProductDialog>
            ) : product ? <Link href={`/produits/${product.handle}`} className={styles.card}>{contents}</Link> : <article className={`${styles.card} ${styles.preview}`}>{contents}</article>}
          </li>;
        })}
    </ul>
  );

  if (variant === "row") {
    const crus = await loadCrus();
    return (
      <TeaCollectionEntrance className={styles.rowSection}>
        <div className={styles.rowTop}>
          {header}
          <TeaFinder crus={crus} />
        </div>
        {cards}
      </TeaCollectionEntrance>
    );
  }

  return (
    <TeaCollectionEntrance>
      <div className={styles.layout}>
      <aside className={styles.sidebar}>
      {header}
      <nav aria-label="Les cinq crus" className={styles.navigation}>
        {entries.map(({ edition, product }, index) => (
          <a key={edition.handle} href={`#collection-${edition.handle}`} data-collection-nav data-tea-family={(product ? getTeaCardEntry(product)?.teaType : null) || edition.family}>
            <span className={styles.navNumber} aria-hidden="true">{["I", "II", "III", "IV", "V"][index]}</span>
            <span className={styles.navCopy}>
              <span>{product?.title ?? edition.title}</span>
              <span className={styles.navFamily}>{(product ? getTeaCardEntry(product)?.teaType : null) || edition.family}</span>
            </span>
            <span className={styles.navArrow} aria-hidden="true">→</span>
          </a>
        ))}
      </nav>
      </aside>
      {cards}
      </div>
      <TeaCollectionStatement className={styles.ending}>
        <p className={styles.statement}>Nous choisissons chaque thé pour ce qu’il a de singulier. Une origine, une récolte, un caractère que les gestes viennent révéler.</p>
        <p className={styles.statementSignature}>SÖRNA</p>
      </TeaCollectionStatement>
    </TeaCollectionEntrance>
  );
}
