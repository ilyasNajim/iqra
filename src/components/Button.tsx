import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", className = "", ...props }: Props) {
  const styles =
    variant === "primary"
      ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 hover:bg-cyan-600"
      : "border border-slate-200 bg-white text-navy hover:border-cyan-400";
  return (
    <button
      className={`rounded-2xl px-7 py-3.5 font-display font-bold transition hover:-translate-y-0.5 ${styles} ${className}`}
      {...props}
    />
  );
}
