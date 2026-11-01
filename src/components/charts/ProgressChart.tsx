import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useI18n } from "../../i18n";
import type { StudentStat } from "../../lib/indicators";
import Card from "../Card";

export default function ProgressChart({ rows }: { rows: StudentStat[] }) {
  const { t } = useI18n();
  const data = rows
    .filter((r) => r.first !== null && r.last !== null)
    .map((r) => ({ name: r.nickname, start: r.first, current: r.last }));

  return (
    <Card className="h-full">
      <h2 className="font-display text-lg font-bold text-navy">{t("progChartTitle")}</h2>
      <p className="text-sm text-slate-500">{t("progChartSub")}</p>
      {data.length === 0 ? (
        <p className="mt-6 text-slate-600">{t("progChartEmpty")}</p>
      ) : (
        <div dir="ltr" className="mt-4 h-64" role="img" aria-label={t("progChartAria")}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip formatter={(value) => `${value} %`} cursor={{ fill: "#ecfeff" }} />
              <Legend iconType="circle" />
              <Bar dataKey="start" name={t("colStart")} fill="#a5e8f3" radius={[6, 6, 0, 0]} />
              <Bar dataKey="current" name={t("colNow")} fill="#06b6d4" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </Card>
  );
}
