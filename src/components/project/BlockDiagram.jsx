import { Fragment } from "react";

export function BlockDiagram() {
  const steps = [
    { t: "Sunlight", d: "Global irradiance" },
    { t: "Solar panel", d: "Sensor" },
    { t: "73 Ω + divider", d: "Scale & load" },
    { t: "ESP32 ADC", d: "GPIO 34 · 35" },
    { t: "OLED", d: "SSD1306 I2C" },
    { t: "Cloud", d: "Firebase" },
  ];

  return (
    <div className="flex flex-wrap items-stretch justify-center gap-2 md:gap-1">
      {steps.map((s, i) => (
        <Fragment key={s.t}>
          <div className="min-w-[7.5rem] flex-1 rounded-[var(--radius-xl)] border border-border bg-surface px-3 py-3 text-center sm:min-w-[6.5rem] sm:flex-none">
            <p className="text-xs font-semibold text-fg">{s.t}</p>
            <p className="mt-1 text-[10px] leading-snug text-muted">{s.d}</p>
          </div>
          {i < steps.length - 1 && (
            <span
              className="hidden self-center px-1 text-subtle md:inline md:px-0.5"
              aria-hidden
            >
              →
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
