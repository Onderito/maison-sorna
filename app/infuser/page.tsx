import LegacySectionRedirect from "@/components/legacy-section-redirect";

const sections = {
  "les-cuvees": "/infuser/les-cinq-crus",
  "le-geste": "/infuser/le-geste",
  "faq": "/#faq",
};

export default function Page() {
  return <LegacySectionRedirect sections={sections} fallback="/infuser/les-cinq-crus" />;
}
