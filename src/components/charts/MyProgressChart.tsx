import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "../Card";

export default function MyProgressChart({ data }: { data: { n: number; percent: number }[] }) {
  return (
    <Card>
      <h2 className="font-display text-lg font-bold text-navy">Ma progression</h2>
      <p className="text-sm text-slate-500">Mes scores, séance après séance</p>
      {data.length === 0 ? (
        <p className="mt-6 text-slate-600">Fais ta première séance pour voir ta courbe.</p>
      ) : (
        <div className="mt-4 h-56" role="img" aria-label="Courbe de mes scores en pourcentage">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="n" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip
                formatter={(value) => `${value} %`}
                labelFormatter={(label) => `Séance ${label}`}
              />
              <Line
                type="monotone"
                dataKey="percent"
                stroke="#06b6d4"
                strokeWidth={3}
                dot={{ r: 5, fill: "#06b6d4", stroke: "#fff", strokeWidth: 2 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
