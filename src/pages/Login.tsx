import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { supabase } from "../lib/supabase";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  // Arriver ici efface toute connexion précédente : il faut toujours s'identifier.
  useEffect(() => {
    void supabase.auth.signOut();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    const { data, error } =
      mode === "signup"
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) {
      setMessage(error.message);
    } else if (mode === "signup" && !data.session) {
      setMessage("Compte créé. Vérifie ton email pour le confirmer.");
    } else {
      navigate("/enseignant");
    }
  }

  const input =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100";

  return (
    <main className="grid min-h-screen place-items-center bg-cyan-50 p-6">
      <Card className="w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold text-navy">
          {mode === "login" ? "Connexion enseignant" : "Créer un compte enseignant"}
        </h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="block text-sm font-semibold">
            Email
            <input
              className={`${input} mt-1 font-normal`}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="block text-sm font-semibold">
            Mot de passe
            <input
              className={`${input} mt-1 font-normal`}
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          {message && (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
              {message}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Un instant..." : mode === "login" ? "Se connecter" : "Créer mon compte"}
          </Button>
        </form>
        <button
          type="button"
          className="mt-5 text-sm font-semibold text-cyan-700 hover:underline"
          onClick={() => {
            setMode(mode === "login" ? "signup" : "login");
            setMessage("");
          }}
        >
          {mode === "login" ? "Pas de compte ? Créer un compte" : "Déjà un compte ? Se connecter"}
        </button>
      </Card>
    </main>
  );
}
