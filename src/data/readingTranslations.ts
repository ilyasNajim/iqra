import type { QuestionText } from "./questions";

export const readingTranslations: Record<string, { en?: QuestionText; ar?: QuestionText }> = {
  rb1: {
    en: {
      prompt: "The sun rises in the morning. When does the sun rise?",
      options: ["In the morning", "In the evening", "At night", "Never"],
      explanation: "The sentence says it directly: the sun rises in the morning.",
    },
    ar: {
      prompt: "تشرق الشمس في الصباح. متى تشرق الشمس؟",
      options: ["في الصباح", "في المساء", "في الليل", "أبدًا"],
      explanation: "تقول الجملة ذلك مباشرة: تشرق الشمس في الصباح.",
    },
  },
  rb2: {
    en: {
      prompt: "Lina puts her book away in her bag. Where is the book?",
      options: ["On the table", "In her bag", "In the garden", "At the library"],
      explanation: "Lina put her book in her bag.",
    },
    ar: {
      prompt: "تضع لينا كتابها في حقيبتها. أين الكتاب؟",
      options: ["على الطاولة", "في حقيبتها", "في الحديقة", "في المكتبة"],
      explanation: "وضعت لينا كتابها في حقيبتها.",
    },
  },
  rb3: {
    en: {
      prompt: "The dog runs in the garden. Who is running?",
      options: ["The cat", "The bird", "The dog", "The child"],
      explanation: "The subject of “runs” is “the dog”.",
    },
    ar: {
      prompt: "يجري الكلب في الحديقة. من الذي يجري؟",
      options: ["القط", "العصفور", "الكلب", "الطفل"],
      explanation: "الفاعل في الجملة هو «الكلب».",
    },
  },
  rb4: {
    en: {
      prompt: "Which word is the name of an animal?",
      options: ["Table", "Horse", "Book", "Door"],
      explanation: "A horse is an animal. The other words are objects.",
    },
    ar: {
      prompt: "أيّ كلمة هي اسم حيوان؟",
      options: ["طاولة", "حصان", "كتاب", "باب"],
      explanation: "الحصان حيوان، أما الكلمات الأخرى فهي أشياء.",
    },
  },
  rb5: {
    en: {
      prompt: "Complete: The cat ___ milk.",
      options: ["drinks", "runs", "sleeps", "reads"],
      explanation: "We drink milk: “The cat drinks milk.”",
    },
    ar: {
      prompt: "أكمل: القط ___ الحليب.",
      options: ["يشرب", "يجري", "ينام", "يقرأ"],
      explanation: "نشرب الحليب: «القط يشرب الحليب».",
    },
  },

  rb6: {
    en: {
      prompt: "After the rain, Adam puts on boots to go out. Why?",
      options: ["To keep his feet dry", "To run faster", "To read outside", "To make noise"],
      explanation: "Boots protect his feet from puddles and damp.",
    },
    ar: {
      prompt: "بعد المطر، يرتدي آدم حذاءً مطاطيًا ليخرج. لماذا؟",
      options: ["ليبقي قدميه جافتين", "ليجري بسرعة أكبر", "ليقرأ في الخارج", "ليُحدث ضجيجًا"],
      explanation: "يحمي الحذاء المطاطي القدمين من البرك والرطوبة.",
    },
  },
  rb7: {
    en: {
      prompt: "Maya waters the plants every morning. How often does she water them?",
      options: ["Once a month", "Every morning", "Never", "Only in the evening"],
      explanation: "“Every morning” means each morning.",
    },
    ar: {
      prompt: "تسقي مايا النباتات كل صباح. كم مرة تسقيها؟",
      options: ["مرة في الشهر", "كل صباح", "أبدًا", "في المساء فقط"],
      explanation: "تعني «كل صباح» أنها تسقيها في صباح كل يوم.",
    },
  },
  rb8: {
    en: {
      prompt: "What is the opposite of “tall”?",
      options: ["fat", "long", "short", "high"],
      explanation: "The opposite of tall is short.",
    },
    ar: {
      prompt: "ما عكس «كبير»؟",
      options: ["سمين", "طويل", "صغير", "عالٍ"],
      explanation: "عكس كبير هو صغير.",
    },
  },
  rb9: {
    en: {
      prompt: "The bus is late, so Sami waits at the stop. Why is he waiting?",
      options: [
        "He lost his schoolbag",
        "The bus has not arrived yet",
        "He likes the rain",
        "He is going on foot",
      ],
      explanation: "The bus is late: it has not reached the stop yet.",
    },
    ar: {
      prompt: "الحافلة متأخرة، لذلك ينتظر سامي في المحطة. لماذا ينتظر؟",
      options: ["لأنه أضاع حقيبته", "لأن الحافلة لم تصل بعد", "لأنه يحب المطر", "لأنه سيذهب مشيًا"],
      explanation: "الحافلة متأخرة: لم تصل إلى المحطة بعد.",
    },
  },
  rb10: {
    en: {
      prompt: "Which word is a verb?",
      options: ["red", "house", "run", "small"],
      explanation: "“Run” is an action: it is a verb.",
    },
    ar: {
      prompt: "أيّ كلمة هي فعل؟",
      options: ["أحمر", "بيت", "يجري", "صغير"],
      explanation: "«يجري» حركة: إنه فعل.",
    },
  },

  rb11: {
    en: {
      prompt: "The library lends books for free so that everyone can read. What is its goal?",
      options: [
        "To sell more books",
        "To close earlier",
        "To keep books for teachers only",
        "To make reading available to everyone",
      ],
      explanation: "Free lending removes a money barrier to reading.",
    },
    ar: {
      prompt: "تعير المكتبة الكتب مجانًا ليتمكن الجميع من القراءة. ما هدفها؟",
      options: ["بيع كتب أكثر", "الإغلاق مبكرًا", "حصر الكتب في المعلّمين", "إتاحة القراءة للجميع"],
      explanation: "الإعارة المجانية تزيل عائقًا ماليًا أمام القراءة.",
    },
  },
  rb12: {
    en: {
      prompt:
        "Even though he is tired, Yassine calmly finishes his exercise. What quality does he show?",
      options: ["He is in a hurry", "He perseveres", "He gives up", "He refuses to try"],
      explanation: "To persevere is to keep going despite tiredness or difficulty.",
    },
    ar: {
      prompt: "رغم تعبه، يُنهي ياسين تمرينه بهدوء. ما الصفة التي يظهرها؟",
      options: ["الاستعجال", "المثابرة", "الاستسلام", "رفض بذل الجهد"],
      explanation: "المثابرة هي المواصلة رغم التعب أو الصعوبة.",
    },
  },
  rb13: {
    en: {
      prompt: "Fog hides the road and the driver slows down. Why is that sensible?",
      options: ["You can see less far", "The road is empty", "To arrive earlier", "To read a book"],
      explanation: "When you see less, slowing down gives more time to react.",
    },
    ar: {
      prompt: "يحجب الضباب الطريق فيخفض السائق سرعته. لماذا يعدّ ذلك حكيمًا؟",
      options: ["لأن الرؤية أقصر", "لأن الطريق فارغ", "ليصل مبكرًا", "ليقرأ كتابًا"],
      explanation: "عندما تقلّ الرؤية، يمنح خفض السرعة وقتًا أطول للتفاعل.",
    },
  },
  rb14: {
    en: {
      prompt: "What is the plural of “child”?",
      options: ["childs", "childes", "children", "childen"],
      explanation: "The plural of child is children.",
    },
    ar: {
      prompt: "ما جمع «كتاب»؟",
      options: ["كتابات", "كتابون", "كتب", "أكتاب"],
      explanation: "جمع «كتاب» هو «كتب».",
    },
  },
  rb15: {
    en: {
      prompt:
        "Nour saves 5 dirhams a week to buy a book that costs 40 dirhams. What can we conclude?",
      options: [
        "She will have it tomorrow",
        "It will take her 8 weeks",
        "She will never be able to buy it",
        "The book costs 5 dirhams",
      ],
      explanation: "40 ÷ 5 = 8: it will take her 8 weeks.",
    },
    ar: {
      prompt: "تدّخر نور 5 دراهم كل أسبوع لتشتري كتابًا ثمنه 40 درهمًا. ماذا نستنتج؟",
      options: [
        "ستشتريه غدًا",
        "ستحتاج إلى 8 أسابيع",
        "لن تستطيع شراءه أبدًا",
        "ثمن الكتاب 5 دراهم",
      ],
      explanation: "40 ÷ 5 = 8: ستحتاج إلى 8 أسابيع.",
    },
  },
};
