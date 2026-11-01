import { useEffect, useState, type ReactNode } from "react";
import { Link, Navigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import QuizRunner from "../components/quiz/QuizRunner";
import { buildTraining, SESSION_LENGTH, type Subject } from "../data/practice";
import type { Question } from "../data/questions";
import { useStudent } from "../hooks/useStudent";
import { supabase } from "../lib/supabase";
import { LEVEL_NAMES, levelFromScore, type Level } from "../lib/scoring";

const LEVELS: Level[] = [1, 2, 3];
const SUBJECTS: { value: Subject; label: string }[] = [
  { value: "all", label: "Les deux" },
  { value: "reading", label: "Lecture" },
  { value: "math", label: "Maths" },
];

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

  if (loading) return <p className="p-10 text-center">Chargement...</p>;
  if (!user) return <Navigate to="/rejoindre" replace />;
  if (!user.is_anonymous) return <Navigate to="/enseignant" replace />;
  if (!checked) return <p className="p-10 text-center">Chargement...</p>;
  if (!student) return <Navigate to="/rejoindre" replace />;

  function start() {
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
        onRestart={start}
      />
    );
  }

  return (
    <main className="grid min-h-screen place-items-center bg-cyan-50 p-6">
      <Card className="animate-rise w-full max-w-md">
        <Link to="/eleve" className="text-sm font-semibold text-cyan-700 hover:underline">
          ← Mon espace
        </Link>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-navy">S'entraîner</h1>
        <p className="mt-1 text-sm text-slate-600">
          {SESSION_LENGTH} questions, de nouvelles à chaque séance.
        </p>

        <h2 className="mt-6 font-display text-lg font-bold">Niveau</h2>
        <div className="mt-2 grid gap-2">
          {LEVELS.map((l) => (
            <Choice key={l} selected={level === l} onClick={() => setLevel(l)}>
              Niveau {l} · {LEVEL_NAMES[l]}
              {myLevel === l && (
                <span className="ms-2 rounded-full bg-sun px-2 py-0.5 text-xs font-extrabold text-navy">
                  Ton niveau
                </span>
              )}
            </Choice>
          ))}
        </div>

        <h2 className="mt-6 font-display text-lg font-bold">Matière</h2>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {SUBJECTS.map((s) => (
            <Choice
              key={s.value}
              selected={subject === s.value}
              onClick={() => setSubject(s.value)}
            >
              {s.label}
            </Choice>
          ))}
        </div>

        <Button className="mt-8 w-full" onClick={start}>
          Commencer
        </Button>
      </Card>
    </main>
  );
}
