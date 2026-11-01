import { useState } from "react";
import { Link } from "react-router-dom";

const OPTIONS = ["36", "42", "48", "45"];

function MiniQuiz() {
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <div className="relative w-full max-w-sm">
      <span className="absolute -top-4 end-4 z-10 animate-float rounded-full bg-sun px-4 py-1.5 text-sm font-bold shadow-lg">
        ⭐ +10 XP
      </span>
      <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-cyan-500/20 ring-1 ring-cyan-100">
        <div className="mb-4 flex items-center justify-between text-xs font-semibold">
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-cyan-700">Maths · Niveau 2</span>
          <span className="text-slate-400">Essaie !</span>
        </div>
        <p dir="ltr" className="mb-5 font-display text-3xl font-extrabold">
          6 × 7 = ?
        </p>
        <div className="grid grid-cols-2 gap-3">
          {OPTIONS.map((o) => {
            const state =
              picked === null ? "idle" : o === "42" ? "ok" : o === picked ? "bad" : "idle";
            return (
              <button
                key={o}
                disabled={picked !== null}
                onClick={() => setPicked(o)}
                className={`rounded-2xl border-2 px-4 py-3 text-lg font-bold transition ${
                  state === "ok"
                    ? "border-emerald-400 bg-emerald-50 text-emerald-700"
                    : state === "bad"
                      ? "border-red-300 bg-red-50 text-red-600"
                      : "border-slate-200 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-50"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>
        <p className="mt-4 min-h-6 text-sm font-medium text-slate-600" aria-live="polite">
          {picked === null
            ? ""
            : picked === "42"
              ? "Bravo ! +10 XP"
              : "Presque ! La bonne réponse est 42."}
        </p>
      </div>
    </div>
  );
}

const STATS = [
  ["47 %", "des élèves ont le niveau minimum en lecture (59 % en 2012)"],
  ["1 sur 5", "des écoles primaires n'ont pas les services de base"],
  ["28 %", "finissent le lycée en Afrique subsaharienne"],
];

const STEPS = [
  ["1", "Le test", "6 questions pour trouver son niveau."],
  ["2", "L'entraînement", "Des exercices adaptés, avec correction immédiate."],
  ["3", "Le suivi", "Scores, badges et tableau de bord enseignant."],
];

const primaryLink =
  "rounded-2xl bg-cyan-500 px-7 py-4 font-display font-bold text-white shadow-lg shadow-cyan-500/30 transition hover:-translate-y-0.5 hover:bg-cyan-600";
const secondaryLink =
  "rounded-2xl border border-slate-200 bg-white px-7 py-4 font-display font-bold text-navy transition hover:-translate-y-0.5 hover:border-cyan-400";

export default function Home() {
  return (
    <div className="overflow-hidden">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="font-display text-xl font-extrabold tracking-[0.2em]">IQRA</span>
        <nav className="flex items-center gap-4 text-sm font-semibold">
          <Link to="/connexion" className="text-slate-600 hover:text-cyan-700">
            Enseignant
          </Link>
          <Link
            to="/rejoindre"
            className="rounded-xl bg-cyan-50 px-4 py-2 text-cyan-700 hover:bg-cyan-100"
          >
            Élève
          </Link>
        </nav>
      </header>

      <main>
        <section className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-10 lg:grid-cols-2">
          <div className="pointer-events-none absolute -top-24 end-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-0 start-0 h-72 w-72 rounded-full bg-sun/20 blur-3xl" />
          <div className="relative">
            <span className="inline-block rounded-full bg-cyan-50 px-4 py-1.5 text-xs font-bold tracking-widest text-cyan-700 ring-1 ring-cyan-200">
              ODD 4 · ÉDUCATION DE QUALITÉ
            </span>
            <h1 className="mt-6 bg-gradient-to-br from-navy via-navy to-cyan-500 bg-clip-text pb-2 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-transparent sm:text-7xl">
              Apprendre, jouer, progresser.
            </h1>
            <p className="mt-6 max-w-md text-lg text-slate-600">
              Des exercices de lecture et de maths, adaptés au niveau de chaque élève. Les
              enseignants suivent la classe.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/rejoindre" className={primaryLink}>
                Je suis élève
              </Link>
              <Link to="/connexion" className={secondaryLink}>
                Espace enseignant
              </Link>
            </div>
          </div>
          <div className="relative flex justify-center">
            <MiniQuiz />
          </div>
        </section>

        <section className="bg-navy py-16 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 sm:grid-cols-3">
            {STATS.map(([n, t]) => (
              <div key={n}>
                <p className="font-display text-5xl font-extrabold text-sun">{n}</p>
                <p className="mt-2 text-slate-300">{t}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-slate-400">
            Source : Nations Unies, ODD 4 · Progrès 2026
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Comment ça marche ?</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {STEPS.map(([n, title, text]) => (
              <div
                key={n}
                className="rounded-3xl bg-white p-7 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10"
              >
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-50 font-display font-extrabold text-cyan-600">
                  {n}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 sm:grid-cols-2">
          <Link
            to="/rejoindre"
            className="rounded-3xl bg-gradient-to-br from-cyan-500 to-cyan-700 p-8 text-white transition hover:-translate-y-1"
          >
            <h3 className="font-display text-2xl font-extrabold">Espace élève</h3>
            <p className="mt-2 text-cyan-50">
              Rejoins ta classe avec un code, fais le test, gagne des points.
            </p>
          </Link>
          <Link
            to="/connexion"
            className="rounded-3xl bg-white p-8 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h3 className="font-display text-2xl font-extrabold">Espace enseignant</h3>
            <p className="mt-2 text-slate-600">Crée une classe et suis les résultats en direct.</p>
          </Link>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Projet IQRA · ODD 4 · Informatique responsable
      </footer>
    </div>
  );
}
