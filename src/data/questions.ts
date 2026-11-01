import type { Lang } from "../i18n";

export type QuestionText = { prompt: string; options: string[]; explanation: string };

export type Question = {
  id: string;
  level: 1 | 2 | 3;
  subject: "reading" | "math";
  correct: number;
  text: { fr: QuestionText } & Partial<Record<Lang, QuestionText>>;
};

// Donne le texte de la question dans la langue choisie (français si la traduction manque)
export function localize(q: Question, lang: Lang): QuestionText {
  return q.text[lang] ?? q.text.fr;
}

export const initialTest: Question[] = [
  {
    id: "r1",
    level: 1,
    subject: "reading",
    correct: 0,
    text: {
      fr: {
        prompt: "Le chat boit du lait. Que boit le chat ?",
        options: ["Du lait", "De l'eau", "Du jus", "Du thé"],
        explanation: "La phrase dit directement que le chat boit du lait.",
      },
      en: {
        prompt: "The cat drinks milk. What does the cat drink?",
        options: ["Milk", "Water", "Juice", "Tea"],
        explanation: "The sentence tells us directly that the cat drinks milk.",
      },
      ar: {
        prompt: "يشرب القط الحليب. ماذا يشرب القط؟",
        options: ["الحليب", "الماء", "العصير", "الشاي"],
        explanation: "تخبرنا الجملة مباشرة أن القط يشرب الحليب.",
      },
    },
  },
  {
    id: "m1",
    level: 1,
    subject: "math",
    correct: 1,
    text: {
      fr: {
        prompt: "3 + 4 = ?",
        options: ["6", "7", "8", "9"],
        explanation: "En comptant quatre à partir de trois, on arrive à sept.",
      },
      en: {
        prompt: "3 + 4 = ?",
        options: ["6", "7", "8", "9"],
        explanation: "Counting on four from three gives seven.",
      },
      ar: {
        prompt: "3 + 4 = ؟",
        options: ["6", "7", "8", "9"],
        explanation: "عندما نعدّ أربعة بعد الثلاثة نصل إلى سبعة.",
      },
    },
  },
  {
    id: "r2",
    level: 2,
    subject: "reading",
    correct: 0,
    text: {
      fr: {
        prompt: "Sara va à l'école à pied car elle habite près. Pourquoi Sara marche-t-elle ?",
        options: ["Elle habite près", "Elle est en retard", "Il pleut", "Elle aime courir"],
        explanation: "Le mot « car » donne la raison : sa maison est proche de l'école.",
      },
      en: {
        prompt: "Sara walks to school because she lives nearby. Why does Sara walk?",
        options: ["She lives nearby", "She is late", "It is raining", "She likes running"],
        explanation: "The word “because” gives the reason: her home is close to school.",
      },
      ar: {
        prompt: "تذهب سارة إلى المدرسة مشيًا لأنها تسكن قريبًا. لماذا تمشي سارة؟",
        options: ["لأنها تسكن قريبًا", "لأنها متأخرة", "لأن السماء تمطر", "لأنها تحب الجري"],
        explanation: "توضّح كلمة «لأن» السبب: بيتها قريب من المدرسة.",
      },
    },
  },
  {
    id: "m2",
    level: 2,
    subject: "math",
    correct: 1,
    text: {
      fr: {
        prompt: "6 × 7 = ?",
        options: ["36", "42", "48", "45"],
        explanation: "Six groupes de sept font 42.",
      },
      en: {
        prompt: "6 × 7 = ?",
        options: ["36", "42", "48", "45"],
        explanation: "Six groups of seven make 42.",
      },
      ar: {
        prompt: "6 × 7 = ؟",
        options: ["36", "42", "48", "45"],
        explanation: "ست مجموعات من سبعة تعطي 42.",
      },
    },
  },
  {
    id: "r3",
    level: 3,
    subject: "reading",
    correct: 0,
    text: {
      fr: {
        prompt:
          "Dans un village sans électricité, Omar lit chaque soir à la lumière d'une lampe solaire. Que peut-on conclure ?",
        options: [
          "Il aime lire malgré le manque d'électricité",
          "Il a peur du noir",
          "Il n'aime pas l'école",
          "Le village est en ville",
        ],
        explanation:
          "La lampe solaire lui permet de continuer à lire malgré le manque d'électricité.",
      },
      en: {
        prompt:
          "In a village without electricity, Omar reads every evening by the light of a solar lamp. What can we conclude?",
        options: [
          "He likes reading despite the lack of electricity",
          "He is afraid of the dark",
          "He does not like school",
          "The village is in a city",
        ],
        explanation: "The solar lamp lets him keep reading despite the lack of electricity.",
      },
      ar: {
        prompt: "في قرية بلا كهرباء، يقرأ عمر كل مساء على ضوء مصباح شمسي. ما الذي يمكن استنتاجه؟",
        options: [
          "يحب القراءة رغم غياب الكهرباء",
          "يخاف من الظلام",
          "لا يحب المدرسة",
          "القرية موجودة في مدينة",
        ],
        explanation: "يتيح له المصباح الشمسي مواصلة القراءة رغم غياب الكهرباء.",
      },
    },
  },
  {
    id: "m3",
    level: 3,
    subject: "math",
    correct: 1,
    text: {
      fr: {
        prompt: "15 % de 200 = ?",
        options: ["20", "30", "40", "25"],
        explanation: "10 % de 200 font 20 et 5 % font 10, donc 15 % font 30.",
      },
      en: {
        prompt: "15% of 200 = ?",
        options: ["20", "30", "40", "25"],
        explanation: "10% of 200 is 20 and 5% is 10, so 15% is 30.",
      },
      ar: {
        prompt: "15٪ من 200 = ؟",
        options: ["20", "30", "40", "25"],
        explanation: "10٪ من 200 تساوي 20 و5٪ تساوي 10، إذن 15٪ تساوي 30.",
      },
    },
  },
];
