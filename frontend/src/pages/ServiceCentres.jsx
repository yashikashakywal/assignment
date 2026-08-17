import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import { CATEGORIES } from "../data/categories";
import ServiceCentreCard from "../components/ServiceCentreCard";
import { Loader, EmptyState, ErrorState } from "../components/States";

const STATUSES = [
  { id: "", label: "Any status" },
  { id: "open", label: "Open now" },
  { id: "busy", label: "Busy" },
  { id: "closed", label: "Closed" },
];

export default function ServiceCentres() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "";
  const statusFilter = searchParams.get("status") || "";

  const [centres, setCentres] = useState([]);
  const [status, setStatus] = useState("loading");
  const [queryInput, setQueryInput] = useState(q);

  useEffect(() => {
    setStatus("loading");
    api
      .getServiceCentres({ q, category, status: statusFilter })
      .then((res) => {
        setCentres(res.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, [q, category, statusFilter]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  }

  function handleSearchSubmit(e) {
    e.preventDefault();
    updateParam("q", queryInput);
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-3xl font-semibold text-ink">Service Centres</h1>
      <p className="mt-1 text-ink-soft">Search and filter to find the right centre for your EV.</p>

      {/* filter bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-mist bg-white p-4 md:flex-row md:items-center">
        <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Search city, area or centre name"
            className="flex-1 rounded-xl border border-mist px-4 py-2.5 text-sm outline-none focus:border-voltage"
            aria-label="Search"
          />
          <button
            type="submit"
            className="rounded-xl bg-circuit-navy px-4 py-2.5 text-sm font-semibold text-porcelain"
          >
            Search
          </button>
        </form>

        <select
          value={category}
          onChange={(e) => updateParam("category", e.target.value)}
          className="rounded-xl border border-mist px-3 py-2.5 text-sm outline-none focus:border-voltage"
          aria-label="Filter by service category"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => updateParam("status", e.target.value)}
          className="rounded-xl border border-mist px-3 py-2.5 text-sm outline-none focus:border-voltage"
          aria-label="Filter by availability"
        >
          {STATUSES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>

      {/* results */}
      <div className="mt-8">
        {status === "loading" && <Loader label="Searching service centres…" />}

        {status === "error" && (
          <ErrorState
            message="We couldn't load service centres. Please check your connection and try again."
            onRetry={() => setStatus("loading") || window.location.reload()}
          />
        )}

        {status === "success" && centres.length === 0 && (
          <EmptyState
            title="No service centres match your search"
            message="Try a different city, area name, or clear your filters to see everything nearby."
            action={
              <button
                onClick={() => setSearchParams({})}
                className="mt-2 rounded-full bg-voltage px-4 py-2 text-sm font-semibold text-circuit-navy"
              >
                Clear filters
              </button>
            }
          />
        )}

        {status === "success" && centres.length > 0 && (
          <>
            <p className="mb-4 text-sm text-ink-soft">{centres.length} centres found</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {centres.map((centre) => (
                <ServiceCentreCard key={centre.id} centre={centre} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
