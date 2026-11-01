import { useMemo, type CSSProperties } from "react";

const COLORS = ["#06b6d4", "#ffc93c", "#17324d", "#22d3ee", "#fde68a"];

export default function Confetti({ count = 60 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 8,
        delay: Math.random() * 0.5,
        duration: 2.4 + Math.random() * 1.6,
        dx: (Math.random() - 0.5) * 240,
        rotation: 360 + Math.random() * 540,
        color: COLORS[i % COLORS.length],
      })),
    [count],
  );

  return (
    <div
      className="confetti pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <i
          key={p.id}
          className="absolute -top-4 block animate-confetti rounded-[2px]"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 1.5,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--dx": `${p.dx}px`,
              "--r": `${p.rotation}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
