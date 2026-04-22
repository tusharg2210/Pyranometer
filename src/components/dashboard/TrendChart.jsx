import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

/** @param {{ title: string; subtitle: string; data: Array<Record<string, number>>; dataKey: string; color: string; domain: [number, number]; formatter: (v: number) => string }} props */
export function TrendChart({ title, subtitle, data, dataKey, color, domain, formatter }) {
  const chartData = data.map((d, i) => ({
    ...d,
    idx: i,
    time: new Date(d.t).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }),
  }));

  const gradId = `area-${dataKey}`;

  return (
    <div className="flex min-h-[240px] flex-col rounded-[var(--radius-xl)] border border-border bg-surface px-4 pb-3 pt-4 lg:min-h-[280px]">
      <div className="mb-3 px-0.5">
        <h3 className="text-sm font-semibold text-fg">{title}</h3>
        <p className="mt-0.5 text-xs text-muted">{subtitle}</p>
      </div>
      <div className="h-[188px] w-full min-h-[188px] flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 4, right: 4, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.2} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 5" stroke="#e4e4e7" vertical={false} />
            <XAxis
              dataKey="time"
              tick={{ fill: "#a1a1aa", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={domain}
              tick={{ fill: "#a1a1aa", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              width={40}
              tickFormatter={(v) => formatter(Number(v))}
            />
            <Tooltip
              contentStyle={{
                background: "#ffffff",
                border: "1px solid #e4e4e7",
                borderRadius: 8,
                fontSize: 12,
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
              }}
              labelStyle={{ color: "#71717a" }}
              formatter={(value) => [formatter(Number(value)), title]}
            />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={1.5}
              fill={`url(#${gradId})`}
              isAnimationActive={chartData.length < 8}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
