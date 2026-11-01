import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import MyProgressChart from "../components/charts/MyProgressChart";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useStudent } from "../hooks/useStudent";
import { useI18n } from "../i18n";
import { computeProgress, type SessionRow } from "../lib/progress";
import { LEVEL_KEYS } from "../lib/scoring";
import { supabase } from "../lib/supabase";

const primaryLink =
  "rounded-2xl bg-cyan-500 px-7 py-3.5 font-display font-bold text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:bg-cyan-600";
const secondaryLink =
  "rounded-2xl border border-slate-200 bg-white px-7 py-3.5 font-display font-bold text-navy transition hover:-translate-y-0.5 hover:border-cyan-400";

export default function StudentHome() {
  const navigate = useNavigate();
  const { t, lang } = useI18n();
  const { user, loading, student, checked } = useStudent();
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!student) return;
    supabase
      .from("sessions")
      .select("score, total, type, subject, practice_level, created_at")
      .eq("student_id", student.id)
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setSessions(data ?? []);
        setLoaded(true);
      });
  }, [student]);

  const progress = useMemo(() => computeProgress(sessions), [sessions]);

  async function leave() {
    await supabase.auth.signOut();
    navigate("/");
  }

  function describe(s: SessionRow): string {
    if (s.type === "initial") return t("hInitial");
    if (s.practice_level === null) return t("hTest");
    const subject =
      s.subject === "reading"
        ? t("subjReadingShort")
        : s.subject === "math"
          ? t("subjMathShort")
          : t("subjAllShort");
    return t("hTraining", { level: s.practice_level, subject });
  }

  if (loading) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!user) return <Navigate to="/rejoindre" replace />;
  if (!user.is_anonymous) return <Navigate to="/enseignant" replace />;
  if (!checked) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!student) return <Navigate to="/rejoindre" replace />;
  if (!loaded) return <p className="p-10 text-center">{t("loading")}</p>;

  const earned = progress.badges.filter((b) => b.earned).length;
  const locale = lang === "fr" ? "fr-FR" : lang === "ar" ? "ar-MA" : "en-GB";

  return (
    <main className="min-h-screen bg-gradient-to-b from-cyan-50 to-white p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="animate-rise flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">
              {t("welcome", { name: student.nickname })}
            </h1>
            <p className="text-slate-600">
              {progress.count === 0 ? t("firstTestPrompt") : t("whatToday")}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button variant="secondary" onClick={leave}>
              {t("quit")}
            </Button>
          </div>
        </header>

        {error && (
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
            {error}
          </p>
        )}

        <div className="animate-rise flex flex-wrap gap-3">
          <Link to="/eleve/test" className={primaryLink}>
            {progress.count === 0 ? t("doTest") : t("redoTest")}
          </Link>
          <Link to="/eleve/entrainement" className={secondaryLink}>
            {t("practice")}
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="bg-gradient-to-br from-navy to-cyan-800 text-white ring-0">
            <p className="text-sm font-semibold text-cyan-100">{t("myLevel")}</p>
            <p className="mt-2 font-display text-3xl font-extrabold">
              {progress.currentLevel ? t("levelN", { n: progress.currentLevel }) : "—"}
            </p>
            <p className="text-cyan-100">
              {progress.currentLevel ? t(LEVEL_KEYS[progress.currentLevel]) : t("doTheTest")}
            </p>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-slate-500">{t("myPoints")}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-navy">
              <span dir="ltr">{progress.xp} XP</span>
            </p>
            <div
              className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100"
              role="progressbar"
              aria-label={t("milestoneAria")}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress.xpInStep}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-cyan-600 transition-all duration-700"
                style={{ width: `${progress.xpInStep}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">
              {t("nextMilestone", { n: progress.nextStep })}
            </p>
          </Card>

          <Card>
            <p className="text-sm font-semibold text-slate-500">{t("daysStreak")}</p>
            <p className="mt-2 font-display text-3xl font-extrabold text-navy">
              {progress.streak} <span className="text-2xl">🔥</span>
            </p>
            <p className="mt-3 text-xs text-slate-500">
              {progress.streak === 0 ? t("startSession") : t("keepGoing")}
            </p>
          </Card>
        </div>

        <MyProgressChart data={progress.chart} />

        <section>
          <div className="mb-3 flex items-end justify-between">
            <h2 className="font-display text-xl font-bold text-navy">{t("myBadges")}</h2>
            <span dir="ltr" className="text-sm font-semibold text-slate-500">
              {earned} / {progress.badges.length}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {progress.badges.map((b) => (
              <div
                key={b.id}
                className={`rounded-2xl p-4 text-center ring-1 transition ${
                  b.earned
                    ? "animate-pop bg-gradient-to-b from-amber-50 to-amber-100 ring-amber-200 shadow-lg shadow-amber-300/30"
                    : "bg-white opacity-55 ring-slate-200 grayscale"
                }`}
              >
                <p className="text-3xl" aria-hidden="true">
                  {b.icon}
                </p>
                <p className="mt-2 text-sm font-bold text-navy">{t(b.nameKey)}</p>
                <p className="mt-1 text-xs text-slate-600">{t(b.descKey)}</p>
                <span className="sr-only">{b.earned ? t("unlocked") : t("toUnlock")}</span>
              </div>
            ))}
          </div>
        </section>

        <Card>
          <h2 className="font-display text-lg font-bold text-navy">{t("lastSessions")}</h2>
          {progress.history.length === 0 ? (
            <p className="mt-3 text-slate-600">{t("noHistory")}</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {progress.history.map((s) => (
                <li key={s.created_at} className="flex items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold text-navy">{describe(s)}</p>
                    <p className="text-xs text-slate-500">
                      {new Date(s.created_at).toLocaleDateString(locale, {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>
                  <span
                    dir="ltr"
                    className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-extrabold text-cyan-700"
                  >
                    {s.score}/{s.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </main>
  );
}
