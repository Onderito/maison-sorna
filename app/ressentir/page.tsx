import LegacySectionRedirect from "@/components/legacy-section-redirect";

const sections = {
  "les-origines": "/ressentir/nos-origines",
  "le-regard": "/ressentir/notre-regard",
  "la-preuve": "/ressentir/la-preuve",
  "a-l-origine-de-la-maison": "/ressentir/a-l-origine-de-la-maison",
  "ceux-qui-l-accompagnent": "/ressentir/ceux-qui-l-accompagnent",
};

export default function Page() {
  return <LegacySectionRedirect sections={sections} fallback="/ressentir/nos-origines" />;
}
