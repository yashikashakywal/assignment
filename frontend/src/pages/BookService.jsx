import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import { Loader, ErrorState } from "../components/States";

const TIME_SLOTS = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM", "6:30 PM"];

const EMPTY_FORM = {
  customerName: "",
  phone: "",
  email: "",
  vehicleModel: "",
  serviceId: "",
  preferredDate: "",
  preferredTime: "",
  notes: "",
};

export default function BookService() {
  const { centreId } = useParams();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get("service") || "";

  const [centre, setCentre] = useState(null);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [form, setForm] = useState({ ...EMPTY_FORM, serviceId: preselectedService });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle"); // idle | submitting | success | error
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    api
      .getServiceCentre(centreId)
      .then((res) => {
        setCentre(res.data);
        setLoadStatus("success");
      })
      .catch(() => setLoadStatus("error"));
  }, [centreId]);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validateClientSide() {
    const e = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2)
      e.customerName = "Enter your full name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim()))
      e.phone = "Enter a valid 10-digit mobile number.";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      e.email = "Enter a valid email address.";
    if (!form.vehicleModel.trim() || form.vehicleModel.trim().length < 2)
      e.vehicleModel = "Enter your vehicle model.";
    if (!form.serviceId) e.serviceId = "Select a service.";
    if (!form.preferredDate) e.preferredDate = "Select a preferred date.";
    else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(form.preferredDate) < today) e.preferredDate = "Date must be today or later.";
    }
    if (!form.preferredTime) e.preferredTime = "Select a time slot.";
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const clientErrors = validateClientSide();
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitStatus("submitting");
    try {
      const res = await api.createBooking({ ...form, serviceCentreId: centreId });
      setConfirmation(res.data);
      setSubmitStatus("success");
    } catch (err) {
      if (err?.errors) {
        setErrors(err.errors);
        setSubmitStatus("idle");
      } else {
        setSubmitStatus("error");
      }
    }
  }

  if (loadStatus === "loading") return <Loader label="Loading booking form…" />;
  if (loadStatus === "error" || !centre) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16">
        <ErrorState message="Couldn't load this service centre." onRetry={() => window.location.reload()} />
      </div>
    );
  }

  // --- Confirmation state ---
  if (submitStatus === "success" && confirmation) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-voltage/15 text-2xl">
          ✅
        </div>
        <h1 className="font-display text-2xl font-semibold text-ink">Booking confirmed</h1>
        <p className="mt-2 text-ink-soft">
          We've sent your request to <strong>{confirmation.serviceCentreName}</strong>. Reference ID
          below — keep it handy.
        </p>
        <div className="mt-6 space-y-2 rounded-2xl border border-mist bg-white p-5 text-left text-sm">
          <Row label="Reference ID" value={confirmation.id} mono />
          <Row label="Service" value={confirmation.serviceName} />
          <Row label="Vehicle" value={confirmation.vehicleModel} />
          <Row label="Date & time" value={`${confirmation.preferredDate} · ${confirmation.preferredTime}`} />
          <Row label="Status" value="Pending confirmation" />
        </div>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/service-centres" className="rounded-full border border-circuit-navy px-5 py-2.5 text-sm font-semibold text-circuit-navy">
            Browse more centres
          </Link>
          <Link to="/" className="rounded-full bg-voltage px-5 py-2.5 text-sm font-semibold text-circuit-navy">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <Link to={`/service-centres/${centreId}`} className="text-sm font-semibold text-voltage-dark">
        ← Back to {centre.name}
      </Link>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Book a service</h1>
      <p className="mt-1 text-ink-soft">at {centre.name}, {centre.area}</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <Field label="Full name" error={errors.customerName}>
          <input
            type="text"
            value={form.customerName}
            onChange={(e) => update("customerName", e.target.value)}
            className={inputClasses(errors.customerName)}
            placeholder="Aman Verma"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Mobile number" error={errors.phone}>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              className={inputClasses(errors.phone)}
              placeholder="98765 43210"
            />
          </Field>
          <Field label="Email (optional)" error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClasses(errors.email)}
              placeholder="you@example.com"
            />
          </Field>
        </div>

        <Field label="Vehicle model" error={errors.vehicleModel}>
          <input
            type="text"
            value={form.vehicleModel}
            onChange={(e) => update("vehicleModel", e.target.value)}
            className={inputClasses(errors.vehicleModel)}
            placeholder="Tata Nexon EV"
          />
        </Field>

        <Field label="Service" error={errors.serviceId}>
          <select
            value={form.serviceId}
            onChange={(e) => update("serviceId", e.target.value)}
            className={inputClasses(errors.serviceId)}
          >
            <option value="">Select a service</option>
            {centre.services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} · {s.price === 0 ? "Free" : `₹${s.price}`}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Preferred date" error={errors.preferredDate}>
            <input
              type="date"
              value={form.preferredDate}
              min={new Date().toISOString().slice(0, 10)}
              onChange={(e) => update("preferredDate", e.target.value)}
              className={inputClasses(errors.preferredDate)}
            />
          </Field>
          <Field label="Preferred time" error={errors.preferredTime}>
            <select
              value={form.preferredTime}
              onChange={(e) => update("preferredTime", e.target.value)}
              className={inputClasses(errors.preferredTime)}
            >
              <option value="">Select a slot</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Notes (optional)">
          <textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            rows={3}
            className={inputClasses()}
            placeholder="Anything the centre should know beforehand?"
          />
        </Field>

        {submitStatus === "error" && (
          <p className="rounded-xl bg-coral/10 px-4 py-3 text-sm text-coral">
            We couldn't submit your booking. Please try again in a moment.
          </p>
        )}

        <button
          type="submit"
          disabled={submitStatus === "submitting"}
          className="w-full rounded-full bg-voltage px-6 py-3 text-sm font-semibold text-circuit-navy hover:bg-voltage-dark hover:text-porcelain transition-colors disabled:opacity-60"
        >
          {submitStatus === "submitting" ? "Submitting…" : "Confirm booking"}
        </button>
      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-coral">{error}</span>}
    </label>
  );
}

function inputClasses(error) {
  return `w-full rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors ${
    error ? "border-coral focus:border-coral" : "border-mist focus:border-voltage"
  }`;
}

function Row({ label, value, mono }) {
  return (
    <div className="flex items-center justify-between border-b border-mist py-1.5 last:border-0">
      <span className="text-ink-soft">{label}</span>
      <span className={`font-medium text-ink ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}
