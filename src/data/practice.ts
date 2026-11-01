import { shuffle, type Level } from "../lib/scoring";
import type { Question } from "./questions";
import { readingTranslations } from "./readingTranslations";

export type Subject = "all" | "reading" | "math";
export const SESSION_LENGTH = 5;

// Le français est écrit ici ; les traductions viennent de readingTranslations.ts
const reading = (
  id: string,
  level: Level,
  prompt: string,
  options: string[],
  correct: number,
  explanation: string,
): Question => ({
  id,
  level,
  subject: "reading",
  correct,
  text: { fr: { prompt, options, explanation }, ...(readingTranslations[id] ?? {}) },
});

export const readingBank: Question[] = [
  reading(
    "rb1",
    1,
    "Le soleil se lève le matin. Quand le soleil se lève-t-il ?",
    ["Le matin", "Le soir", "La nuit", "Jamais"],
    0,
    "La phrase le dit directement : le soleil se lève le matin.",
  ),
  reading(
    "rb2",
    1,
    "Lina range son livre dans son sac. Où est le livre ?",
    ["Sur la table", "Dans son sac", "Dans le jardin", "À la bibliothèque"],
    1,
    "Lina a rangé son livre dans son sac.",
  ),
  reading(
    "rb3",
    1,
    "Le chien court dans le jardin. Qui court ?",
    ["Le chat", "L'oiseau", "Le chien", "L'enfant"],
    2,
    "Le sujet de « court » est « le chien ».",
  ),
  reading(
    "rb4",
    1,
    "Quel mot est le nom d'un animal ?",
    ["Table", "Cheval", "Livre", "Porte"],
    1,
    "Le cheval est un animal. Les autres mots sont des objets.",
  ),
  reading(
    "rb5",
    1,
    "Complète : Le chat ___ du lait.",
    ["boit", "court", "dort", "lit"],
    0,
    "On boit du lait : « Le chat boit du lait ».",
  ),

  reading(
    "rb6",
    2,
    "Après la pluie, Adam met des bottes pour sortir. Pourquoi ?",
    [
      "Pour garder ses pieds au sec",
      "Pour courir plus vite",
      "Pour lire dehors",
      "Pour faire du bruit",
    ],
    0,
    "Les bottes protègent les pieds des flaques et de l'humidité.",
  ),
  reading(
    "rb7",
    2,
    "Maya arrose les plantes chaque matin. À quelle fréquence arrose-t-elle ?",
    ["Une fois par mois", "Tous les matins", "Jamais", "Seulement le soir"],
    1,
    "« Chaque matin » veut dire tous les matins.",
  ),
  reading(
    "rb8",
    2,
    "Quel est le contraire de « grand » ?",
    ["gros", "long", "petit", "haut"],
    2,
    "Le contraire de grand est petit.",
  ),
  reading(
    "rb9",
    2,
    "Le bus est en retard, donc Sami attend à l'arrêt. Pourquoi attend-il ?",
    [
      "Il a perdu son cartable",
      "Le bus n'est pas encore arrivé",
      "Il aime la pluie",
      "Il va à pied",
    ],
    1,
    "Le bus est en retard : il n'est pas encore arrivé à l'arrêt.",
  ),
  reading(
    "rb10",
    2,
    "Quel mot est un verbe ?",
    ["rouge", "maison", "courir", "petit"],
    2,
    "« Courir » est une action : c'est un verbe.",
  ),

  reading(
    "rb11",
    3,
    "La bibliothèque prête des livres gratuitement pour que tout le monde puisse lire. Quel est son but ?",
    [
      "Vendre plus de livres",
      "Fermer plus tôt",
      "Réserver les livres aux professeurs",
      "Rendre la lecture accessible à tous",
    ],
    3,
    "Le prêt gratuit enlève un obstacle financier à la lecture.",
  ),
  reading(
    "rb12",
    3,
    "Même fatigué, Yassine termine calmement son exercice. Quelle qualité montre-t-il ?",
    ["Il est pressé", "Il persévère", "Il abandonne", "Il refuse l'effort"],
    1,
    "Persévérer, c'est continuer malgré la fatigue ou la difficulté.",
  ),
  reading(
    "rb13",
    3,
    "Le brouillard cache la route et le conducteur ralentit. Pourquoi est-ce prudent ?",
    ["On voit moins loin", "La route est vide", "Pour arriver plus tôt", "Pour lire un livre"],
    0,
    "Quand on voit moins bien, ralentir laisse plus de temps pour réagir.",
  ),
  reading(
    "rb14",
    3,
    "Quel est le pluriel de « cheval » ?",
    ["chevals", "chevaus", "chevaux", "chevalx"],
    2,
    "Le pluriel de cheval est chevaux.",
  ),
  reading(
    "rb15",
    3,
    "Nour met de côté 5 dirhams par semaine pour acheter un livre à 40 dirhams. Que peut-on conclure ?",
    [
      "Elle l'aura demain",
      "Il lui faudra 8 semaines",
      "Elle ne pourra jamais l'acheter",
      "Le livre coûte 5 dirhams",
    ],
    1,
    "40 ÷ 5 = 8 : il lui faudra 8 semaines.",
  ),
];

