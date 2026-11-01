import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export default function Card({ children, className = "" }: Props) {
  return (
    <div
      className={`rounded-3xl bg-white/85 p-7 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200/70 backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}
