import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import BatteryRating from "../components/BatteryRating";
import StatusBadge from "../components/StatusBadge";
import { Loader, ErrorState } from "../components/States";

export default function ServiceCentreDetails() {
  const { id } = useParams();
  const [centre, setCentre] = useState(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    setStatus("loading");
    api
      .getServiceCentre(id)
      .then((res) => {
        setCentre(res.data);
        setStatus("success");
      })
      .catch((err) => setStatus(err?.status === 404 ? "not-found" : "error"));
  }, [id]);

  if (status === "loading") return <Loader label="Loading centre details…" />;
  if (status === "not-found") {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16">
        <ErrorState
          title="Centre not found"
          message="This service centre may have been removed. Browse other centres instead."
        />
        <div className="mt-4 text-center">
          <Link to="/service-centres" className="text-sm font-semibold text-voltage-dark">
            ← Back to all centres
          </Link>
        </div>
      </div>
    );
  }
  if (status === "error") {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16">
        <ErrorState message="Couldn't load this centre right now." onRetry={() => window.location.reload()} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <Link to="/service-centres" className="text-sm font-semibold text-voltage-dark">
        ← Back to all centres
      </Link>

      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-semibold text-ink">{centre.name}</h1>
            {centre.verified && (
              <span className="rounded-full bg-voltage/15 px-2.5 py-1 text-xs font-semibold text-voltage-dark">
                ✓ Verified
              </span>
            )}
          </div>
          <p className="mt-1 text-ink-soft">{centre.address}</p>
          <div className="mt-2 flex items-center gap-3">
            <BatteryRating rating={centre.rating} reviewCount={centre.reviewCount} size="lg" />
            <StatusBadge status={centre.status} />
          </div>
        </div>

        <Link
          to={`/book/${centre.id}`}
          className="whitespace-nowrap rounded-full bg-voltage px-6 py-3 text-center text-sm font-semibold text-circuit-navy hover:bg-voltage-dark hover:text-porcelain transition-colors"
        >
          Book service
        </Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          {/* services */}
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Services offered</h2>
            <div className="mt-4 divide-y divide-mist rounded-2xl border border-mist bg-white">
              {centre.services.map((svc) => (
                <div key={svc.id} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="font-medium text-ink">{svc.name}</p>
                    <p className="text-xs text-ink-soft font-mono">{svc.durationMins} mins</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-ink">
                      {svc.price === 0 ? "Free" : `₹${svc.price}`}
                    </span>
                    <Link
                      to={`/book/${centre.id}?service=${svc.id}`}
                      className="rounded-full border border-circuit-navy px-3 py-1.5 text-xs font-semibold text-circuit-navy hover:bg-circuit-navy hover:text-porcelain transition-colors"
                    >
                      Select
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* reviews */}
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Reviews</h2>
            <div className="mt-4 space-y-3">
              {centre.reviews.map((r, i) => (
                <div key={i} className="rounded-2xl border border-mist bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-ink">{r.author}</p>
                    <BatteryRating rating={r.rating} />
                  </div>
                  <p className="mt-2 text-sm text-ink-soft">{r.comment}</p>
                </div>
              ))}
            </div>
          </section>

          {/* map placeholder */}
          <section>
            <h2 className="font-display text-xl font-semibold text-ink">Location</h2>
            <div className="mt-4 flex h-56 items-center justify-center rounded-2xl border border-dashed border-mist bg-mist/40 text-sm text-ink-soft">
              Map integration placeholder · lat {centre.lat}, lng {centre.lng}
            </div>
          </section>
        </div>

        {/* sidebar */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-mist bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-ink">Contact</h3>
            <p className="mt-2 font-mono text-sm text-ink-soft">{centre.phone}</p>
            <p className="font-mono text-sm text-ink-soft">{centre.email}</p>
          </div>
          <div className="rounded-2xl border border-mist bg-white p-5">
            <h3 className="font-display text-sm font-semibold text-ink">Timings</h3>
            <div className="mt-2 space-y-1 text-sm text-ink-soft">
              <p>Mon–Fri: {centre.timings.weekday}</p>
              <p>Sat–Sun: {centre.timings.weekend}</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
