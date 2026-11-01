import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useI18n } from "../i18n";
import { supabase } from "../lib/supabase";

type JoinResult = {
  status: "created" | "welcome_back" | "wrong_pin" | "locked";
  student_id?: string;
};

export default function Join() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [code, setCode] = useState("");
  const [nickname, setNickname] = useState("");
  const [pin, setPin] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  function friendlyError(error: string): string {
    if (error.includes("invalid_code")) return t("errInvalidCode");
    if (error.includes("nickname_too_short")) return t("errNickShort");
    if (error.includes("invalid_pin")) return t("errInvalidPin");
    if (error.toLowerCase().includes("anonymous")) return t("errAnon");
    return error;
  }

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
    if (result.status === "wrong_pin") setMessage(t("errNickTaken"));
    else if (result.status === "locked") setMessage(t("errLocked"));
    else navigate("/eleve");
  }

  const input =
    "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100";

  return (
    <main className="relative grid min-h-screen place-items-center bg-cyan-50 p-6">
      <div className="absolute end-4 top-4">
        <LanguageSwitcher />
      </div>
      <Card className="w-full max-w-md">
        <h1 className="font-display text-3xl font-extrabold text-navy">{t("cardStudentTitle")}</h1>
        <p className="mt-2 text-sm text-slate-600">{t("joinIntro")}</p>
        <form onSubmit={handleSubmit} autoComplete="off" className="mt-6 space-y-4">
          <label className="block text-sm font-semibold">
            {t("classCode")}
            <input
              dir="ltr"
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
            {t("nickname")}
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
            {t("pinLabel")}
            <input
              dir="ltr"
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
            {busy ? t("wait") : t("enter")}
          </Button>
        </form>
        <Link
          to="/"
          className="mt-5 inline-block text-sm font-semibold text-cyan-700 hover:underline"
        >
          {t("backHome")}
        </Link>
      </Card>
    </main>
  );
}
