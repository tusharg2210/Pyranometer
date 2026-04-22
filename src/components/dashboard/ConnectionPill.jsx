/** @param {{ connected: boolean; error: string | null }} props */
export function ConnectionPill({ connected, error }) {
  if (error) {
    return (
      <p className="flex items-center gap-2 text-sm text-red-600" role="status">
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden />
        {error}
      </p>
    );
  }

  return (
    <p
      className={`flex items-center gap-2 text-sm ${connected ? "text-emerald-700" : "text-muted"}`}
      role="status"
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${connected ? "bg-emerald-500" : "bg-subtle animate-pulse"}`}
        aria-hidden
      />
      {connected ? "Live" : "Connecting"}
    </p>
  );
}