// ----- Maths générées au hasard, avec explications en 3 langues -----
type Tri = { fr: string; en: string; ar: string };

const rnd = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
let counter = 0;

const expr = (e: string): Tri => ({ fr: `${e} = ?`, en: `${e} = ?`, ar: `${e} = ؟` });

const addTxt = (a: number, b: number, r: number): Tri => ({
  fr: `${a} et ${b} font ${r}.`,
  en: `${a} plus ${b} makes ${r}.`,
  ar: `${a} زائد ${b} يساوي ${r}.`,
});
const subTxt = (a: number, b: number, r: number): Tri => ({
  fr: `Si on enlève ${b} de ${a}, il reste ${r}.`,
  en: `Take ${b} away from ${a} and ${r} is left.`,
  ar: `إذا طرحنا ${b} من ${a} يبقى ${r}.`,
});
const mulTxt = (a: number, b: number, r: number): Tri => ({
  fr: `${a} groupes de ${b} font ${r}.`,
  en: `${a} groups of ${b} make ${r}.`,
  ar: `${a} مجموعات من ${b} تعطي ${r}.`,
});

function makeMath(level: Level): Question {
  let prompt: Tri;
  let answer: number;
  let explanation: Tri;

  if (level === 1) {
    if (Math.random() < 0.5) {
      const a = rnd(1, 9);
      const b = rnd(1, 9);
      answer = a + b;
      prompt = expr(`${a} + ${b}`);
      explanation = addTxt(a, b, answer);
    } else {
      const a = rnd(6, 18);
      const b = rnd(1, Math.min(9, a));
      answer = a - b;
      prompt = expr(`${a} − ${b}`);
      explanation = subTxt(a, b, answer);
    }
  } else if (level === 2) {
    if (Math.random() < 0.5) {
      const a = rnd(11, 20);
      const b = rnd(2, 9);
      answer = a - b;
      prompt = expr(`${a} − ${b}`);
      explanation = subTxt(a, b, answer);
    } else {
      const a = rnd(2, 5);
      const b = rnd(2, 9);
      answer = a * b;
      prompt = expr(`${a} × ${b}`);
      explanation = mulTxt(a, b, answer);
    }
  } else if (Math.random() < 0.5) {
    const a = rnd(3, 9);
    const b = rnd(4, 9);
    answer = a * b;
    prompt = expr(`${a} × ${b}`);
    explanation = mulTxt(a, b, answer);
  } else {
    const pct = [10, 25, 50][rnd(0, 2)];
    const base = [20, 40, 60, 80, 100, 200][rnd(0, 5)];
    answer = (base * pct) / 100;
    prompt = {
      fr: `${pct} % de ${base} = ?`,
      en: `${pct}% of ${base} = ?`,
      ar: `${pct}٪ من ${base} = ؟`,
    };
    explanation =
      pct === 50
        ? {
            fr: `50 %, c'est la moitié : la moitié de ${base} est ${answer}.`,
            en: `50% is one half: half of ${base} is ${answer}.`,
            ar: `50٪ تعني النصف: نصف ${base} هو ${answer}.`,
          }
        : pct === 25
          ? {
              fr: `25 %, c'est un quart : le quart de ${base} est ${answer}.`,
              en: `25% is one quarter: a quarter of ${base} is ${answer}.`,
              ar: `25٪ تعني الربع: ربع ${base} هو ${answer}.`,
            }
          : {
              fr: `10 %, c'est la dixième partie : ${base} ÷ 10 = ${answer}.`,
              en: `10% is one tenth: ${base} ÷ 10 = ${answer}.`,
              ar: `10٪ تعني العُشر: ${base} ÷ 10 = ${answer}.`,
            };
  }

  const wrong: number[] = [];
  for (const d of shuffle([1, -1, 2, -2, 10, -10, 3])) {
    const value = answer + d;
    if (value >= 0 && !wrong.includes(value)) wrong.push(value);
    if (wrong.length === 3) break;
  }
  const options = [String(answer), ...wrong.map(String)];

  return {
    id: `m${level}-${++counter}`,
    level,
    subject: "math",
    correct: 0,
    text: {
      fr: { prompt: prompt.fr, options, explanation: explanation.fr },
      en: { prompt: prompt.en, options, explanation: explanation.en },
      ar: { prompt: prompt.ar, options, explanation: explanation.ar },
    },
  };
}

function makeMathSet(level: Level, count: number): Question[] {
  const seen = new Set<string>();
  const set: Question[] = [];
  let guard = 0;
  while (set.length < count && guard < 50) {
    guard += 1;
    const q = makeMath(level);
    const key = q.text.fr.prompt;
    if (seen.has(key)) continue;
    seen.add(key);
    set.push(q);
  }
  return set;
}

export function buildTraining(level: Level, subject: Subject): Question[] {
  const pool = shuffle(readingBank.filter((q) => q.level === level));
  if (subject === "reading") return pool.slice(0, SESSION_LENGTH);
  if (subject === "math") return makeMathSet(level, SESSION_LENGTH);
  const math = makeMathSet(level, 2);
  return [pool[0], math[0], pool[1], math[1], pool[2]];
}
