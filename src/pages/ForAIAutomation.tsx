import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const systems = [
  {
    title: "The list",
    body: "I find the firms, check every address, and hand you a list you can use. Not a spreadsheet to clean.",
    items: ["Finding firms", "Checking addresses", "One clean list"],
  },
  {
    title: "The follow-up",
    body: "A few mailboxes, a daily limit on each, and a short sequence that stops the moment someone replies.",
    items: ["Mailboxes", "Daily limits", "Stops on reply"],
  },
  {
    title: "The form",
    body: "Three questions, one real time on your calendar, and every answer in your email.",
    items: ["Three questions", "A real time", "Email to you"],
  },
  {
    title: "The alerts",
    body: "When a reply or a lead arrives, your phone tells you. Nothing sits in an inbox waiting to be found.",
    items: ["Email", "Telegram", "A daily count"],
  },
];

const steps = [
  {
    number: "01",
    title: "Find the leak",
    body: "Where does a ready client stop moving? A missed call, a slow reply, a form nobody reads.",
  },
  {
    number: "02",
    title: "Build one thing",
    body: "The smallest fix first, on your accounts. Not a 12-tool stack in week one.",
  },
  {
    number: "03",
    title: "Run it 30 days",
    body: "Watch the real traffic, fix what breaks, and add the next piece only when the first one holds.",
  },
  {
    number: "04",
    title: "Hand it over",
    body: "Your accounts, your data, your workflows. A walkthrough and written notes. If you leave, the system stays.",
  },
];

const faqs = [
  {
    q: "Do I have to change my CRM?",
    a: "No. I connect to what you already use, or set up a simple one. Your accounts, not mine.",
  },
  {
    q: "What does it cost?",
    a: "From $2,500 for a system. The first piece — the page and the form — is $500, and you see it before you pay.",
  },
  {
    q: "How long does it take?",
    a: "The first piece goes live in 3 days. The full system takes 3 to 5 weeks, one piece at a time.",
  },
  {
    q: "Who owns it?",
    a: "You do. The accounts, the data and the workflows. No lock-in, no monthly fee from me.",
  },
  {
    q: "What if it breaks?",
    a: "Alerts tell you before it costs you a lead. I fix it during the 30-day run, then hand over the notes.",
  },
];

export default function ForAIAutomation() {
  useSeo({
    title: "AI & automation — the follow-up runs without you | M.Heax",
    description:
      "I connect your list, your inbox, your form and your calendar so a ready client gets an answer the same day. From $2,500. Your accounts, your data, handed over.",
    path: "/for-ai-automation",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          AI &amp; automation — for service firms
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          The follow-up runs, even when you are on a call.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I connect your list, your inbox, your form and your calendar, so a ready client gets an
          answer the same day. One person builds it, and hands it to you.
        </p>
        <p className="mt-4 text-sm font-medium text-[var(--color-gold)]">
          One missed enquiry costs more than the system.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/engine" variant="primary">
            See the engine
          </Button>
          <Button href="https://rivano.mheax.com/" target="_blank" variant="secondary">
            Open a live form
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>From $2,500</span>
          <span>Your accounts</span>
          <span>30 days</span>
          <span>You own it</span>
        </div>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            What I build
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] md:text-4xl">
            Four pieces. One result: no ready client goes cold.
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {systems.map((system) => (
              <div key={system.title} className="border border-[var(--color-line)] p-6">
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)]">{system.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">{system.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {system.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--color-line)] px-3 py-1 text-[11px] text-[var(--color-paper-dim)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            How it runs
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] md:text-4xl">
            A small system that works beats a big one that does not.
          </h2>
          <div className="mt-12 flex flex-col">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] py-8 last:border-b md:grid-cols-[100px_1fr_1.4fr] md:items-center md:gap-10"
              >
                <span className="font-display text-2xl text-[var(--color-gold)]">{step.number}</span>
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)] md:text-2xl">
                  {step.title}
                </h3>
                <p className="text-base leading-relaxed text-[var(--color-paper-dim)]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.1fr_1fr] md:gap-20">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                The honest bit
              </p>
              <h2 className="font-display text-3xl font-medium leading-[1.15] text-[var(--color-paper)] md:text-4xl">
                AI does not fix a broken offer.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                Automation removes friction from a process that already works. If the offer is unclear,
                or the form asks the wrong questions, more emails just move the problem faster.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                So the first job is the map: where does a ready client stop moving? Then we build the
                smallest thing that fixes it.
              </p>
              <div className="mt-8">
                <Button to="/for-immigration-law" variant="primary">
                  Start with the $500 page
                </Button>
              </div>
            </div>
            <div className="border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                Run on
              </p>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-[var(--color-paper-dim)]">
                {["Supabase", "n8n", "Cloudflare", "LLM APIs", "Your CRM and mailboxes"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-1 w-1 rounded-full bg-[var(--color-gold)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-[var(--color-line)] pt-5 text-xs leading-relaxed text-[var(--color-paper-dim)]">
                No lock-in. The accounts, data and workflows are yours. If you leave, the system stays.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            Questions
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] md:text-4xl">
            What people ask before they say yes.
          </h2>
          <div className="mt-10 max-w-3xl">
            {faqs.map((item) => (
              <details key={item.q} className="group border-t border-[var(--color-line)] py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-[var(--color-paper)]">
                  {item.q}
                  <span className="text-[var(--color-gold)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16 text-center">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            Send your page. I&apos;ll send back the first thing I would change.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
            One message. One fix. No charge. If it makes sense, we start with the $500 page.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/#contact" variant="primary">Send my page</Button>
            <Button to="/engine" variant="secondary">See the engine</Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
