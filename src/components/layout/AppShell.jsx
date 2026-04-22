import { TopNav } from "./TopNav.jsx";

/** @param {{ children: import("react").ReactNode }} props */
export function AppShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 md:px-8 md:py-14">
        {children}
      </main>
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-4 text-xs text-muted sm:flex-row sm:py-5 md:px-8">
          <span className="text-subtle">Pyranometer</span>
          <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-end">
            




              

            <span>ESP32 · live telemetry</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
