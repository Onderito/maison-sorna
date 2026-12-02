import ProfilesSection from "./profiles-section";

const founders = [
  {
    id: "julien",
    name: "Julien",
    role: "Fondateur",
    portraitSrc: "/figma/ressentir/fondateurs/julien-portrait.webp",
    editorialSrc: "/figma/ressentir/fondateurs/julien-vignes.webp",
    paragraphs: [
      "J’ai grandi à Sancerre, au milieu des vignes, et le vin ne m’a jamais quitté. Le champagne surtout. Je ne l’ai pas étudié. J’ai appris en goûtant, en lisant, en comparant, avec toujours la même question. D’où vient ce que j’ai dans mon verre ?",
      "Le thé est arrivé de la même manière. Je l’ai goûté comme je goûtais un vin, en cherchant le lieu derrière ce que j’avais dans la tasse. SÖRNA vient de là. Aujourd’hui encore, je prépare moi-même chaque commande.",
    ],
  },
];

export default function FoundersSection() {
  return <ProfilesSection id="les-fondateurs" label="Le fondateur de la Maison" profiles={founders} />;
}
