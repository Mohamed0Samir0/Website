import { useMemo, useState } from "react";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { rpc } from "../lib/supabase";

type StepKey = "goal" | "stage" | "timing";

interface Option {
  value: string;
  label: string;
  hint: string;
}

interface Step {
  key: StepKey;
  eyebrow: string;
  title: string;
  options: Option[];
}

const steps: Step[] = [
  {
    key: "goal",
    eyebrow: "Step 1 of 3",
    title: "What do you need help with?",
    options: [
      { value: "family", label: "Family petition", hint: "Spouse, parent, child or fiancé(e)" },
      { value: "removal", label: "Removal defense", hint: "Court date, detention or deportation" },
      { value: "work", label: "Work visa", hint: "H-1B, PERM, O-1 or investor visa" },
      { value: "humanitarian", label: "DACA or asylum", hint: "Humanitarian relief and protection" },
      { value: "citizenship", label: "Citizenship", hint: "Naturalization or green card renewal" },
    ],
  },
  {
    key: "stage",
    eyebrow: "Step 2 of 3",
    title: "Where are you in the process?",
    options: [
      { value: "starting", label: "Just starting", hint: "No paperwork filed yet" },
      { value: "deadline", label: "A deadline is coming", hint: "A filing window or hearing date" },
      { value: "notice", label: "I received a notice", hint: "RFE, NTA or a court notice" },
      { value: "renewal", label: "Renewal or extension", hint: "An existing case needs attention" },
    ],
  },
  {
    key: "timing",
    eyebrow: "Step 3 of 3",
    title: "How soon do you need to speak with an attorney?",
    options: [
      { value: "week", label: "This week", hint: "Time-sensitive" },
      { value: "month", label: "This month", hint: "Planning ahead" },
      { value: "exploring", label: "Just exploring", hint: "Gathering information" },
    ],
  },
];

const slots = [
  { value: "tue-1030", label: "Tue, Dec 15", time: "10:30 AM" },
  { value: "wed-1400", label: "Wed, Dec 16", time: "2:00 PM" },
  { value: "thu-1630", label: "Thu, Dec 17", time: "4:30 PM" },
];

const recommendations: Record<string, { title: string; duration: string; reason: string }> = {
  removal: {
    title: "Urgent removal-defense consultation",
    duration: "30 minutes",
    reason: "Court dates and detention move fast. This consultation reviews the notice, the deadlines and the next filing before anything else.",
  },
  family: {
    title: "Family petition consultation",
    duration: "45 minutes",
    reason: "A family case depends on the relationship, the priority date and any prior filings. The consultation maps the path before the paperwork starts.",
  },
  work: {
    title: "Employment visa consultation",
    duration: "45 minutes",
    reason: "Work visas depend on the employer, the role and the timeline. The consultation identifies the category that fits and what the employer must provide.",
  },
  humanitarian: {
    title: "Humanitarian relief consultation",
    duration: "45 minutes",
    reason: "DACA, asylum and TPS cases turn on dates and evidence. The consultation reviews eligibility and the filing window in one sitting.",
  },
  citizenship: {
    title: "Naturalization review",
    duration: "30 minutes",
    reason: "A citizenship review checks residency, travel history and any prior issues before the application is filed.",
  },
};

