import { BlockDiagram } from "../components/project/BlockDiagram.jsx";
import { CircuitDiagram } from "../components/project/CircuitDiagram.jsx";

const NAV = [
  { id: "slide-intro", label: "Title" },
  { id: "slide-objective", label: "Objective" },
  { id: "slide-principle", label: "Principle" },
  { id: "slide-system", label: "System" },
  { id: "slide-circuit", label: "Circuit" },
  { id: "slide-components", label: "Components" },
  { id: "slide-software", label: "Software" },
];

/** Only hardware called out in the project report / build photos */
const COMPONENTS = [
  [
    "ESP32 module (WROOM / DevKit V1)",
    "Dual-core MCU, Wi-Fi & Bluetooth, 3.3 V operation; built-in ADC reads panel voltages.",
    "Reads GPIO 34 & 35, runs firmware, uploads to Firebase.",
  ],
  [
    "Mini epoxy solar panel",
    "≈ 5.5 V max, 0.65 W, 0.12 A, 70 × 70 mm (report specs).",
    "Acts as the pyranometer sensor (photovoltaic effect).",
  ],
  [
    "Resistor 73 Ω",
    "From the SOLAR− / GPIO 35 node to GND.",
    "Works with the panel and ADC sense path per schematic.",
  ],
  [
    "Resistor 100 kΩ",
    "From SOLAR+ toward the GPIO 34 sense node.",
    "Forms a divider with 10 kΩ to GND for safe ADC range on GPIO 34.",
  ],
  [
    "Resistor 10 kΩ",
    "Lower leg from divider tap to GND.",
    "Divider output to GPIO 34.",
  ],
  [
    "SSD1306 OLED display",
    "128×64, I2C (e.g. VDD, GND, SDA, SCK).",
    "SDA → GPIO 21, SCK → GPIO 22, VDD → 3V3, GND common (per schematic).",
  ],
  [
    "PCB / perfboard",
    "Printed or perforated board for assembly.",
    "Holds ESP32, panel, resistors, display, and wiring (as in prototype photo).",
  ],
  [
    "Connecting wires",
    "Flexible copper jumpers.",
    "Interconnects per the circuit diagram.",
  ],
];

