import { useEffect, useState, type ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import LanguageSwitcher from "../components/LanguageSwitcher";
import QuizRunner from "../components/quiz/QuizRunner";
import { buildTraining, SESSION_LENGTH, type Subject } from "../data/practice";
import type { Question } from "../data/questions";
import { useStudent } from "../hooks/useStudent";
import { useI18n } from "../i18n";
import { supabase } from "../lib/supabase";
import { LEVEL_KEYS, levelFromScore, type Level } from "../lib/scoring";

const LEVELS: Level[] = [1, 2, 3];

function Choice({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-2xl border-2 px-4 py-3 text-start font-semibold transition ${
        selected
          ? "border-cyan-500 bg-cyan-50 text-cyan-800"
          : "border-slate-200 bg-white hover:border-cyan-300"
      }`}
    >
      {children}
    </button>
  );
}

export default function Training() {
  const { t } = useI18n();
  const { user, loading, student, checked } = useStudent();
  const [level, setLevel] = useState<Level>(1);
  const [subject, setSubject] = useState<Subject>("all");
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [round, setRound] = useState(0);
  const [myLevel, setMyLevel] = useState<Level | null>(null);

  useEffect(() => {
    if (!student) return;
    supabase
      .from("sessions")
      .select("score, total, type")
      .eq("student_id", student.id)
      .order("created_at", { ascending: true })
      .limit(1)
      .then(({ data }) => {
        const first = data?.[0];
        if (first && first.type === "initial" && first.total === 6) {
          const found = levelFromScore(first.score);
          setMyLevel(found);
          setLevel(found);
        }
      });
  }, [student]);

  if (loading) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!user) return <Navigate to="/rejoindre" replace />;
  if (!user.is_anonymous) return <Navigate to="/enseignant" replace />;
  if (!checked) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!student) return <Navigate to="/rejoindre" replace />;

  function begin() {
    setQuestions(buildTraining(level, subject));
    setRound((r) => r + 1);
  }

  if (questions) {
    return (
      <QuizRunner
        key={round}
        mode="training"
        questions={questions}
        studentId={student.id}
        subject={subject}
        practiceLevel={level}
        onRestart={begin}
      />
    );
  }

  const subjects: { value: Subject; label: string }[] = [
    { value: "all", label: t("subjBothLabel") },
    { value: "reading", label: t("subjReading") },
    { value: "math", label: t("subjMath") },
  ];

  return (
    <main className="grid min-h-screen place-items-center bg-cyan-50 p-6">
      <Card className="animate-rise w-full max-w-md">
        <div className="flex items-center justify-between gap-3">
          <Link to="/eleve" className="text-sm font-semibold text-cyan-700 hover:underline">
            {t("backMySpace")}
          </Link>
          <LanguageSwitcher />
        </div>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-navy">{t("trainTitle")}</h1>
        <p className="mt-1 text-sm text-slate-600">{t("trainSub", { n: SESSION_LENGTH })}</p>

        <h2 className="mt-6 font-display text-lg font-bold">{t("levelHeading")}</h2>
        <div className="mt-2 grid gap-2">
          {LEVELS.map((l) => (
            <Choice key={l} selected={level === l} onClick={() => setLevel(l)}>
              {t("levelN", { n: l })} · {t(LEVEL_KEYS[l])}
              {myLevel === l && (
                <span className="ms-2 rounded-full bg-sun px-2 py-0.5 text-xs font-extrabold text-navy">
                  {t("yourLevel")}
                </span>
              )}
            </Choice>
          ))}
        </div>

        <h2 className="mt-6 font-display text-lg font-bold">{t("subjectHeading")}</h2>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {subjects.map((s) => (
            <Choice
              key={s.value}
              selected={subject === s.value}
              onClick={() => setSubject(s.value)}
            >
              {s.label}
            </Choice>
          ))}
        </div>

        <Button className="mt-8 w-full" onClick={begin}>
          {t("start")}
        </Button>
      </Card>
    </main>
  );
}
