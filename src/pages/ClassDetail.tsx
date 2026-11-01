import { useCallback, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { useAuth } from "../hooks/useAuth";
import {
  computeClassStats,
  type ClassStats,
  type SessionLite,
  type StudentLite,
} from "../lib/indicators";
import { supabase } from "../lib/supabase";
import LevelsChart from "../components/charts/LevelsChart";
import ProgressChart from "../components/charts/ProgressChart";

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
  const [info, setInfo] = useState<ClassInfo | null>(null);
  const [stats, setStats] = useState<ClassStats | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!id) return;
    const { data: cls, error: e1 } = await supabase
      .from("classes")
      .select("id, name, code")
      .eq("id", id)
      .maybeSingle();
    if (e1 || !cls) {
      setError(e1?.message ?? "Classe introuvable.");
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
  }, [id]);

  useEffect(() => {
    if (user && !user.is_anonymous) void load();
  }, [user, load]);

  async function refresh() {
    setBusy(true);
    await load();
    setBusy(false);
  }

  if (loading) return <p className="p-10 text-center">Chargement...</p>;
  if (!user || user.is_anonymous) return <Navigate to="/connexion" replace />;

  return (
    <main className="min-h-screen bg-cyan-50 p-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link to="/enseignant" className="text-sm font-semibold text-cyan-700 hover:underline">
          ← Mes classes
        </Link>

        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">
              {info?.name ?? "Classe"}
            </h1>
            {info && (
              <p className="mt-1 text-sm text-slate-600">
                Code : <span className="font-mono font-bold tracking-widest">{info.code}</span>
              </p>
            )}
          </div>
          <Button variant="secondary" onClick={refresh} disabled={busy}>
            {busy ? "Actualisation..." : "Actualiser"}
          </Button>
        </header>

        {error && (
          <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
            {error}
          </p>
        )}

        {stats && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <Indicator
                title="Élèves en progression"
                value={stats.improvedPct}
                detail={
                  stats.evaluated === 0
                    ? "Pas encore d'élève avec deux séances."
                    : `${stats.improved} élève(s) sur ${stats.evaluated} ont un score plus élevé qu'au départ.`
                }
              />
              <Indicator
                title="Utilisation cette semaine"
                value={stats.activePct}
                detail={
                  stats.total === 0
                    ? "Aucun élève n'a rejoint la classe."
                    : `${stats.active} élève(s) actif(s) sur ${stats.total} cette semaine.`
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
              <h2 className="font-display text-xl font-bold">Élèves</h2>
              {stats.rows.length === 0 && (
                <Card>
                  <p className="text-slate-600">
                    Aucun élève n'a encore rejoint. Donne-leur le code {info?.code}.
                  </p>
                </Card>
              )}
              {stats.rows.map((r) => (
                <Card key={r.id} className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-lg font-bold">{r.nickname}</p>
                    <p className="text-sm text-slate-500">
                      {r.level ? `Niveau ${r.level} · ` : ""}
                      {r.count} séance(s)
                    </p>
                  </div>
                  <div className="flex items-center gap-5 text-sm">
                    <div>
                      <p className="text-slate-500">Départ</p>
                      <p className="font-bold">{r.first === null ? "—" : `${r.first} %`}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Actuel</p>
                      <p className="font-bold">{r.last === null ? "—" : `${r.last} %`}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">Évolution</p>
                      <p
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
                      {r.activeThisWeek ? "Actif cette semaine" : "Inactif cette semaine"}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 ${r.needsSupport ? "bg-amber-50 text-amber-800" : "bg-slate-100 text-slate-500"}`}
                    >
                      {r.needsSupport ? "Accompagnement à envisager" : "Suivi habituel"}
                    </span>
                  </div>
                </Card>
              ))}
              <p className="text-xs text-slate-500">
                Un score court ne prouve pas une difficulté durable : c'est un repère pour observer
                et échanger.
              </p>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
