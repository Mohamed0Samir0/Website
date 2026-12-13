import { useState } from "react";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { newIdempotencyKey, submitIntake } from "../lib/intake";

const leaks = [
  {
    title: "The phone is the only door",
    body: "A ready client searches at 9pm, calls once, and reaches voicemail. By morning they have spoken to two other firms.",
  },
  {
    title: "The form asks for too much",
    body: "Eight fields before a callback is a test, not an intake. Most people leave before the third one.",
  },
  {
    title: "The answer has no next step",
    body: "The page explains the process, then stops. A visitor who is ready to act has nothing to click.",
  },
];

const included = [
  "One page, written around one action: a booked consultation",
  "A 3-question intake that routes the visitor to the right consultation",
  "Calendar / booking link, or a request form with named slots",
  "Conversion copy — research, positioning, headlines, CTA",
  "Mobile-first build, fast on a real phone",
  "Bonus: Google Business Profile cleanup",
  "Bonus: 3 months of copy updates",
  "30-day conversion review after launch",
];

const process = [
  {
    number: "01",
    title: "Teardown",
    body: "I read your current intake path and show you where a ready client hesitates. Free, before anything starts.",
  },
  {
    number: "02",
    title: "Copy + structure",
    body: "The questions, the routing, the consultation types and the page copy. You approve the flow before the build.",
  },
  {
    number: "03",
    title: "Build",
    body: "Design, build and connect the booking step. Staging link from day one, reviewed on a real phone.",
  },
  {
    number: "04",
    title: "Launch",
    body: "Live within 14 days of kickoff. Analytics, handover, and a 30-day review of the form.",
  },
];

const faqs = [
  {
    q: "Is this legal advice or a case management system?",
    a: "No. It is an intake and booking page. It does not give legal advice, score cases, or promise an outcome. Your firm reviews every question and every word before launch.",
  },
  {
    q: "Can it connect to Clio, Lawmatics or our calendar?",
    a: "Yes — a booking link, an embed, or a form that writes into your existing intake. A custom integration is a separate scope, quoted before it starts.",
  },
  {
    q: "Who writes the intake questions?",
    a: "I draft them from your practice areas and the way your firm already qualifies consultations. Your team reviews them for compliance before anything goes live.",
  },
  {
    q: "What does the 14-day guarantee actually cover?",
    a: "If the page is not live within 14 days of the kickoff call, you do not pay the balance. It covers the delivery date and the agreed scope — not a number of cases.",
  },
  {
    q: "What do you need from us?",
    a: "Domain or hosting access, one decision-maker for approvals, and any brand assets you already have. No photos? We use licensed stock, never a fake result.",
  },
  {
    q: "How do payments work?",
    a: "50% to start, 50% on launch. USD, Payoneer, Wise or bank transfer. Fixed scope, fixed price.",
  },
];

