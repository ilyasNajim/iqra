import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useI18n } from "../../i18n";
import Card from "../Card";

export default function MyProgressChart({ data }: { data: { n: number; percent: number }[] }) {
  const { t } = useI18n();
  return (
    <Card>
      <h2 className="font-display text-lg font-bold text-navy">{t("myProgress")}</h2>
      <p className="text-sm text-slate-500">{t("myProgressSub")}</p>
      {data.length === 0 ? (
        <p className="mt-6 text-slate-600">{t("myProgressEmpty")}</p>
      ) : (
        <div dir="ltr" className="mt-4 h-56" role="img" aria-label={t("myProgressAria")}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="n" tickLine={false} axisLine={false} fontSize={12} />
              <YAxis domain={[0, 100]} tickLine={false} axisLine={false} fontSize={12} />
              <Tooltip
                formatter={(value) => `${value} %`}
                labelFormatter={(label) => t("sessionN", { n: String(label) })}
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
