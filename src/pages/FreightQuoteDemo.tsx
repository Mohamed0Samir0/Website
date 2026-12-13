import { useMemo, useState } from "react";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { newIdempotencyKey, submitIntake } from "../lib/intake";

type Mode = "FCL" | "LCL" | "AIR" | "ROAD";

interface FormState {
  mode: Mode | "";
  origin: string;
  destination: string;
  commodity: string;
  hsCode: string;
  weight: string;
  volume: string;
  incoterm: string;
  readyDate: string;
  dg: boolean;
  temp: boolean;
  insurance: boolean;
  company: string;
  name: string;
  email: string;
  phone: string;
}

const empty: FormState = {
  mode: "",
  origin: "",
  destination: "",
  commodity: "",
  hsCode: "",
  weight: "",
  volume: "",
  incoterm: "FOB",
  readyDate: "",
  dg: false,
  temp: false,
  insurance: false,
  company: "",
  name: "",
  email: "",
  phone: "",
};

const modes: { value: Mode; label: string; hint: string; code: string }[] = [
  { value: "FCL", label: "Ocean FCL", hint: "Full container", code: "SEA" },
  { value: "LCL", label: "Ocean LCL", hint: "Shared container", code: "SEA" },
  { value: "AIR", label: "Air freight", hint: "Time-critical", code: "AIR" },
  { value: "ROAD", label: "Road", hint: "Regional / drayage", code: "ROA" },
];

const transit: Record<Mode, string> = {
  FCL: "18–24 days",
  LCL: "21–28 days",
  AIR: "3–5 days",
  ROAD: "2–6 days",
};

const incoterms = ["EXW", "FCA", "FOB", "CFR", "CIF", "CPT", "CIP", "DAP", "DDP"];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
        {label}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-[var(--color-line)] bg-transparent px-3 py-2.5 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)]/60 focus:border-[var(--color-gold)]";

