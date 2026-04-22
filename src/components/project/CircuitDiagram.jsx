/**
 * Schematic matches project diagram: SOLAR+ → 100kΩ → GPIO34 node → 10kΩ → GND;
 * SOLAR− → GPIO35 with 73Ω to GND; I2C display VDD/GND, SDA←GPIO21, SCK←GPIO22.
 */
export function CircuitDiagram() {
  return (
    <figure className="mx-auto w-full max-w-4xl rounded-[var(--radius-xl)] border border-border bg-surface p-4 md:p-6">
      <figcaption className="mb-4 text-center text-xs font-medium uppercase tracking-[0.12em] text-muted">
        Circuit diagram (project schematic)
      </figcaption>
      <div className="overflow-x-auto rounded-lg bg-canvas/50 p-2 md:p-4">
        <img
          src="/circuit-diagram.png"
          alt="ESP32 wired to I2C display: 3V3 to VDD, GND to GND, GPIO 21 to SDA, GPIO 22 to SCK. Solar: SOLAR plus through 100 kilohm to GPIO 34 with 10 kilohm to ground; SOLAR minus to GPIO 35 with 73 ohm to ground."
          className="mx-auto h-auto w-full max-w-3xl object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="mt-5 space-y-2 border-t border-border pt-5 text-xs leading-relaxed text-muted">
        <p>
          <span className="font-semibold text-fg">Solar front-end:</span>{" "}
          <span className="font-mono text-fg">SOLAR+</span> feeds the{" "}
          <span className="font-mono">100 kΩ</span> leg; the junction goes to{" "}
          <span className="font-mono text-fg">GPIO 34</span> and through{" "}
          <span className="font-mono">10 kΩ</span> to <span className="font-mono text-fg">GND</span>.{" "}
          <span className="font-mono text-fg">SOLAR−</span> connects to{" "}
          <span className="font-mono text-fg">GPIO 35</span>, with{" "}
          <span className="font-mono">73 Ω</span> from that node to <span className="font-mono">GND</span>.
        </p>
        <p>
          <span className="font-semibold text-fg">I2C display:</span>{" "}
          <span className="font-mono">VDD</span> ← <span className="font-mono">3V3</span>,{" "}
          <span className="font-mono">GND</span> common, <span className="font-mono">SDA</span> ←{" "}
          <span className="font-mono text-fg">GPIO 21</span>, <span className="font-mono">SCK</span> ←{" "}
          <span className="font-mono text-fg">GPIO 22</span>.
        </p>
      </div>
    </figure>
  );
}
