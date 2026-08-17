const STYLES = {
  open: { label: "Open now", classes: "bg-voltage/15 text-voltage-dark" },
  busy: { label: "Busy", classes: "bg-amber/15 text-amber" },
  closed: { label: "Closed", classes: "bg-coral/15 text-coral" },
};

export default function StatusBadge({ status }) {
  const s = STYLES[status] || STYLES.closed;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.classes}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  );
}
