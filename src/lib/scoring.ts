export type Level = 1 | 2 | 3;

export const LEVEL_KEYS: Record<Level, "lvName1" | "lvName2" | "lvName3"> = {
  1: "lvName1",
  2: "lvName2",
  3: "lvName3",
};

export function levelFromScore(score: number): Level {
  if (score <= 2) return 1;
  if (score <= 4) return 2;
  return 3;
}

export function xpFromScore(score: number): number {
  return score * 10;
}

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
