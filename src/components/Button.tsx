import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const styles =
    variant === "primary"
      ? "btn-shine bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/50"
      : "border border-slate-200 bg-white/80 text-navy backdrop-blur hover:border-cyan-400 hover:bg-white";
  return (
    <button
      className={`rounded-2xl px-7 py-3.5 font-display font-bold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-60 disabled:hover:translate-y-0 ${styles} ${className}`}
      {...props}
    />
  );
}
