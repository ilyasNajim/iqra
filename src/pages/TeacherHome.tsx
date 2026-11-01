import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { useAuth } from "../hooks/useAuth";
import { generateClassCode } from "../lib/classCode";
import { supabase } from "../lib/supabase";

type ClassRow = { id: string; name: string; code: string; created_at: string };

export default function TeacherHome() {
  const { user, loading } = useAuth();
  const [classes, setClasses] = useState<ClassRow[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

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
      setError("Donne un nom à la classe (2 lettres minimum).");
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
    setError("Impossible de créer un code unique. Réessaie.");
    setBusy(false);
  }

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(code);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setError("Copie impossible. Recopie le code à la main.");
    }
  }

  if (loading) return <p className="p-10 text-center">Chargement...</p>;
  if (!user || user.is_anonymous) return <Navigate to="/connexion" replace />;

  return (
    <main className="min-h-screen bg-cyan-50 p-6">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">Espace enseignant</h1>
            <p className="text-sm text-slate-600">{user.email}</p>
          </div>
          <Button variant="secondary" onClick={() => supabase.auth.signOut()}>
            Se déconnecter
          </Button>
        </header>

        <Card>
          <h2 className="font-display text-xl font-bold">Créer une classe</h2>
          <form onSubmit={handleCreate} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <input
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              placeholder="Ex : CM2 A"
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Button type="submit" disabled={busy}>
              {busy ? "Un instant..." : "Créer"}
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
          <h2 className="font-display text-xl font-bold">Mes classes</h2>
          {classes.length === 0 && (
            <p className="text-slate-600">Aucune classe pour le moment. Crée la première.</p>
          )}
          {classes.map((c) => (
            <Card key={c.id} className="flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-lg font-bold">{c.name}</p>
                <p className="text-sm text-slate-500">Code à donner aux élèves</p>
                <Link
                  to={`/enseignant/classe/${c.id}`}
                  className="mt-1 inline-block text-sm font-semibold text-cyan-700 hover:underline"
                >
                  Voir les résultats →
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-2xl bg-cyan-50 px-4 py-2 font-mono text-2xl font-bold tracking-widest text-cyan-700">
                  {c.code}
                </span>
                <Button variant="secondary" onClick={() => copyCode(c.code)}>
                  {copied === c.code ? "Copié ✓" : "Copier"}
                </Button>
              </div>
            </Card>
          ))}
        </section>
      </div>
    </main>
  );
}
