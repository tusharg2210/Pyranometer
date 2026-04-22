import { ConnectionPill } from "../components/dashboard/ConnectionPill.jsx";
import { MetricCard } from "../components/dashboard/MetricCard.jsx";
import { TrendChart } from "../components/dashboard/TrendChart.jsx";
import { useSolarStream } from "../hooks/useSolarStream.js";

const CHART_COLORS = {
  voltage: "#7c3aed",
  current: "#059669",
  power: "#ca8a04",
  irradiance: "#0284c7",
};

export function DashboardPage() {
  const { reading, history, connected, error, hasData } = useSolarStream();

  return (
    <div className="flex flex-col gap-12">
      <header className="flex flex-col gap-6 border-b border-border pb-10 min-[640px]:flex-row min-[640px]:items-end min-[640px]:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-fg md:text-3xl">Live readings</h1>
        </div>
        <ConnectionPill connected={connected} error={error} />
      </header>

      {!hasData && !error && (
        <p className="py-16 text-center text-sm text-muted" role="status">
          Waiting for <span className="font-mono text-subtle">/solar</span>…
        </p>
      )}

      {hasData && reading && (
        <>
          <section
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
            aria-label="Current readings"
          >
            <MetricCard
              label="Voltage"
              value={reading.voltage.toFixed(2)}
              unit="V"
              hint="0–5 V typical"
              accent="voltage"
            />
            <MetricCard
              label="Current"
              value={reading.current.toFixed(4)}
              unit="A"
              hint="0–0.1 A typical"
              accent="current"
            />
            <MetricCard
              label="Power"
              value={reading.power.toFixed(4)}
              unit="W"
              hint="V × I"
              accent="power"
            />
            <MetricCard
              label="Irradiance"
              value={reading.irradiance.toFixed(1)}
              unit="W/m²"
              hint="Calibrated scale"
              accent="irradiance"
            />
          </section>

          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2" aria-label="Trend charts">
            <TrendChart
              title="Voltage"
              subtitle="Recent samples"
              data={history}
              dataKey="voltage"
              color={CHART_COLORS.voltage}
              domain={[0, 5]}
              formatter={(v) => v.toFixed(2)}
            />
            <TrendChart
              title="Current"
              subtitle="Recent samples"
              data={history}
              dataKey="current"
              color={CHART_COLORS.current}
              domain={[0, 0.1]}
              formatter={(v) => v.toFixed(4)}
            />
            <TrendChart
              title="Power"
              subtitle="Recent samples"
              data={history}
              dataKey="power"
              color={CHART_COLORS.power}
              domain={[0, 0.2]}
              formatter={(v) => v.toFixed(4)}
            />
            <TrendChart
              title="Irradiance"
              subtitle="Recent samples"
              data={history}
              dataKey="irradiance"
              color={CHART_COLORS.irradiance}
              domain={[0, 1500]}
              formatter={(v) => v.toFixed(0)}
            />
          </section>
        </>
      )}
    </div>
  );
}