function reference() {
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MHX-${new Date().getFullYear()}-${suffix}`;
}

export default function FreightQuoteDemo() {
  useSeo({
    title: "Freight quote flow — live demo | M.Heax",
    description:
      "Mode, route, weight, commodity and Incoterm — a quote request that ends in a reference number the shipper can track.",
    path: "/live/freight-quote",
    image: "https://www.mheax.com/images/work/freight-quote.jpg",
  });

  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(empty);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState(newIdempotencyKey);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const stepValid = useMemo(() => {
    if (step === 0) return Boolean(form.mode && form.origin.trim() && form.destination.trim());
    if (step === 1)
      return Boolean(form.commodity.trim() && form.weight.trim() && form.readyDate && form.incoterm);
    if (step === 2) return Boolean(form.company.trim() && form.name.trim() && form.email.trim());
    return true;
  }, [step, form]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!stepValid || status === "sending") return;

    if (step < 2) {
      setStep((value) => value + 1);
      return;
    }

    setStatus("sending");
    setError("");
    const refNumber = reference();

    try {
      const result = await submitIntake({
        name: form.name,
        email: form.email,
        phone: form.phone,
        company: form.company,
        message: [
          "Live demo — freight quote page",
          `Ref: ${refNumber}`,
          `Mode: ${form.mode}`,
          `Route: ${form.origin} -> ${form.destination}`,
          `Commodity: ${form.commodity}`,
          `HS code: ${form.hsCode || "not provided"}`,
          `Weight: ${form.weight} kg`,
          `Volume: ${form.volume || "not provided"} cbm`,
          `Incoterm: ${form.incoterm}`,
          `Ready date: ${form.readyDate}`,
          `DG: ${form.dg ? "yes" : "no"}`,
          `Temperature controlled: ${form.temp ? "yes" : "no"}`,
          `Insurance: ${form.insurance ? "yes" : "no"}`,
        ].join(" | "),
        source: "live-freight-quote-demo",
        pageUrl: typeof window === "undefined" ? null : window.location.href,
        honeypot,
        idempotencyKey,
      });
      if (!result.ok) throw new Error(result.message || result.status);
      setRef(refNumber);
      setStatus("sent");
      setIdempotencyKey(newIdempotencyKey());
    } catch {
      setStatus("error");
      setError("That didn't go through. Please try again, or email Samir@mheax.com.");
    }
  };

  const restart = () => {
    setForm(empty);
    setStep(0);
    setStatus("idle");
    setError("");
    setRef("");
  };

  return (
    <div className="pb-28 pt-32 md:pt-40">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              Live demo · Freight quote page
            </p>
            <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
              A working demo of the quote page I build for forwarders.
            </p>
          </div>
          <Button to="/" variant="ghost">
            ← Back to M.Heax
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="animate-fade-up">
            <h1 className="max-w-xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl">
              A shipper should not have to email you to get a rate.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[var(--color-paper-dim)]">
              This is the quote page I build for freight forwarders and customs brokers. Mode,
              route, cargo, Incoterm, HS code — then a reference number, not a generic contact form.
            </p>

            <div className="mt-10 space-y-4 border-t border-[var(--color-line)] pt-8">
              {[
                ["Structured intake", "Origin, destination, Incoterm and HS code in one flow."],
                ["A reference number", "The shipper gets a real reference, not “we will reply”."],
                ["Built for ops", "DG, temperature and insurance are fields, not footnotes."],
              ].map(([title, body]) => (
                <div key={title} className="flex gap-4">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
                  <div>
                    <p className="text-sm font-medium text-[var(--color-paper)]">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-paper-dim)]">{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-10 max-w-md text-xs leading-relaxed text-[var(--color-paper-dim)]">
              Demo only. Not a real forwarder, no binding rate, no customs advice. Built by M.Heax.
            </p>
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_top,rgba(200,152,63,0.14),transparent_60%)]" />
            <div className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-[var(--color-line)] px-5 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3f3a33]" />
                  <span className="h-2 w-2 rounded-full bg-[#3f3a33]" />
                  <span className="h-2 w-2 rounded-full bg-[#3f3a33]" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                  Rate request
                </p>
              </div>

              <div className="h-1 w-full bg-[var(--color-line)]">
                <div
                  className="h-full bg-[var(--color-gold)] transition-all duration-500"
                  style={{ width: `${status === "sent" ? 100 : (step / 3) * 100}%` }}
                />
              </div>

              <div className="p-6 md:p-8">
                {status === "sent" ? (
                  <div className="animate-fade-up">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                      Request received
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-medium text-[var(--color-paper)]">
                      Reference {ref}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                      A forwarder would reply within one business day with a rate and a cut-off.
                      This demo stores the request in M.Heax, not a carrier system.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--color-line)] pt-6 text-sm">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                          Mode
                        </p>
                        <p className="mt-1 text-[var(--color-paper)]">{form.mode || "—"}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                          Incoterm
                        </p>
                        <p className="mt-1 text-[var(--color-paper)]">{form.incoterm}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                          Route
                        </p>
                        <p className="mt-1 text-[var(--color-paper)]">
                          {form.origin || "—"} → {form.destination || "—"}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                          Ready
                        </p>
                        <p className="mt-1 text-[var(--color-paper)]">{form.readyDate || "—"}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={restart}
                      className="mt-7 text-sm text-[var(--color-gold)] hover:text-[var(--color-gold-soft)]"
                    >
                      Run the demo again
                    </button>
                  </div>
                ) : (
                  <form onSubmit={submit}>
                    {step === 0 && (
                      <div key="step-0" className="animate-fade-up">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                          Step 1 of 3
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-paper)]">
                          Mode and route
                        </h2>

                        <div className="mt-5 grid grid-cols-2 gap-2">
                          {modes.map((item) => (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => set("mode", item.value)}
                              className={`rounded-xl border px-3 py-3 text-left transition-colors ${
                                form.mode === item.value
                                  ? "border-[var(--color-gold)] bg-[rgba(200,152,63,0.08)]"
                                  : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60"
                              }`}
                            >
                              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--color-gold)]">
                                {item.code}
                              </span>
                              <span className="mt-1 block text-sm font-medium text-[var(--color-paper)]">
                                {item.label}
                              </span>
                              <span className="mt-0.5 block text-[11px] text-[var(--color-paper-dim)]">
                                {item.hint}
                              </span>
                            </button>
                          ))}
                        </div>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <Field label="Origin (port / airport)">
                            <input
                              className={inputClass}
                              value={form.origin}
                              onChange={(event) => set("origin", event.target.value)}
                              placeholder="NLRTM"
                            />
                          </Field>
                          <Field label="Destination (port / airport)">
                            <input
                              className={inputClass}
                              value={form.destination}
                              onChange={(event) => set("destination", event.target.value)}
                              placeholder="USNYC"
                            />
                          </Field>
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div key="step-1" className="animate-fade-up">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                          Step 2 of 3
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-paper)]">
                          Cargo and terms
                        </h2>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <Field label="Commodity">
                            <input
                              className={inputClass}
                              value={form.commodity}
                              onChange={(event) => set("commodity", event.target.value)}
                              placeholder="Coffee, machinery, textiles…"
                            />
                          </Field>
                          <Field label="HS code (optional)">
                            <input
                              className={inputClass}
                              value={form.hsCode}
                              onChange={(event) => set("hsCode", event.target.value)}
                              placeholder="0901.21"
                            />
                          </Field>
                          <Field label="Gross weight (kg)">
                            <input
                              className={inputClass}
                              value={form.weight}
                              onChange={(event) => set("weight", event.target.value)}
                              placeholder="12,500"
                              inputMode="numeric"
                            />
                          </Field>
                          <Field label="Volume (cbm, optional)">
                            <input
                              className={inputClass}
                              value={form.volume}
                              onChange={(event) => set("volume", event.target.value)}
                              placeholder="28"
                              inputMode="decimal"
                            />
                          </Field>
                          <Field label="Incoterm">
                            <select
                              className={inputClass}
                              value={form.incoterm}
                              onChange={(event) => set("incoterm", event.target.value)}
                            >
                              {incoterms.map((item) => (
                                <option key={item} value={item} className="bg-[var(--color-ink)]">
                                  {item}
                                </option>
                              ))}
                            </select>
                          </Field>
                          <Field label="Cargo ready date">
                            <input
                              type="date"
                              className={inputClass}
                              value={form.readyDate}
                              onChange={(event) => set("readyDate", event.target.value)}
                            />
                          </Field>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-4">
                          {[
                            ["dg", "Dangerous goods"],
                            ["temp", "Temperature controlled"],
                            ["insurance", "Insurance"],
                          ].map(([key, label]) => (
                            <label key={key} className="flex items-center gap-2 text-xs text-[var(--color-paper-dim)]">
                              <input
                                type="checkbox"
                                checked={Boolean(form[key as keyof FormState])}
                                onChange={(event) =>
                                  set(key as "dg" | "temp" | "insurance", event.target.checked)
                                }
                                className="h-3.5 w-3.5 accent-[var(--color-gold)]"
                              />
                              {label}
                            </label>
                          ))}
                        </div>

                        <p className="mt-4 text-[11px] text-[var(--color-paper-dim)]">
                          Indicative transit for {form.mode || "this mode"}:{" "}
                          <span className="text-[var(--color-paper)]">
                            {form.mode ? transit[form.mode] : "—"}
                          </span>
                          . Not a binding quote.
                        </p>
                      </div>
                    )}

                    {step === 2 && (
                      <div key="step-2" className="animate-fade-up">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                          Step 3 of 3
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-medium text-[var(--color-paper)]">
                          Where should the rate go?
                        </h2>

                        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <Field label="Company">
                            <input
                              className={inputClass}
                              value={form.company}
                              onChange={(event) => set("company", event.target.value)}
                              placeholder="Shipper / consignee"
                            />
                          </Field>
                          <Field label="Your name">
                            <input
                              className={inputClass}
                              value={form.name}
                              onChange={(event) => set("name", event.target.value)}
                              placeholder="Full name"
                            />
                          </Field>
                          <Field label="Email">
                            <input
                              type="email"
                              className={inputClass}
                              value={form.email}
                              onChange={(event) => set("email", event.target.value)}
                              placeholder="you@company.com"
                            />
                          </Field>
                          <Field label="Phone (optional)">
                            <input
                              className={inputClass}
                              value={form.phone}
                              onChange={(event) => set("phone", event.target.value)}
                              placeholder="+31 …"
                            />
                          </Field>
                        </div>
                        <div className="hidden" aria-hidden="true">
                          <label>
                            Website
                            <input
                              tabIndex={-1}
                              autoComplete="off"
                              value={honeypot}
                              onChange={(event) => setHoneypot(event.target.value)}
                            />
                          </label>
                        </div>
                      </div>
                    )}

                    {status === "error" && (
                      <p className="mt-4 text-xs text-red-400" role="alert">
                        {error}
                      </p>
                    )}

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setStep((value) => Math.max(0, value - 1))}
                        disabled={step === 0}
                        className="text-xs text-[var(--color-paper-dim)] transition-colors hover:text-[var(--color-paper)] disabled:opacity-30"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={!stepValid || status === "sending"}
                        className="rounded-full bg-[var(--color-gold)] px-5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold-soft)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {status === "sending"
                          ? "Sending…"
                          : step === 2
                            ? "Request the rate"
                            : "Continue"}
                      </button>
                    </div>
                    <p className="mt-3 text-center text-[10px] leading-relaxed text-[var(--color-paper-dim)]">
                      Demo only. No binding rate, no customs advice.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
