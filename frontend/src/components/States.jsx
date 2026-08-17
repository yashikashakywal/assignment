export function Loader({ label = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-ink-soft">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-mist border-t-voltage" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed border-mist bg-white/50 py-16 text-center">
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="max-w-sm text-sm text-ink-soft">{message}</p>
      {action}
    </div>
  );
}

export function ErrorState({ title = "Something went wrong", message, onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-coral/30 bg-coral/5 py-16 text-center">
      <p className="font-display text-lg font-semibold text-coral">{title}</p>
      <p className="max-w-sm text-sm text-ink-soft">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-circuit-navy px-4 py-2 text-sm font-semibold text-porcelain"
        >
          Try again
        </button>
      )}
    </div>
  );
}
