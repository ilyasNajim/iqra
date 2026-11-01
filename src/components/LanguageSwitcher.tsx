import { LANGS, useI18n } from "../i18n";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t("langLabel")}
      className="flex rounded-full bg-white p-1 ring-1 ring-slate-200"
    >
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
            lang === l.code ? "bg-navy text-white" : "text-slate-600 hover:text-navy"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
