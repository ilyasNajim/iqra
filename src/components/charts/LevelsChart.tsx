import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { StudentStat } from "../../lib/indicators";
import Card from "../Card";

const LEVELS = [
  { level: 1, color: "#ffc93c" },
  { level: 2, color: "#06b6d4" },
  { level: 3, color: "#17324d" },
];

export default function LevelsChart({ rows }: { rows: StudentStat[] }) {
  const data = LEVELS.map((l) => ({
    name: `Niveau ${l.level}`,
    value: rows.filter((r) => r.level === l.level).length,
    color: l.color,
  }));
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <Card className="h-full">
      <h2 className="font-display text-lg font-bold text-navy">Répartition des niveaux</h2>
      <p className="text-sm text-slate-500">Niveau obtenu au test de départ</p>
      {total === 0 ? (
        <p className="mt-6 text-slate-600">Aucun test terminé pour le moment.</p>
      ) : (
        <>
          <div
            className="mt-2 h-44"
            role="img"
            aria-label="Anneau de répartition des élèves par niveau"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.filter((d) => d.value > 0)}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={3}
                >
                  {data
                    .filter((d) => d.value > 0)
                    .map((d) => (
                      <Cell key={d.name} fill={d.color} />
                    ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} élève(s)`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="mt-2 space-y-1 text-sm">
            {data.map((d) => (
              <li key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full" style={{ background: d.color }} />
                  {d.name}
                </span>
                <span className="font-bold">{d.value}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}