function Slide({ id, kicker, title, children, className = "" }) {
  return (
    <section
      id={id}
      className={`scroll-mt-28 border-b border-border py-14 last:border-b-0 md:py-20 ${className}`}
    >
      {kicker && (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">{kicker}</p>
      )}
      {title && <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-fg md:text-3xl">{title}</h2>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

export function ProjectPage() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="lg:grid lg:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] lg:gap-16">
        <aside className="mb-10 lg:mb-0">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Slides</p>
          <nav
            className="flex flex-wrap gap-x-4 gap-y-2 lg:flex-col lg:gap-1"
            aria-label="Presentation sections"
          >
            {NAV.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group flex items-baseline gap-2 text-sm text-muted transition-colors hover:text-fg"
              >
                <span className="font-mono text-xs text-subtle tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="border-b border-transparent group-hover:border-border">{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          <Slide id="slide-intro" kicker="Presentation" title="Solar pyranometer with ESP32 & cloud dashboard">
            <p className="max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              End-to-end measurement of solar irradiance using a mini solar panel, ESP32 ADC, optional local OLED
              display, and a live web dashboard on Firebase Realtime Database—aligned with the project report.
            </p>
          </Slide>

          <Slide id="slide-objective" kicker="01 · Objective" title="What we measure and why">
            <ul className="max-w-2xl list-inside list-disc space-y-3 text-sm leading-relaxed text-muted md:text-base">
              <li>Quantify incident solar irradiance in W/m² (global radiation: direct + diffuse).</li>
              <li>Use the panel’s analog voltage (and divider tap) so the ESP32 ADC stays within safe limits.</li>
              <li>Calibrate with a reference (E = K × V) and stream values for real-time monitoring.</li>
            </ul>
          </Slide>

          <Slide id="slide-principle" kicker="02 · Working principle" title="From sunlight to numbers">
            <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-muted md:text-base">
              <p>
                A <span className="font-medium text-fg">solar panel</span> is used as the sensor. Via the{" "}
                <span className="font-medium text-fg">photovoltaic effect</span>, photons excite carriers in silicon;
                output <span className="font-mono text-subtle">I</span> and{" "}
                <span className="font-mono text-subtle">V</span> track irradiance{" "}
                <span className="font-mono text-subtle">E</span>: in the report,{" "}
                <span className="font-mono text-fg">I ∝ E</span> and{" "}
                <span className="font-mono text-fg">V ∝ E</span>.
              </p>
              <p>
                The panel’s analog voltage is read on the microcontroller: values are digitized with the on-chip{" "}
                <span className="font-medium text-fg">ADC</span>, then calibrated so readings represent irradiance in{" "}
                <span className="font-mono text-fg">W/m²</span>. Firmware may also drive an OLED and push the same
                fields to Firebase for this dashboard.
              </p>
            </div>
          </Slide>

          <Slide id="slide-system" kicker="03 · System overview" title="Signal chain at a glance">
            <BlockDiagram />
          </Slide>

          <Slide id="slide-circuit" kicker="04 · Hardware" title="Circuit diagram & connections">
            <CircuitDiagram />
          </Slide>

          <Slide id="slide-components" kicker="05 · Bill of materials" title="Components in this build">
            <div className="overflow-x-auto rounded-[var(--radius-xl)] border border-border bg-surface">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border bg-canvas/50">
                    <th className="px-4 py-3 font-semibold text-fg">Component</th>
                    <th className="px-4 py-3 font-semibold text-fg">Specification / role</th>
                    <th className="px-4 py-3 font-semibold text-fg">In the project</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPONENTS.map(([name, fn, notes]) => (
                    <tr key={name} className="border-b border-border last:border-b-0">
                      <td className="px-4 py-3 font-medium text-fg">{name}</td>
                      <td className="px-4 py-3 text-muted">{fn}</td>
                      <td className="px-4 py-3 text-subtle">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-2xl text-xs leading-relaxed text-muted">
              List matches the report’s specifications table, schematic, and prototype photos (ESP32, panel,
              resistors 73 Ω / 100 kΩ / 10 kΩ, SSD1306 OLED, board, and wires).
            </p>
          </Slide>

          <Slide id="slide-software" kicker="06 · Firmware" title="ESP32 software outline">
            <ol className="max-w-2xl list-inside list-decimal space-y-3 text-sm leading-relaxed text-muted md:text-base">
              <li>
                Sample <span className="font-mono text-fg">GPIO 34</span> (divider node on{" "}
                <span className="font-mono">SOLAR+</span>) and{" "}
                <span className="font-mono text-fg">GPIO 35</span> (<span className="font-mono">SOLAR−</span> with{" "}
                <span className="font-mono">73 Ω</span> to GND) using the ESP32 ADC.
              </li>
              <li>
                Convert raw counts to voltage (report uses Arduino-style{" "}
                <span className="font-mono">V = ADC × 5 / 1023</span> for 5 V / 10-bit; on ESP32 use{" "}
                <span className="font-mono">3.3 V</span> and <span className="font-mono">12-bit</span> resolution in
                code).
              </li>
              <li>
                Apply calibration <span className="font-mono text-fg">E = K × V</span> with{" "}
                <span className="font-mono">K = E_ref / V_ref</span> from a reference measurement.
              </li>
              <li>
                Compute power / current as in firmware; publish{" "}
                <span className="font-mono text-fg">voltage</span>,{" "}
                <span className="font-mono text-fg">current</span>,{" "}
                <span className="font-mono text-fg">power</span>,{" "}
                <span className="font-mono text-fg">irradiance</span> to Firebase and refresh the OLED.
              </li>
            </ol>
          </Slide>
        </div>
      </div>
    </div>
  );
}
