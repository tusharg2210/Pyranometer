import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${
    isActive ? "text-fg" : "text-muted hover:text-fg"
  }`;

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <NavLink to="/" className="group flex items-center gap-2.5" end>
          <span className="text-xl leading-none opacity-90" aria-hidden>
            ☀
          </span>
          <span className="text-sm font-semibold tracking-tight text-fg group-hover:text-muted">
            Pyranometer
          </span>
        </NavLink>
        <nav className="flex items-center gap-8" aria-label="Primary">
          <NavLink to="/" className={linkClass} end>
            Dashboard
          </NavLink>
          <NavLink to="/project" className={linkClass}>
            Presentation
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