export default function ForImmigrationLaw() {
  useSeo({
    title: "Websites for immigration law firms — the $400 pilot | M.Heax",
    description:
      "One page, one three-question intake, one real consultation slot — live in 72 hours for $400. You see it on staging before you pay. First three firms.",
    path: "/for-immigration-law",
  });

  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState(newIdempotencyKey);

  const submitTeardown = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");

    try {
      const result = await submitIntake({
        email,
        website: url,
        message: "Free intake teardown request — immigration law",
        source: "for-immigration-law",
        pageUrl: typeof window === "undefined" ? null : window.location.href,
        honeypot,
        idempotencyKey,
      });
      if (!result.ok) throw new Error(result.message || result.status);
      setStatus("sent");
      setUrl("");
      setEmail("");
      setHoneypot("");
      setIdempotencyKey(newIdempotencyKey());
    } catch {
      setStatus("error");
      setError("That didn't go through. Please try again, or email Samir@mheax.com.");
    }
  };

  return (
    <div className="pb-28 pt-36 md:pt-44">
      {/* Hero */}
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          For immigration law firms
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.06] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Booked consultations in 14 days — or you don&apos;t pay the balance.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          A single page that turns the people already searching for your firm into booked
          consultations. Three questions, the right consultation, a real slot. Fixed scope. Fixed
          date. One person.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button href="#offer" variant="primary">
            See the 14-day offer
          </Button>
          <Button to="/live/immigration-case-path" variant="secondary">
            Try the live intake demo
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>Founding $1,000 · list $1,500</span>
          <span>14 days</span>
          <span>50% to start</span>
          <span>You own it</span>
        </div>
      </Container>

      {/* Leak */}
      <section className="mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              The leak
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
              A ready client is not the same as a ready caller.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
              Most immigration searches start on a phone, outside office hours. The firm with the
              clearest next step gets the consultation — not necessarily the best lawyer.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {leaks.map((item) => (
              <div key={item.title} className="border border-[var(--color-line)] p-6 md:p-7">
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Live demo */}
      <section className="mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                The live demo
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl">
                Try the intake a ready client would use.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                Three questions: what they need, where they are, how soon. The page routes them to
                the right consultation and offers a named slot. No account, no download.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Family", "Removal defense", "Work visa", "DACA / asylum", "Citizenship"].map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-[var(--color-line)] px-3.5 py-1.5 text-xs text-[var(--color-paper-dim)]"
                  >
                    {label}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button to="/live/immigration-case-path" variant="primary">
                  Open the demo
                </Button>
                <Button
                  href="https://rivano.mheax.com/"
                  target="_blank"
                  variant="secondary"
                >
                  See the demo build
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 rounded-[32px] bg-[radial-gradient(circle_at_center,rgba(200,152,63,0.14),transparent_65%)]" />
              <div className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] md:p-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-gold)]">
                  Step 1 of 3
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-[var(--color-paper)]">
                  What do you need help with?
                </h3>
                <div className="mt-5 space-y-2">
                  {[
                    ["Family petition", "Spouse, parent, child or fiancé(e)"],
                    ["Removal defense", "Court date, detention or deportation"],
                    ["Work visa", "H-1B, PERM, O-1 or investor visa"],
                  ].map(([title, hint], index) => (
                    <div
                      key={title}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                        index === 0
                          ? "border-[var(--color-gold)] bg-[rgba(200,152,63,0.08)]"
                          : "border-[var(--color-line)]"
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-medium text-[var(--color-paper)]">
                          {title}
                        </span>
                        <span className="mt-0.5 block text-xs text-[var(--color-paper-dim)]">{hint}</span>
                      </span>
                      <span className="text-[var(--color-gold)]">→</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 h-1 w-full bg-[var(--color-line)]">
                  <div className="h-full w-1/3 bg-[var(--color-gold)]" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Offer */}
      <section id="offer" className="mt-28 scroll-mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                The 14-Day Booking Page
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
                One page. One intake. One booked consultation.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                Built for firms where one case is worth thousands. The page does one job: move a
                ready visitor from “I think this firm can help” to a confirmed consultation.
              </p>

              <div className="mt-8 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  The guarantee
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  If the page is not live within 14 days of the kickoff call, the balance is waived.
                  I take four builds a month so the date holds. No case-count promises — that depends
                  on your search demand.
                </p>
              </div>

              <div className="mt-6 border border-[var(--color-line)] p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  Start with the pilot
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  <span className="font-display text-2xl text-[var(--color-paper)]">$400</span> · 72
                  hours · one page + the three-question intake + a booking slot. You see it on
                  staging before you pay. First three firms only.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <span className="font-display text-4xl text-[var(--color-paper)]">From $1,000</span>
                <span className="text-xs text-[var(--color-paper-dim)]">
                  founding rate · list $1,500 · first two firms
                </span>
              </div>
              <p className="mt-2 text-xs text-[var(--color-paper-dim)]">
                50% to start, 50% on launch · 14 days · fixed scope
              </p>
            </div>

            <div className="border border-[var(--color-line)] p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                What is included
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                    <span className="text-[var(--color-gold)]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button href="#teardown" variant="primary" className="w-full justify-center">
                  Get a free teardown first
                </Button>
              </div>
              <p className="mt-4 text-center text-[10px] leading-relaxed text-[var(--color-paper-dim)]">
                Intake page only. Not legal advice. Your firm approves every question and every word.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Arabic-first */}
      <section className="mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                Arabic-speaking clients
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
                Your Arabic-speaking client is reading an English form at 9pm.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                A family petition, an asylum clock, a court date — the person searching is often
                reading in Arabic, on a phone, after hours. An English-only intake asks them to
                translate their own emergency before they are allowed to ask for help. Most of them
                close the tab instead.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <li>
                  <span className="text-[var(--color-gold)]">—</span> The same three questions,
                  right-to-left, in the client&apos;s first language.
                </li>
                <li>
                  <span className="text-[var(--color-gold)]">—</span> WhatsApp as the reply channel,
                  because that is where the conversation already is.
                </li>
                <li>
                  <span className="text-[var(--color-gold)]">—</span> The firm still receives one
                  structured record: matter type, location, name, number, slot.
                </li>
              </ul>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Button to="/live/arabic-intake" variant="primary">
                  Run the Arabic intake
                </Button>
                <Button href="#teardown" variant="secondary">
                  Ask for a teardown
                </Button>
              </div>
            </div>

            <div dir="rtl" lang="ar" className="font-arabic rounded-2xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6 md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--color-line)] pb-4">
                <span className="text-sm text-[var(--color-paper)]">ريفانو للمحاماة</span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
                  استشارة هجرة
                </span>
              </div>
              <p className="mt-5 text-xs text-[var(--color-paper-dim)]">الخطوة ١ من ٣</p>
              <h3 className="mt-2 font-display text-2xl text-[var(--color-paper)]">إيه اللي جابك؟</h3>
              <div className="mt-5 grid gap-2.5">
                {["لمّ شمل الأسرة", "عمل أو استثمار", "قضية ترحيل", "لجوء أو وضع إنساني"].map(
                  (label, i) => (
                    <div
                      key={label}
                      className={`rounded-lg border px-3 py-2.5 text-sm ${
                        i === 0
                          ? "border-[var(--color-gold)] bg-[var(--color-gold)]/10 text-[var(--color-paper)]"
                          : "border-[var(--color-line)] text-[var(--color-paper-dim)]"
                      }`}
                    >
                      {label}
                    </div>
                  )
                )}
              </div>
              <p className="mt-4 text-[10px] leading-relaxed text-[var(--color-paper-dim)]">
                ديمو — مفيش بيانات بتتبعت.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              The process
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl">
              From teardown to live in 14 days.
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <div key={item.number} className="border-t border-[var(--color-line)] pt-6">
                <span className="font-display text-2xl text-[var(--color-gold)]">{item.number}</span>
                <h3 className="mt-4 font-display text-xl font-medium text-[var(--color-paper)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">{item.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              Questions
            </p>
            <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl">
              The things worth asking before you hire anyone.
            </h2>
          </div>
          <div className="mt-12 max-w-3xl">
            {faqs.map((item) => (
              <details key={item.q} className="group border-t border-[var(--color-line)] py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-[var(--color-paper)]">
                  {item.q}
                  <span className="text-[var(--color-gold)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Teardown */}
      <section id="teardown" className="mt-28 scroll-mt-28 border-t border-[var(--color-line)] pt-20 md:mt-36 md:pt-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                No obligation
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl">
                Send the intake page. I&apos;ll show you where it loses the consultation.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                A 60-second read: what a ready client sees first, where they hesitate, and the one
                change I would make before a rebuild. Not a technical audit, not a sales call.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {[
                  "The first screen, on a phone",
                  "The intake questions and the drop-off point",
                  "The next step after the answer",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-[var(--color-paper-dim)]">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-gold)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={submitTeardown} className="flex flex-col gap-5" noValidate>
              {status === "sent" ? (
                <div className="border-t border-[var(--color-line)] pt-6" role="status">
                  <p className="font-display text-2xl text-[var(--color-paper)]">Request received.</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                    I&apos;ll send the teardown to your email. If it&apos;s easier, write directly to
                    Samir@mheax.com.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm text-[var(--color-gold)] hover:text-[var(--color-gold-soft)]"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="url"
                    required
                    placeholder="Link to your intake or consultation page"
                    aria-label="Link to your intake or consultation page"
                    value={url}
                    onChange={(event) => setUrl(event.target.value)}
                    className="border-b border-[var(--color-line)] bg-transparent py-3 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)] focus:border-[var(--color-gold)]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your email"
                    aria-label="Your email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="border-b border-[var(--color-line)] bg-transparent py-3 text-sm text-[var(--color-paper)] outline-none placeholder:text-[var(--color-paper-dim)] focus:border-[var(--color-gold)]"
                  />
                  <div className="hidden" aria-hidden="true">
                    <label>
                      Phone
                      <input
                        tabIndex={-1}
                        autoComplete="off"
                        value={honeypot}
                        onChange={(event) => setHoneypot(event.target.value)}
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--color-gold)] px-6 py-3 text-sm font-medium text-[var(--color-ink)] transition-colors hover:bg-[var(--color-gold-soft)] disabled:cursor-wait disabled:opacity-70"
                  >
                    <span>{status === "sending" ? "Sending…" : "Request the teardown"}</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </button>
                  {status === "error" && (
                    <p className="text-sm leading-relaxed text-red-400" role="alert">
                      {error}
                    </p>
                  )}
                </>
              )}
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
