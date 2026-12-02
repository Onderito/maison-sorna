export const infuserNavigationLinks = [
  { label: "Les cinq crus", href: "/infuser/les-cinq-crus" },
  { label: "Le geste", href: "/infuser/le-geste" },
] as const;

export const ressentirNavigationLinks = [
  { label: "Nos origines", href: "/ressentir/nos-origines" },
  { label: "Notre regard", href: "/ressentir/notre-regard" },
  { label: "La preuve", href: "/ressentir/la-preuve" },
  { label: "À l’origine de la Maison", href: "/ressentir/a-l-origine-de-la-maison" },
  { label: "Ceux qui l’accompagnent", href: "/ressentir/ceux-qui-l-accompagnent" },
] as const;

export const editorialPagePaths = ["/", ...infuserNavigationLinks.map(link => link.href), "/appliquer",
  ...ressentirNavigationLinks.map(link => link.href), "/recevoir"];

export const recevoirNavigationLinks = [
  { label: "Goûtons ensemble", href: "/recevoir#degustation" },
  { label: "Faisons connaissance", href: "/recevoir#demande" },
] as const;

export const footerNavigationGroups = [
  { title: "Infuser", links: infuserNavigationLinks },
  { title: "Appliquer", links: [
    { label: "Le second versant", href: "/appliquer#le-second-versant" },
  ] },
  { title: "Ressentir", links: ressentirNavigationLinks },
  { title: "Recevoir", links: recevoirNavigationLinks },
] as const;

export function getNavigationSubmenuLinks(href: string) {
  if (href === "/infuser") return infuserNavigationLinks;
  if (href === "/recevoir") return recevoirNavigationLinks;
  if (href === "/ressentir") return ressentirNavigationLinks;
  return undefined;
}
