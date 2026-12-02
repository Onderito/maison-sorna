import { getProduct } from "@/app/lib/shopify/products";
import { getTeaTastingNotes } from "@/app/lib/shopify/tea-description";
import { getTeaCardEntry, teaEditions } from "../tea-editions";
import type { TeaFinderCru } from "./tea-finder";

// Server-side: the five crus reduced to what the tea finder shows.
export async function loadCrus(): Promise<TeaFinderCru[]> {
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
