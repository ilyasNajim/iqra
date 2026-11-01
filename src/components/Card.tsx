import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

export default function Card({ children, className = "" }: Props) {
  return (
    <div className={`rounded-3xl bg-white p-7 ring-1 ring-slate-200 ${className}`}>{children}</div>
  );
}
