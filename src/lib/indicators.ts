import { levelFromScore } from "./scoring";

export type StudentLite = { id: string; nickname: string };
export type SessionLite = {
  student_id: string;
  type: string;
  score: number;
  total: number;
  created_at: string;
  practice_level: number | null;
};

export type StudentStat = {
  id: string;
  nickname: string;
  count: number;
  first: number | null;
  last: number | null;
  delta: number | null;
  level: 1 | 2 | 3 | null;
  activeThisWeek: boolean;
  needsSupport: boolean;
};

export type ClassStats = {
  rows: StudentStat[];
  evaluated: number;
  improved: number;
  improvedPct: number | null;
  active: number;
  total: number;
  activePct: number | null;
};

const WEEK = 7 * 24 * 60 * 60 * 1000;
const percent = (s: SessionLite) => Math.round((s.score / s.total) * 100);

export function computeClassStats(
  students: StudentLite[],
  sessions: SessionLite[],
  now = Date.now(),
): ClassStats {
  const rows: StudentStat[] = students.map((st) => {
    const mine = sessions
      .filter((s) => s.student_id === st.id)
      .sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
    // Les tests = séances de 6 questions (sans niveau d'entraînement) : seuls comparables entre eux
    const tests = mine.filter((s) => s.practice_level === null);
    const firstTest = tests[0];
    const lastTest = tests[tests.length - 1];
    const lastAny = mine[mine.length - 1];
    const delta = tests.length >= 2 ? percent(lastTest) - percent(firstTest) : null;
    return {
      id: st.id,
      nickname: st.nickname,
      count: mine.length,
      first: firstTest ? percent(firstTest) : null,
      last: lastTest ? percent(lastTest) : null,
      delta,
      level:
        firstTest && firstTest.type === "initial" && firstTest.total === 6
          ? levelFromScore(firstTest.score)
          : null,
      activeThisWeek: lastAny ? now - Date.parse(lastAny.created_at) <= WEEK : false,
      needsSupport: lastTest ? percent(lastTest) < 50 || (delta !== null && delta < 0) : false,
    };
  });

  const evaluated = rows.filter((r) => r.delta !== null).length;
  const improved = rows.filter((r) => r.delta !== null && r.delta > 0).length;
  const active = rows.filter((r) => r.activeThisWeek).length;

  return {
    rows,
    evaluated,
    improved,
    improvedPct: evaluated ? Math.round((improved / evaluated) * 100) : null,
    active,
    total: rows.length,
    activePct: rows.length ? Math.round((active / rows.length) * 100) : null,
  };
}
