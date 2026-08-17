import { Link } from "react-router-dom";
import BatteryRating from "./BatteryRating";
import StatusBadge from "./StatusBadge";

export default function ServiceCentreCard({ centre }) {
  return (
    <div className="flex flex-col rounded-2xl border border-mist bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-base font-semibold text-ink">{centre.name}</h3>
          <p className="text-sm text-ink-soft">
            {centre.area}, {centre.city} · <span className="font-mono">{centre.distanceKm} km</span>
          </p>
        </div>
        <StatusBadge status={centre.status} />
      </div>

      <BatteryRating rating={centre.rating} reviewCount={centre.reviewCount} />

      <div className="mt-3 flex flex-wrap gap-1.5">
        {centre.serviceCategories.map((cat) => (
          <span
            key={cat}
            className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium capitalize text-ink-soft"
          >
            {cat.replace("-", " ")}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-2">
        <Link
          to={`/service-centres/${centre.id}`}
          className="flex-1 rounded-full border border-circuit-navy px-4 py-2 text-center text-sm font-semibold text-circuit-navy hover:bg-circuit-navy hover:text-porcelain transition-colors"
        >
          View details
        </Link>
        <Link
          to={`/book/${centre.id}`}
          className="flex-1 rounded-full bg-voltage px-4 py-2 text-center text-sm font-semibold text-circuit-navy hover:bg-voltage-dark hover:text-porcelain transition-colors"
        >
          Book service
        </Link>
      </div>
    </div>
  );
}
