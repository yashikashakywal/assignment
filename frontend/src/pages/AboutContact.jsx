import { useState } from "react";

export default function AboutContact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const e2 = {};
    if (!form.name.trim()) e2.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e2.email = "Enter a valid email.";
    if (!form.message.trim() || form.message.trim().length < 10)
      e2.message = "Message should be at least 10 characters.";
    setErrors(e2);
    if (Object.keys(e2).length === 0) {
      // No backend endpoint specified for contact in the brief — simulate submission.
      setSent(true);
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <section>
        <h1 className="font-display text-3xl font-semibold text-ink">About EV Mitra</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          EV Mitra was built on a simple observation: as more people switch to electric vehicles,
          finding a mechanic who actually understands EVs is still harder than it should be. We
          verify service centres, publish real ratings, and let you book a slot online — so you
          spend less time searching and more time driving.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <Stat label="Verified centres" value="4+" />
          <Stat label="Cities covered" value="1" />
          <Stat label="Avg. booking time" value="< 2 min" />
        </div>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-xl font-semibold text-ink">Get in touch</h2>
          <p className="mt-2 text-sm text-ink-soft">
            Questions, partnership requests, or found an issue with a listed centre? Send us a
            message and we'll get back within one business day.
          </p>
          <div className="mt-6 space-y-2 font-mono text-sm text-ink-soft">
            <p>support@evmitra.in</p>
            <p>+91 80000 12345</p>
            <p>Bengaluru, Karnataka, India</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-2xl border border-mist bg-white p-6">
          {sent && (
            <p className="rounded-xl bg-voltage/10 px-4 py-3 text-sm text-voltage-dark">
              Thanks — your message has been sent.
            </p>
          )}
          <Field label="Name" error={errors.name}>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
              className={inputClasses(errors.name)}
            />
          </Field>
          <Field label="Email" error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              className={inputClasses(errors.email)}
            />
          </Field>
          <Field label="Message" error={errors.message}>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className={inputClasses(errors.message)}
            />
          </Field>
          <button
            type="submit"
            className="w-full rounded-full bg-voltage px-6 py-3 text-sm font-semibold text-circuit-navy hover:bg-voltage-dark hover:text-porcelain transition-colors"
          >
            Send message
          </button>
        </form>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-mist bg-white p-5">
      <p className="font-display text-2xl font-semibold text-voltage-dark">{value}</p>
      <p className="mt-1 text-sm text-ink-soft">{label}</p>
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
