import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useCountUp } from "../../hooks/useCountUp";
import { localize, type Question } from "../../data/questions";
import { useI18n } from "../../i18n";
import { supabase } from "../../lib/supabase";
import { LEVEL_KEYS, levelFromScore, shuffle, xpFromScore } from "../../lib/scoring";
import Button from "../Button";
import Card from "../Card";
import Confetti from "../Confetti";

type Props = {
  questions: Question[];
  mode: "test" | "training";
  studentId: string;
  subject?: Question["subject"] | "all";
  practiceLevel?: 1 | 2 | 3;
  onRestart?: () => void;
};

const Check = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12 4 4L19 6" />
  </svg>
);
const Cross = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);
const Flame = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
    <path d="M12 2c1 4-3 5-3 9a3 3 0 0 0 6 0c0-1-.5-2-1-3 3 1 5 4 5 7a7 7 0 0 1-14 0c0-6 5-7 7-13Z" />
  </svg>
);

export default function QuizRunner({
  questions,
  mode,
  studentId,
  subject = "all",
  practiceLevel,
  onRestart,
}: Props) {
  const { t, lang } = useI18n();
  const prepared = useMemo(
    () => questions.map((q) => ({ ...q, order: shuffle(q.text.fr.options.map((_, i) => i)) })),
    [questions],
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [ringOn, setRingOn] = useState(false);
  const [saveError, setSaveError] = useState("");
  const saving = useRef(false);

  const total = prepared.length;
  const q = prepared[index];
  const content = localize(q, lang);
  const xp = useCountUp(xpFromScore(score), finished);

  useEffect(() => {
    if (!finished) return;
    const timer = setTimeout(() => setRingOn(true), 150);
    return () => clearTimeout(timer);
  }, [finished]);

  function pick(optionIndex: number) {
    if (picked !== null) return;
    setPicked(optionIndex);
    if (optionIndex === q.correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  }

  async function next() {
    if (index < total - 1) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    if (saving.current) return;
    saving.current = true;

    let type: "initial" | "training" = "training";
    if (mode === "test") {
      const { count } = await supabase
        .from("sessions")
        .select("id", { count: "exact", head: true })
        .eq("student_id", studentId);
      type = (count ?? 0) === 0 ? "initial" : "training";
    }
    const { error } = await supabase.from("sessions").insert({
      student_id: studentId,
      type,
      score,
      total,
      subject,
      practice_level: mode === "training" ? (practiceLevel ?? null) : null,
    });
    if (error) setSaveError(error.message);
    setFinished(true);
  }

  if (finished) {
    const percent = Math.round((score / total) * 100);
    const circumference = 2 * Math.PI * 52;
    const offset = circumference * (1 - score / total);
    const level = levelFromScore(score);
    const message = percent >= 80 ? t("msgHigh") : percent >= 50 ? t("msgMid") : t("msgLow");

    return (
      <main className="grid min-h-screen place-items-center bg-cyan-50 p-6">
        {percent >= 50 && <Confetti />}
        <Card className="animate-rise w-full max-w-md text-center">
          <h1 className="font-display text-3xl font-extrabold text-navy">
            {mode === "test" ? t("testDone") : t("sessionDone")}
          </h1>

          <div className="relative mx-auto mt-6 h-44 w-44">
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl" />
            <svg viewBox="0 0 120 120" className="relative -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id="ringGradient" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#0891b2" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#ringGradient)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={ringOn ? offset : circumference}
                className="transition-[stroke-dashoffset] duration-1000 ease-out"
              />
            </svg>
            <p
              dir="ltr"
              className="absolute inset-0 grid place-items-center font-display text-5xl font-extrabold text-navy"
            >
              {score}/{total}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {mode === "test" && (
              <span className="rounded-full bg-navy px-4 py-1.5 text-sm font-bold text-white">
                {t("levelBadge", { n: level, name: t(LEVEL_KEYS[level]) })}
              </span>
            )}
            <span className="rounded-full bg-sun px-4 py-1.5 text-sm font-extrabold text-navy">
              {t("xpGain", { n: xp })}
            </span>
          </div>

          <p className="mt-4 font-semibold text-navy">{message}</p>
          {mode === "test" && <p className="mt-2 text-xs text-slate-500">{t("levelNote")}</p>}
          {saveError && (
            <p
              className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800"
              role="alert"
            >
              {t("saveFailed", { error: saveError })}
            </p>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/eleve"
              className="rounded-2xl bg-cyan-500 px-6 py-3 font-display font-bold text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:bg-cyan-600"
            >
              {t("mySpace")}
            </Link>
            {onRestart && (
              <Button variant="secondary" onClick={onRestart}>
                {t("restart")}
              </Button>
            )}
          </div>
        </Card>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-50 to-white p-6">
      <div className="mx-auto max-w-xl">
        <div className="mb-5 flex items-center gap-3">
          <Link
            to="/eleve"
            aria-label={t("leaveAria")}
            className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200 transition hover:text-navy"
          >
            <Cross />
          </Link>
          <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white ring-1 ring-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600 transition-all duration-500"
              style={{ width: `${((index + (picked !== null ? 1 : 0)) / total) * 100}%` }}
            />
          </div>
          <span dir="ltr" className="w-12 flex-none text-end text-sm font-bold text-slate-600">
            {index + 1}/{total}
          </span>
        </div>

        <div className="mb-3 flex h-8 justify-end">
          {streak >= 2 && (
            <span
              key={streak}
              className="animate-pop flex items-center gap-1.5 rounded-full bg-sun px-3.5 py-1 text-sm font-extrabold text-navy shadow-md shadow-amber-300/40"
            >
              <Flame /> {t("streakN", { n: streak })}
            </span>
          )}
        </div>

        <div key={q.id} className="animate-rise">
          <Card className="shadow-xl shadow-cyan-500/10">
            <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-700">
              {q.subject === "reading" ? t("subjReading") : t("subjMath")} ·{" "}
              {t("levelN", { n: q.level })}
            </span>
            <h1
              dir="auto"
              className="mt-4 font-display text-2xl font-extrabold leading-snug text-navy"
            >
              {content.prompt}
            </h1>

            <div className="mt-6 grid gap-3">
              {q.order.map((optionIndex, position) => {
                const isCorrect = optionIndex === q.correct;
                const isPicked = optionIndex === picked;
                const style =
                  picked === null
                    ? "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-50 hover:shadow-lg hover:shadow-cyan-500/10"
                    : isCorrect
                      ? "animate-pop border-emerald-400 bg-emerald-50 text-emerald-800"
                      : isPicked
                        ? "animate-shake border-red-300 bg-red-50 text-red-700"
                        : "border-slate-200 bg-white opacity-50";
                return (
                  <button
                    key={optionIndex}
                    disabled={picked !== null}
                    onClick={() => pick(optionIndex)}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-start font-semibold transition ${style}`}
                  >
                    <span
                      className={`grid h-9 w-9 flex-none place-items-center rounded-xl text-sm font-extrabold ${
                        picked !== null && isCorrect
                          ? "bg-emerald-500 text-white"
                          : picked !== null && isPicked
                            ? "bg-red-400 text-white"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {"ABCD"[position]}
                    </span>
                    <span dir="auto" className="flex-1">
                      {content.options[optionIndex]}
                    </span>
                    {picked !== null && isCorrect && <Check />}
                    {picked !== null && isPicked && !isCorrect && <Cross />}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <div
                className={`animate-rise mt-5 rounded-2xl p-4 ${
                  picked === q.correct ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"
                }`}
                role="status"
              >
                <p className="font-bold">{picked === q.correct ? t("correctXp") : t("notQuite")}</p>
                <p dir="auto" className="mt-1 text-sm text-slate-700">
                  {content.explanation}
                </p>
              </div>
            )}

            {picked !== null && (
              <Button className="animate-rise mt-5 w-full" onClick={next}>
                {index === total - 1 ? t("seeResult") : t("next")}
              </Button>
            )}
          </Card>
        </div>
      </div>
    </main>
  );
}
