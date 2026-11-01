export type Question = {
  id: string;
  level: 1 | 2 | 3;
  subject: "reading" | "math";
  prompt: string;
  options: string[];
  correct: number;
  explanation: string;
};

export const initialTest: Question[] = [
  {
    id: "r1",
    level: 1,
    subject: "reading",
    prompt: "Le chat boit du lait. Que boit le chat ?",
    options: ["Du lait", "De l'eau", "Du jus", "Du thé"],
    correct: 0,
    explanation: "La phrase dit directement que le chat boit du lait.",
  },
  {
    id: "m1",
    level: 1,
    subject: "math",
    prompt: "3 + 4 = ?",
    options: ["6", "7", "8", "9"],
    correct: 1,
    explanation: "En comptant quatre à partir de trois, on arrive à sept.",
  },
  {
    id: "r2",
    level: 2,
    subject: "reading",
    prompt: "Sara va à l'école à pied car elle habite près. Pourquoi Sara marche-t-elle ?",
    options: ["Elle habite près", "Elle est en retard", "Il pleut", "Elle aime courir"],
    correct: 0,
    explanation: "Le mot « car » donne la raison : sa maison est proche de l'école.",
  },
  {
    id: "m2",
    level: 2,
    subject: "math",
    prompt: "6 × 7 = ?",
    options: ["36", "42", "48", "45"],
    correct: 1,
    explanation: "Six groupes de sept font 42.",
  },
  {
    id: "r3",
    level: 3,
    subject: "reading",
    prompt:
      "Dans un village sans électricité, Omar lit chaque soir à la lumière d'une lampe solaire. Que peut-on conclure ?",
    options: [
      "Il aime lire malgré le manque d'électricité",
      "Il a peur du noir",
      "Il n'aime pas l'école",
      "Le village est en ville",
    ],
    correct: 0,
    explanation: "La lampe solaire lui permet de continuer à lire malgré le manque d'électricité.",
  },
  {
    id: "m3",
    level: 3,
    subject: "math",
    prompt: "15 % de 200 = ?",
    options: ["20", "30", "40", "25"],
    correct: 1,
    explanation: "10 % de 200 font 20 et 5 % font 10, donc 15 % font 30.",
  },
];
