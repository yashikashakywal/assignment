// Signature element: ratings read as a charge level (0-5 cells) instead of stars —
// ties directly to the EV subject matter.
export default function BatteryRating({ rating, reviewCount, size = "sm" }) {
  const cells = 5;
  const filled = Math.round(rating);

  return (
    <div className="flex items-center gap-2">
      <div className="battery-bar" role="img" aria-label={`${rating} out of 5 charge rating`}>
        {Array.from({ length: cells }).map((_, i) => (
          <span
            key={i}
            className={`cell ${i < filled ? "filled" : ""}`}
            style={size === "lg" ? { width: 9, height: 20 } : undefined}
          />
        ))}
      </div>
      <span className={`font-mono text-ink-soft ${size === "lg" ? "text-sm" : "text-xs"}`}>
        {rating.toFixed(1)}
        {reviewCount != null && ` (${reviewCount})`}
      </span>
    </div>
  );
}