export default function CasePathFinder() {
  useSeo({
    title: "Immigration consultation intake — live demo | M.Heax",
    description:
      "A three-question pre-screening intake that routes a visitor to the right consultation and a named slot, instead of a generic contact form.",
    path: "/live/immigration-case-path",
  });

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [reference, setReference] = useState<string | null>(null);

  const current = steps[step];
  const progress = Math.round((step / steps.length) * 100);
  const recommendation = useMemo(
    () => recommendations[answers.goal] || recommendations.family,
    [answers.goal],
  );
  const selectedSlot = slots.find((item) => item.value === slot);

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.key]: value }));
    if (step < steps.length - 1) {
      setStep((value) => value + 1);
    } else {
      setStep(steps.length);
    }
  };

  const back = () => {
    if (step === 0) return;
    setStep((value) => Math.max(0, value - 1));
  };

  const restart = () => {
    setStep(0);
    setAnswers({});
    setSlot("");
    setStatus("idle");
    setError("");
    setReference(null);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    try {
      const result = await rpc<{ ok: boolean; reference?: string; slot?: string; error?: string }>(
        "submit_demo_intake",
        {
          p_demo: "immigration-en",
          p_goal: answers.goal ?? null,
          p_location: answers.stage ?? null,
          p_name: name,
          p_email: email,
          p_phone: phone,
          p_slot: selectedSlot ? `${selectedSlot.label} at ${selectedSlot.time}` : null,
          p_source_path: "/live/immigration-case-path",
          p_user_agent: typeof navigator === "undefined" ? null : navigator.userAgent,
        }
      );

      if (!result?.ok) throw new Error(result?.error || "submit_failed");
      setReference(result.reference ?? null);
      setStatus("sent");
    } catch {
      setStatus("error");
      setError("That didn't go through. Please try again, or email Samir@mheax.com.");
    }
  };

  return (
    <div className="pb-28 pt-32 md:pt-40">
      <Container>
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              Live demo · Immigration page
            </p>
            <p className="mt-2 text-sm text-[var(--color-paper-dim)]">
              This is the page I build. Three easy questions, then a real time for the call.
            </p>
          </div>
          <Button to="/for-immigration-law" variant="ghost">
            ← Back to the offer
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="animate-fade-up">
            <h1 className="max-w-xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl">
              A ready client should not have to call to find out if you can help.
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-[var(--color-paper-dim)]">
              This is the intake page I build for immigration firms. Three questions route the
              visitor to the right consultation, then a real slot — not a generic contact form.
            </p>

            <div className="mt-10 space-y-4 border-t border-[var(--color-line)] pt-8">
              {[
                ["Routing", "The answer changes the consultation, not just the email."],
                ["A real next step", "A named slot beats “we will get back to you”."],
                ["Mobile-first", "Most searches happen on a phone, after hours."],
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
              This is a product demo for M.Heax, not a law firm. Nothing here is legal advice, and
              no case outcome is promised.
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
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-paper-dim)]">
                  Consultation intake
                </p>
              </div>

              <div className="h-1 w-full bg-[var(--color-line)]">
                <div
                  className="h-full bg-[var(--color-gold)] transition-all duration-500"
                  style={{ width: `${step >= steps.length ? 100 : progress}%` }}
                />
              </div>

              <div className="p-6 md:p-8">
                {step < steps.length ? (
                  <div key={current.key} className="animate-fade-up">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                      {current.eyebrow}
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-medium text-[var(--color-paper)] md:text-3xl">
                      {current.title}
                    </h2>
                    <div className="mt-6 flex flex-col gap-2">
                      {current.options.map((option) => {
                        const active = answers[current.key] === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => choose(option.value)}
                            className={`group flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                              active
                                ? "border-[var(--color-gold)] bg-[rgba(200,152,63,0.08)]"
                                : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60 hover:bg-white/[0.02]"
                            }`}
                          >
                            <span>
                              <span className="block text-sm font-medium text-[var(--color-paper)]">
                                {option.label}
                              </span>
                              <span className="mt-0.5 block text-xs text-[var(--color-paper-dim)]">
                                {option.hint}
                              </span>
                            </span>
                            <span
                              className={`text-[var(--color-gold)] transition-transform duration-200 ${
                                active ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-40 group-hover:translate-x-0 group-hover:opacity-100"
                              }`}
                            >
                              →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {step > 0 && (
                      <button
                        type="button"
                        onClick={back}
                        className="mt-5 text-xs text-[var(--color-paper-dim)] hover:text-[var(--color-paper)]"
                      >
                        ← Back
                      </button>
                    )}
                  </div>
                ) : status === "sent" ? (
                  <div className="animate-fade-up text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-gold)] text-2xl text-[var(--color-gold)]">
                      ✓
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-medium text-[var(--color-paper)]">
                      Request received.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                      A real firm would confirm{" "}
                      <span className="text-[var(--color-paper)]">
                        {selectedSlot ? `${selectedSlot.label} at ${selectedSlot.time}` : "the next available slot"}
                      </span>{" "}
                      by email within one business day.
                    </p>
                    {reference && (
                      <p className="mt-3 text-xs text-[var(--color-paper-dim)]">
                        Demo only — saved to a demo inbox as{" "}
                        <span className="font-mono tracking-wider text-[var(--color-gold)]">{reference}</span>.
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={restart}
                      className="mt-6 text-sm text-[var(--color-gold)] hover:text-[var(--color-gold-soft)]"
                    >
                      Run the demo again
                    </button>
                  </div>
                ) : (
                  <div className="animate-fade-up">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                      Recommended
                    </p>
                    <h2 className="mt-3 font-display text-2xl font-medium text-[var(--color-paper)]">
                      {recommendation.title}
                    </h2>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[var(--color-gold)]/80">
                      {recommendation.duration}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                      {recommendation.reason}
                    </p>

                    <form onSubmit={submit} className="mt-6">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
                        Pick a slot
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                        {slots.map((item) => (
                          <button
                            key={item.value}
                            type="button"
                            onClick={() => setSlot(item.value)}
                            className={`rounded-lg border px-3 py-3 text-left transition-colors ${
                              slot === item.value
                                ? "border-[var(--color-gold)] bg-[rgba(200,152,63,0.08)]"
                                : "border-[var(--color-line)] hover:border-[var(--color-gold)]/60"
                            }`}
                          >
                            <span className="block text-[11px] text-[var(--color-paper-dim)]">{item.label}</span>
                            <span className="mt-0.5 block text-sm font-medium text-[var(--color-paper)]">{item.time}</span>
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          required
                          placeholder="Full name"
                          aria-label="Full name"
                          className="rounded-lg border border-[var(--color-line)] bg-transparent px-3 py-2.5 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)] focus:border-[var(--color-gold)]"
                        />
                        <input
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          required
                          type="email"
                          placeholder="Email"
                          aria-label="Email"
                          className="rounded-lg border border-[var(--color-line)] bg-transparent px-3 py-2.5 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)] focus:border-[var(--color-gold)]"
                        />
                      </div>
                      <input
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="Phone (optional)"
                        aria-label="Phone"
                        className="mt-3 w-full rounded-lg border border-[var(--color-line)] bg-transparent px-3 py-2.5 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)] focus:border-[var(--color-gold)]"
                      />
                      <div className="hidden" aria-hidden="true">
                        <label>
                          Company website
                          <input
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(event) => setHoneypot(event.target.value)}
                          />
                        </label>
                      </div>

                      {status === "error" && (
                        <p className="mt-3 text-xs text-red-400" role="alert">
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={!slot || status === "sending"}
                        className="mt-5 w-full rounded-full bg-[var(--color-gold)] px-5 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold-soft)] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {status === "sending" ? "Sending…" : "Request this consultation"}
                      </button>
                      <p className="mt-3 text-center text-[10px] leading-relaxed text-[var(--color-paper-dim)]">
                        Demo only. No legal advice, no case outcome promised.
                      </p>
                    </form>

                    <button
                      type="button"
                      onClick={restart}
                      className="mt-4 text-xs text-[var(--color-paper-dim)] hover:text-[var(--color-paper)]"
                    >
                      Start over
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
