import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { CATEGORIES } from "../data/categories";
import ServiceCentreCard from "../components/ServiceCentreCard";
import { Loader, ErrorState } from "../components/States";

const STEPS = [
  { label: "Search", text: "Tell us your city and the service your EV needs." },
  { label: "Compare", text: "Browse verified centres by rating, distance and services." },
  { label: "Book", text: "Pick a date and time — no calls, no waiting rooms." },
  { label: "Charge on", text: "Get a confirmation and head to the centre." },
];

export default function Home() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [trusted, setTrusted] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    let active = true;
    api
      .getServiceCentres({ city: "Bengaluru" })
      .then((res) => {
        if (!active) return;
        const top = [...res.data].sort((a, b) => b.rating - a.rating).slice(0, 3);
        setTrusted(top);
        setStatus("success");
      })
      .catch(() => active && setStatus("error"));
    return () => {
      active = false;
    };
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    navigate(query ? `/service-centres?q=${encodeURIComponent(query)}` : "/service-centres");
  }

  return (
    <div>
      {/* HERO */}
      <section className="bg-circuit-navy text-porcelain">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <p className="mb-4 inline-block rounded-full border border-voltage/40 bg-voltage/10 px-3 py-1 font-mono text-xs text-voltage">
            4 verified centres · Bengaluru
          </p>
          <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
            Your EV deserves a mechanic who actually knows EVs.
          </h1>
          <p className="mt-4 max-w-xl text-porcelain/70">
            EV Mitra connects you to trusted, rated service centres near you — compare pricing,
            check availability, and book a slot in minutes.
          </p>

          <form
            onSubmit={handleSearch}
            className="mt-8 flex max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg sm:flex-row"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by city, area or centre name"
              className="flex-1 rounded-xl px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-soft/60"
              aria-label="Search service centres"
            />
            <button
              type="submit"
              className="rounded-xl bg-voltage px-6 py-3 text-sm font-semibold text-circuit-navy hover:bg-voltage-dark transition-colors"
            >
              Find centres
            </button>
          </form>

          <div className="mt-8 h-[2px] w-40 bg-charge-route" aria-hidden="true" />
        </div>
      </section>

      {/* SERVICE CATEGORIES */}
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-2xl font-semibold text-ink">What do you need help with?</h2>
        <p className="mt-1 text-ink-soft">Pick a service category to see centres that offer it.</p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/service-centres?category=${cat.id}`}
              className="flex flex-col items-center gap-2 rounded-2xl border border-mist bg-white p-5 text-center transition-shadow hover:shadow-md"
            >
              <span className="text-2xl" aria-hidden="true">{cat.icon}</span>
              <span className="text-sm font-medium text-ink">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* TRUSTED CENTRES */}
      <section className="bg-mist/50 py-14">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Highest-rated near you</h2>
              <p className="mt-1 text-ink-soft">Verified centres, ranked by real customer ratings.</p>
            </div>
            <Link to="/service-centres" className="hidden text-sm font-semibold text-voltage-dark sm:block">
              View all →
            </Link>
          </div>

          {status === "loading" && <Loader label="Finding trusted centres…" />}
          {status === "error" && (
            <ErrorState
              message="We couldn't load service centres right now."
              onRetry={() => window.location.reload()}
            />
          )}
          {status === "success" && (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {trusted.map((centre) => (
                <ServiceCentreCard key={centre.id} centre={centre} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-semibold text-ink">How EV Mitra works</h2>
        <div className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-5 hidden h-[2px] bg-charge-route lg:block" aria-hidden="true" />
          {STEPS.map((step, i) => (
            <div key={step.label} className="relative flex flex-col gap-3">
              <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-circuit-navy font-mono text-sm font-semibold text-voltage">
                {i + 1}
              </div>
              <h3 className="font-display text-base font-semibold text-ink">{step.label}</h3>
              <p className="text-sm text-ink-soft">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-circuit-navy px-8 py-10 text-porcelain sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Ready to book your next service?</h2>
            <p className="mt-1 text-porcelain/70">It takes less than two minutes.</p>
          </div>
          <Link
            to="/service-centres"
            className="whitespace-nowrap rounded-full bg-voltage px-6 py-3 text-sm font-semibold text-circuit-navy hover:bg-voltage-dark hover:text-porcelain transition-colors"
          >
            Browse service centres
          </Link>
        </div>
      </section>
    </div>
  );
}
