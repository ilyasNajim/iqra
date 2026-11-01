import { levelFromScore, type Level } from "./scoring";

export type SessionRow = {
  score: number;
  total: number;
  type: string;
  subject: string;
  practice_level: number | null;
  created_at: string;
};

export type Badge = {
  id: string;
  icon: string;
  name: string;
  description: string;
  earned: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");
const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function computeProgress(sessions: SessionRow[], now: Date = new Date()) {
  const sorted = [...sessions].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
  const xp = sorted.reduce((sum, s) => sum + s.score * 10, 0);

  // Les tests = séances de 6 questions sans niveau d'entraînement
  const tests = sorted.filter((s) => s.practice_level === null && s.total === 6);
  const currentLevel: Level | null = tests.length
    ? levelFromScore(tests[tests.length - 1].score)
    : null;
  const maxLevel = tests.length ? Math.max(...tests.map((t) => levelFromScore(t.score))) : 0;

  // Jours de suite : on compte en arrière depuis aujourd'hui (ou hier si rien aujourd'hui)
  const days = new Set(sorted.map((s) => dayKey(new Date(s.created_at))));
  let streak = 0;
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const badges: Badge[] = [
    {
      id: "first",
      icon: "🌱",
      name: "Premier pas",
      description: "Terminer une séance",
      earned: sorted.length >= 1,
    },
    {
      id: "xp100",
      icon: "⭐",
      name: "100 XP",
      description: "Atteindre 100 points",
      earned: xp >= 100,
    },
    {
      id: "xp300",
      icon: "💎",
      name: "300 XP",
      description: "Atteindre 300 points",
      earned: xp >= 300,
    },
    {
      id: "level2",
      icon: "🧭",
      name: "Explorateur",
      description: "Obtenir le niveau 2 au test",
      earned: maxLevel >= 2,
    },
    {
      id: "level3",
      icon: "🏆",
      name: "Champion",
      description: "Obtenir le niveau 3 au test",
      earned: maxLevel === 3,
    },
    {
      id: "perfect",
      icon: "🎯",
      name: "Sans faute",
      description: "Réussir toutes les questions d'une séance",
      earned: sorted.some((s) => s.score === s.total),
    },
    {
      id: "days3",
      icon: "📅",
      name: "Régulier",
      description: "Faire une séance 3 jours différents",
      earned: days.size >= 3,
    },
    {
      id: "sessions5",
      icon: "🔥",
      name: "Persévérant",
      description: "Terminer 5 séances",
      earned: sorted.length >= 5,
    },
  ];

  return {
    xp,
    xpInStep: xp % 100,
    nextStep: (Math.floor(xp / 100) + 1) * 100,
    currentLevel,
    streak,
    badges,
    count: sorted.length,
    chart: sorted.slice(-10).map((s, i, arr) => ({
      n: sorted.length - arr.length + i + 1,
      percent: Math.round((s.score / s.total) * 100),
    })),
    history: [...sorted].reverse().slice(0, 5),
  };
}
