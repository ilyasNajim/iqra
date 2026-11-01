import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import { supabase } from "../lib/supabase";

type JoinResult = {
  status: "created" | "welcome_back" | "wrong_pin" | "locked";
  student_id?: string;
};

function friendlyError(message: string): string {
  if (message.includes("invalid_code"))
    return "Ce code de classe n'existe pas. Vérifie-le avec ton enseignant.";
  if (message.includes("nickname_too_short")) return "Ton pseudo doit avoir au moins 2 lettres.";
  if (message.includes("invalid_pin"))
    return "Ton code personnel doit avoir exactement 4 chiffres.";
  if (message.toLowerCase().includes("anonymous"))
    return "La connexion anonyme est désactivée dans Supabase.";
  return message;
}

export default function Join() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [pin, setPin] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    // On repart d'une session propre : si un enseignant était connecté, il est déconnecté.
    await supabase.auth.signOut();
    const { error: authError } = await supabase.auth.signInAnonymously();
    if (authError) {
      setMessage(friendlyError(authError.message));
      setBusy(false);
      return;
    }

    const { data, error } = await supabase.rpc("join_class", {
      p_code: code,
      p_nickname: nickname,
      p_pin: pin,
    });
    setBusy(false);

    if (error) {
      setMessage(friendlyError(error.message));
      return;
    }
    const result = data as JoinResult;
    if (result.status === "wrong_pin") {
      setMessage(
        "Ce pseudo existe déjà dans cette classe. Entre ton code personnel, ou choisis un autre pseudo.",
      );
    } else if (result.status === "locked") {
      setMessage("Trop d'essais pour ce pseudo. Réessaie dans 15 minutes.");
    } else {
      navigate("/eleve");
    }
  }

  const input =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100";

  return (
    <main className="grid min-h-screen place-items-center bg-cyan-50 p-6">
      <Card className="w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold text-navy">Espace élève</h1>
        <p className="mt-2 text-sm text-slate-600">
          Nouveau ? Choisis un pseudo (pas ton vrai nom) et 4 chiffres à retenir. Déjà inscrit ?
          Entre les mêmes pour reprendre.
        </p>
        <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
          <label className="block text-sm font-semibold">
            Code de la classe
            <input
              className={`${input} mt-1 text-center font-mono text-2xl font-bold uppercase tracking-widest`}
              name="iqra-classe"
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              required
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
            />
          </label>
          <label className="block text-sm font-semibold">
            Pseudo
            <input
              className={`${input} mt-1 font-normal`}
              name="iqra-pseudo"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              minLength={2}
              maxLength={20}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
            />
          </label>
          <label className="block text-sm font-semibold">
            Code personnel (4 chiffres)
            <input
              className={`${input} mt-1 text-center font-mono text-2xl font-bold tracking-[0.5em] [-webkit-text-security:disc]`}
              name="iqra-pin"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              required
              pattern="[0-9]{4}"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            />
          </label>
          {message && (
            <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800" role="alert">
              {message}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Un instant..." : "Entrer"}
          </Button>
        </form>
        <Link
          to="/"
          className="mt-5 inline-block text-sm font-semibold text-cyan-700 hover:underline"
        >
          Retour à l'accueil
        </Link>
      </Card>
    </main>
  );
}
