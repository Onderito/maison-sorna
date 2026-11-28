export type ProcessImage = {
  src: string;
  alt: string;
};

export type ProcessStep = {
  number: number;
  title: string;
  description: string | null;
  cuvees: readonly string[];
  images: {
    botanical: ProcessImage;
    scene: ProcessImage;
  } | null;
};

export const processSteps: readonly [
  ProcessStep,
  ProcessStep,
  ProcessStep,
  ProcessStep,
  ProcessStep,
] = [
  {
    number: 1,
    title: "Récolte",
    cuvees: ["Pivoine Royale", "Brume des Cimes", "Écorce de Feu", "Miel d’Orchidée", "Sourcil d’Or"],
    description:
      "Au printemps, chaque cru appelle sa propre cueillette.\nLe choix de la pousse donne au thé son premier caractère.",
    images: {
      botanical: {
        src: "/figma/infuser/process/01-illu.webp",
        alt: "Jeunes feuilles de thé sur leur tige",
      },
      scene: {
        src: "/figma/infuser/process/01-recolte.webp",
        alt: "Cueilleuse au chapeau de paille penchée sur les théiers, un sac de toile sur l’épaule",
      },
    },
  },
  {
    number: 2,
    title: "Flétrissage",
    cuvees: ["Pivoine Royale", "Écorce de Feu", "Miel d’Orchidée", "Sourcil d’Or"],
    description:
      "Sur des claies, les feuilles perdent une part de leur eau et s’assouplissent.\nPour Pivoine Royale, ce repos à l’air est suivi d’un simple séchage.",
    images: {
      botanical: {
        src: "/figma/infuser/process/02-illu.webp",
        alt: "Feuille de thé assouplie par le flétrissage",
      },
      scene: {
        src: "/figma/infuser/process/02-fletrissage.webp",
        alt: "Claies de bambou chargées de feuilles de thé, près d’une fenêtre ouverte sur la montagne",
      },
    },
  },
  {
    number: 3,
    title: "Oxydation",
    cuvees: ["Écorce de Feu", "Miel d’Orchidée", "Sourcil d’Or"],
    description:
      "Au contact de l’air, la feuille brunit et ses arômes se transforment.\nL’oxydation est arrêtée pour les oolongs, et menée jusqu’au bout pour Sourcil d’Or.",
    images: {
      botanical: {
        src: "/figma/infuser/process/03-illu.webp",
        alt: "Feuille de thé en cours d’oxydation",
      },
      scene: {
        src: "/figma/infuser/process/03-oxydation.webp",
        alt: "Artisan travaillant à la main les feuilles de thé étalées dans un bac",
      },
    },
  },
  {
    number: 4,
    title: "Fixation",
    cuvees: ["Brume des Cimes", "Écorce de Feu", "Miel d’Orchidée"],
    description:
      "La chaleur arrête l’oxydation de la feuille.\nElle intervient tôt pour le thé vert, plus tard pour les oolongs, avant le roulage et le séchage.",
    images: {
      botanical: {
        src: "/figma/infuser/process/04-illu.webp",
        alt: "Feuille de thé après la fixation",
      },
      scene: {
        src: "/figma/infuser/process/04.webp",
        alt: "Feuilles de thé travaillées pendant la chauffe",
      },
    },
  },
  {
    number: 5,
    title: "Torréfaction",
    cuvees: ["Écorce de Feu"],
    description:
      "Pour Écorce de Feu, une torréfaction lente précède un long repos.\nLe feu se fond dans la feuille et lui donne sa longueur en bouche.",
    images: {
      botanical: {
        src: "/figma/infuser/process/05-illu.webp",
        alt: "Feuilles de thé après la torréfaction",
      },
      scene: {
        src: "/figma/infuser/process/05.webp",
        alt: "Feuilles de thé torréfiées dans un panier",
      },
    },
  },
];
