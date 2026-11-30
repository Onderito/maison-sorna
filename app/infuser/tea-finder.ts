// "Quel thé est fait pour vous ?" — questions and how each answer leans
// toward the five crus. Scores are summed; the highest total wins.

export type TeaHandle = "pivoine-royale" | "brume-des-cimes" | "miel-dorchidee" | "sourcil-dor" | "ecorce-de-feu";

export type TeaFinderAnswer = { label: string; scores: Partial<Record<TeaHandle, number>> };
export type TeaFinderQuestion = { id: string; title: string; answers: TeaFinderAnswer[] };

export const teaFinderQuestions: TeaFinderQuestion[] = [
  {
    id: "moment",
    title: "À quel moment l’imaginez-vous ?",
    answers: [
      { label: "Le matin, pour commencer la journée", scores: { "sourcil-dor": 2, "ecorce-de-feu": 2, "brume-des-cimes": 1 } },
      { label: "L’après-midi, le temps d’une pause", scores: { "miel-dorchidee": 2, "brume-des-cimes": 2, "pivoine-royale": 1 } },
      { label: "Le soir, au calme", scores: { "pivoine-royale": 2, "miel-dorchidee": 1 } },
    ],
  },
  {
    id: "intensite",
    title: "Quelle intensité recherchez-vous ?",
    answers: [
      { label: "Délicate, presque aérienne", scores: { "pivoine-royale": 3, "brume-des-cimes": 1 } },
      { label: "Ronde et enveloppante", scores: { "miel-dorchidee": 2, "sourcil-dor": 2 } },
      { label: "Profonde, avec du caractère", scores: { "ecorce-de-feu": 3, "sourcil-dor": 1 } },
    ],
  },
  {
    id: "aromes",
    title: "Vers quels arômes allez-vous ?",
    answers: [
      { label: "Floral et mielleux", scores: { "miel-dorchidee": 3, "pivoine-royale": 2 } },
      { label: "Frais et végétal", scores: { "brume-des-cimes": 3 } },
      { label: "Gourmand, fruits confits et cacao", scores: { "sourcil-dor": 3 } },
      { label: "Boisé, grillé, minéral", scores: { "ecorce-de-feu": 3, "brume-des-cimes": 1 } },
    ],
  },
  {
    id: "habitude",
    title: "Et vous, avec le thé ?",
    answers: [
      { label: "Je découvre", scores: { "sourcil-dor": 1, "miel-dorchidee": 1, "pivoine-royale": 1 } },
      { label: "J’en bois souvent", scores: { "miel-dorchidee": 1, "brume-des-cimes": 1 } },
      { label: "Je cherche des thés rares et marqués", scores: { "ecorce-de-feu": 2, "brume-des-cimes": 1 } },
    ],
  },
];

/** Ranks the crus for the chosen answers (indexes per question). Ties go to
 * the cru favoured by the aroma answer, then to the collection order. */
export function rankTeas(answers: number[], order: string[]) {
  const totals = new Map(order.map((handle) => [handle, 0]));
  answers.forEach((answerIndex, questionIndex) => {
    const scores = teaFinderQuestions[questionIndex]?.answers[answerIndex]?.scores ?? {};
    Object.entries(scores).forEach(([handle, score]) => {
      if (totals.has(handle)) totals.set(handle, (totals.get(handle) ?? 0) + (score ?? 0));
    });
  });
  const aromaIndex = teaFinderQuestions.findIndex((question) => question.id === "aromes");
  const aroma = teaFinderQuestions[aromaIndex]?.answers[answers[aromaIndex]]?.scores ?? {};
  return [...order].sort((a, b) =>
    (totals.get(b) ?? 0) - (totals.get(a) ?? 0)
    || (aroma[b as TeaHandle] ?? 0) - (aroma[a as TeaHandle] ?? 0)
    || order.indexOf(a) - order.indexOf(b));
}
