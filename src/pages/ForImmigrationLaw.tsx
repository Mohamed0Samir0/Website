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
    body: "Eight fields before a callback is a test, not a welcome. Most people leave before the third one.",
  },
  {
    title: "The answer has no next step",
    body: "The page explains the process, then stops. A visitor who is ready to act has nothing to click.",
  },
];

const included = [
  "One page. Short words. Easy to read.",
  "Three questions. The answers pick the right call.",
  "A real time for the call. Not a promise to call back.",
  "Every answer comes to your email. You see the name, the phone, the time.",
  "Works on a phone. Loads fast.",
];

const process = [
  {
    number: "01",
    title: "You send your page",
    body: "Send the page you use now. Or just your firm name. That is all I need to start.",
  },
  {
    number: "02",
    title: "I build it",
    body: "I write the page, the three questions, and pick the times for calls. Three days.",
  },
  {
    number: "03",
    title: "You look at it",
    body: "I send you a link. Open it on your phone. Show it to your team.",
  },
  {
    number: "04",
    title: "You say yes or no",
    body: "If you like it, it goes on your site and you pay $500. If you do not, you pay nothing.",
  },
  {
    number: "05",
    title: "Then, only if you want",
    body: "The full page is $1,500. More words, more pages, more time. No pressure, no contract.",
  },
];

const faqs = [
  {
    q: "What if I do not like it?",
    a: "You do not pay. I send you a link first. Open it. Show your team. If it is not right, say no. That is the end of it.",
  },
  {
    q: "Do I get the page before I pay?",
    a: "You see it on a preview link on my server. It moves to your domain, and the files become yours, when you pay.",
  },
  {
    q: "When do I pay?",
    a: "After you see it and say yes. $500. No deposit. You can pay by card, Payoneer, Wise or bank transfer.",
  },
  {
    q: "Does it work with Clio, Lawmatics or my calendar?",
    a: "Yes. I can use your booking link, or send the answers to your email, or connect it to your system. Tell me what you use and I will say what is possible.",
  },
  {
    q: "Who writes the questions?",
    a: "I do. Then you read them. You can change any word. You approve everything before it goes live.",
  },
  {
    q: "Is this legal advice?",
    a: "No. It is a page with a form. It does not give advice, score cases, or promise a result. Your firm checks every word.",
  },
  {
    q: "Why $500?",
    a: "The first three firms get $500 and give me a testimonial and a case study. After that, the page is $1,500.",
  },
  {
    q: "Do you promise more clients?",
    a: "No. I promise the page, the words, and the date. More clients come from your traffic and your prices.",
  },
];

export default function ForImmigrationLaw() {
  useSeo({
    title: "Immigration law firms — one page, $500, live in 3 days | M.Heax",
    description:
      "One page for your immigration firm. Three easy questions. A real time for the call. $500, live in 3 days. You see it before you pay.",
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
        message: "Free page teardown request - immigration law",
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
          More consultations booked. In 3 days. $500.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          One page for your firm. Three questions, then a real time on your calendar. You see it
          before you pay.
        </p>
        <p className="mt-4 text-sm font-medium text-[var(--color-gold)]">
          One missed consultation costs more than the page.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button href="#offer" variant="primary">
            See what you get
          </Button>
          <Button to="/live/immigration-case-path" variant="secondary">
            Try the page now
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>$500</span>
          <span>3 days</span>
          <span>You see it first</span>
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

          <div className="mt-10 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6 md:p-8">
            <p className="font-display text-2xl leading-snug text-[var(--color-paper)] md:text-3xl">
              One case is worth more than this page.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
              Lose one consultation a month and the page costs you nothing. Lose one a week and it is
              the most expensive page you own.
            </p>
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
                Try the page a ready client would use.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                Three questions: what they need, where they are, and how soon. The page picks the
                right consultation and offers a real time. At the end you get a reference number —
                the same thing your paralegal would see.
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
                What you get
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
                One page. Three questions. One real time.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                You do not need a new website. You need one page that turns a visitor into a call.
                That is all this is.
              </p>

              <div className="mt-8 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                  The price
                </p>
                <p className="mt-3 font-display text-4xl text-[var(--color-paper)]">$500</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  One page. Live in 3 days. You look at it first. If you do not like it, you do not
                  pay.
                </p>
              </div>

              <div className="mt-6 border border-[var(--color-line)] p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                  If you want more later
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  The full page is $1,500. Same idea, more words, more pages. Only after you see the
                  page.
                </p>
              </div>

              <div className="mt-6 border border-[var(--color-line)] p-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                  In exchange
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  One testimonial and one case study. That is the deal for the first three firms.
                </p>
              </div>

              <p className="mt-4 text-xs text-[var(--color-paper-dim)]">
                First three firms only. No contract. No monthly fee. You own the page.
              </p>
            </div>

            <div className="border border-[var(--color-line)] p-6 md:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
                What you get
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
                  Send me my page
                </Button>
              </div>
              <p className="mt-4 text-center text-[10px] leading-relaxed text-[var(--color-paper-dim)]">
                One page only. Not legal advice. You approve every word.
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
                reading in Arabic, on a phone, after hours. An English-only form asks them to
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
                  See the Arabic page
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
              Five steps. Three days. No surprises.
            </h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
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
                Free first read
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.12] text-balance text-[var(--color-paper)] sm:text-4xl">
                Send your page. I&apos;ll send back the first thing I would change.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                One message. One fix. No charge. If it makes sense, the page is $500 and live in 3
                days.
              </p>
              <ul className="mt-8 flex flex-col gap-3">
                {[
                  "The first screen, on a phone",
                  "The questions it asks",
                  "The step after the answer",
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
                  <p className="font-display text-2xl text-[var(--color-paper)]">Got it.</p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                    I reply by email, usually the same day. If it is easier, write directly to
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
                    placeholder="Your site URL"
                    aria-label="Your site URL"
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
                    <span>{status === "sending" ? "Sending…" : "Send my page"}</span>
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
