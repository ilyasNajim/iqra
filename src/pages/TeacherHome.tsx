import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useAuth } from "../hooks/useAuth";
import { useI18n } from "../i18n";
import { generateClassCode } from "../lib/classCode";
import { supabase } from "../lib/supabase";

type ClassRow = { id: string; name: string; code: string; created_at: string };

export default function TeacherHome() {
  const { user, loading } = useAuth();
  const { t } = useI18n();
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadClasses = useCallback(async () => {
    const { data, error } = await supabase
      .from("classes")
      .select("id, name, code, created_at")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setClasses(data ?? []);
  }, []);

  useEffect(() => {
    if (user && !user.is_anonymous) void loadClasses();
  }, [user, loadClasses]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 2) {
      setError(t("errName"));
      return;
    }
    setBusy(true);
    setError("");
    for (let attempt = 0; attempt < 5; attempt++) {
      const { error } = await supabase
        .from("classes")
        .insert({ name: clean, code: generateClassCode() });
      if (!error) {
        setName("");
        await loadClasses();
        setBusy(false);
        return;
      }
      if (error.code !== "23505") {
        setError(error.message);
        setBusy(false);
        return;
      }
    }
    setError(t("errCode"));
    setBusy(false);
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setError(t("errCopy"));
    }
  }

  async function deleteClass(c: ClassRow) {
    setDeleting(true);
    setError("");
    const { data, error } = await supabase.from("classes").delete().eq("id", c.id).select("id");
    setDeleting(false);
    if (error || !data || data.length === 0) {
      setError(t("errDelete", { error: error?.message ?? "—" }));
      return;
    }
    setConfirmId(null);
    await loadClasses();
  }

  if (loading) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!user || user.is_anonymous) return <Navigate to="/connexion" replace />;

  return (
    <main className="min-h-screen bg-cyan-50 p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">{t("teacherSpace")}</h1>
            <p className="text-sm text-slate-600">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Button variant="secondary" onClick={() => supabase.auth.signOut()}>
              {t("logout")}
            </Button>
          </div>
        </header>

        <Card>
          <h2 className="font-display text-xl font-bold">{t("createClass")}</h2>
          <form onSubmit={handleCreate} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              placeholder={t("classPlaceholder")}
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" disabled={busy}>
              {busy ? t("wait") : t("create")}
            </Button>
          </form>
          {error && (
            <p
              className="mt-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800"
              role="alert"
            >
              {error}
            </p>
          )}
        </Card>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold">{t("myClasses")}</h2>
          {classes.length === 0 && <p className="text-slate-600">{t("noClass")}</p>}
          {classes.map((c) =>
            confirmId === c.id ? (
              <Card key={c.id} className="ring-2 ring-red-200">
                <p className="font-semibold text-red-700" role="alert">
                  {t("deleteWarn", { name: c.name })}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => deleteClass(c)}
                    className="rounded-2xl bg-red-600 px-6 py-3 font-display font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
                  >
                    {deleting ? t("deleting") : t("deleteConfirm")}
                  </button>
                  <Button
                    variant="secondary"
                    disabled={deleting}
                    onClick={() => setConfirmId(null)}
                  >
                    {t("cancel")}
                  </Button>
                </div>
              </Card>
            ) : (
              <Card key={c.id} className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-lg font-bold">{c.name}</p>
                  <p className="text-sm text-slate-500">{t("codeFor")}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/enseignant/classe/${c.id}`}
                      className="text-sm font-semibold text-cyan-700 hover:underline"
                    >
                      {t("seeResults")}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setConfirmId(c.id)}
                      className="text-sm font-semibold text-red-600 hover:underline"
                    >
                      {t("deleteClass")}
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    dir="ltr"
                    className="rounded-2xl bg-cyan-50 px-4 py-2 font-mono text-2xl font-bold tracking-widest text-cyan-700"
                  >
                    {c.code}
                  </span>
                  <Button variant="secondary" onClick={() => copyCode(c.code)}>
                    {copied === c.code ? t("copied") : t("copy")}
                  </Button>
                </div>
              </Card>
            ),
          )}
        </section>
      </div>
    </main>
  );
}
