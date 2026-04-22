const accentTop = {
  voltage: "border-t-voltage",
  current: "border-t-current",
  power: "border-t-power",
  irradiance: "border-t-irradiance",
};

/** @param {{ label: string; value: string; unit: string; hint: string; accent: keyof typeof accentTop }} props */
export function MetricCard({ label, value, unit, hint, accent }) {
  return (
    <article
      className={`rounded-[var(--radius-xl)] border border-border border-t-2 bg-surface px-5 py-6 ${accentTop[accent]}`}
    >
      <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</h2>
      <p className="mt-1 text-xs text-subtle">{hint}</p>
      <div className="mt-5 flex flex-wrap items-baseline gap-1.5">
        <span className="font-mono text-3xl font-medium tracking-tight text-fg tabular-nums">
          {value}
        </span>
        <span className="text-sm text-muted">{unit}</span>
      </div>
    </article>
  );
}
