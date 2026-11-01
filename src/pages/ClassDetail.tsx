import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import LevelsChart from "../components/charts/LevelsChart";
import ProgressChart from "../components/charts/ProgressChart";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useAuth } from "../hooks/useAuth";
import { useI18n } from "../i18n";
import {
  computeClassStats,
  type ClassStats,
  type SessionLite,
  type StudentLite,
} from "../lib/indicators";
import { supabase } from "../lib/supabase";

type ClassInfo = { id: string; name: string; code: string };

function Indicator({
  title,
  value,
  detail,
}: {
  title: string;
  value: number | null;
  detail: string;
}) {
  return (
    <Card>
      <p className="text-sm font-semibold text-slate-500">{title}</p>
      <p className="mt-2 font-display text-5xl font-extrabold text-navy">
        {value === null ? "—" : `${value} %`}
      </p>
      <div
        className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value ?? 0}
      >
        <div
          className="h-full rounded-full bg-cyan-500 transition-all"
          style={{ width: `${value ?? 0}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-slate-600">{detail}</p>
    </Card>
  );
}

export default function ClassDetail() {
  const { id } = useParams();
  const { user, loading } = useAuth();
  const { t } = useI18n();
  const [info, setInfo] = useState<ClassInfo | null>(null);
  const [stats, setStats] = useState<ClassStats | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    const { data: cls, error: e1 } = await supabase
      .from("classes")
      .select("id, name, code")
      .eq("id", id)
      .maybeSingle();
    if (e1) {
      setError(e1.message);
      return;
    }
    if (!cls) {
      setNotFound(true);
      return;
    }
    const { data: students, error: e2 } = await supabase
      .from("students")
      .select("id, nickname")
      .eq("class_id", id);
    if (e2) {
      setError(e2.message);
      return;
    }
    const list: StudentLite[] = students ?? [];
    let sessions: SessionLite[] = [];
    if (list.length > 0) {
      const { data, error: e3 } = await supabase
        .from("sessions")
        .select("student_id, type, score, total, created_at, practice_level")
        .in(
          "student_id",
          list.map((s) => s.id),
        );
      if (e3) {
        setError(e3.message);
        return;
      }
      sessions = data ?? [];
    }
    setInfo(cls);
    setStats(computeClassStats(list, sessions));
    setError("");
    setNotFound(false);
  }, [id]);

  useEffect(() => {
    if (user && !user.is_anonymous) void load();
  }, [user, load]);

  async function refresh() {
    setBusy(true);
    await load();
    setBusy(false);
  }

  if (loading) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!user || user.is_anonymous) return <Navigate to="/connexion" replace />;

  return (
    <main className="min-h-screen bg-cyan-50 p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <Link to="/enseignant" className="text-sm font-semibold text-cyan-700 hover:underline">
            {t("backClasses")}
          </Link>
          <LanguageSwitcher />
        </div>

        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">
              {info?.name ?? t("classWord")}
            </h1>
            {info && (
              <p className="mt-1 text-sm text-slate-600">
                {t("codeShort")} :{" "}
                <span dir="ltr" className="inline-block font-mono font-bold tracking-widest">
                  {info.code}
                </span>
              </p>
            )}
          </div>
          <Button variant="secondary" onClick={refresh} disabled={busy}>
            {busy ? t("refreshing") : t("refresh")}
          </Button>
        </header>

        {(error || notFound) && (
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
            {notFound ? t("errClassNotFound") : error}
          </p>
        )}

        {stats && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Indicator
                title={t("ind1Title")}
                value={stats.improvedPct}
                detail={
                  stats.evaluated === 0
                    ? t("ind1None")
                    : t("ind1Detail", { improved: stats.improved, evaluated: stats.evaluated })
                }
              />
              <Indicator
                title={t("ind2Title")}
                value={stats.activePct}
                detail={
                  stats.total === 0
                    ? t("ind2None")
                    : t("ind2Detail", { active: stats.active, total: stats.total })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-5">
              <div className="sm:col-span-3">
                <ProgressChart rows={stats.rows} />
              </div>
              <div className="sm:col-span-2">
                <LevelsChart rows={stats.rows} />
              </div>
            </div>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold">{t("studentsTitle")}</h2>
              {stats.rows.length === 0 && (
                <Card>
                  <p className="text-slate-600">{t("noStudents", { code: info?.code ?? "" })}</p>
                </Card>
              )}
              {stats.rows.map((r) => (
                <Card key={r.id} className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold">{r.nickname}</p>
                    <p className="text-sm text-slate-500">
                      {r.level ? `${t("levelN", { n: r.level })} · ` : ""}
                      {t("sessionsCount", { n: r.count })}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 text-sm">
                    <div>
                      <p className="text-slate-500">{t("colStart")}</p>
                      <p className="font-bold">{r.first === null ? "—" : `${r.first} %`}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">{t("colNow")}</p>
                      <p className="font-bold">{r.last === null ? "—" : `${r.last} %`}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">{t("colChange")}</p>
                      <p
                        dir="ltr"
                        className={`font-bold ${
                          r.delta === null
                            ? "text-slate-400"
                            : r.delta > 0
                              ? "text-emerald-600"
                              : r.delta < 0
                                ? "text-red-600"
                                : "text-slate-500"
                        }`}
                      >
                        {r.delta === null ? "—" : r.delta > 0 ? `+${r.delta}` : r.delta}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span
                      className={`rounded-full px-3 py-1 ${r.activeThisWeek ? "bg-cyan-50 text-cyan-700" : "bg-slate-100 text-slate-500"}`}
                    >
                      {r.activeThisWeek ? t("activeWeek") : t("inactiveWeek")}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 ${r.needsSupport ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-500"}`}
                    >
                      {r.needsSupport ? t("needsSupport") : t("usualFollow")}
                    </span>
                  </div>
                </Card>
              ))}
              <p className="text-xs text-slate-500">{t("cautionNote")}</p>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
