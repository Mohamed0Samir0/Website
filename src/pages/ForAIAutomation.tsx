import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const systems = [
  {
    title: "Lead engine",
    body: "Sourcing, enrichment, verification and scoring. A list that is ready to contact — not a spreadsheet to clean.",
    items: ["Sourcing", "Enrichment", "Verification", "Scoring"],
  },
  {
    title: "Outreach system",
    body: "Multiple mailboxes, warm-up, daily caps, sequences and reply classification. The follow-up runs without someone remembering.",
    items: ["Mailboxes", "Warm-up", "Sequences", "Reply intent"],
  },
  {
    title: "Intake routing",
    body: "A form that asks the right three questions, routes to the right person, and lands on a calendar or a named slot.",
    items: ["Intake", "Routing", "Calendar", "CRM"],
  },
  {
    title: "Ops & reporting",
    body: "n8n workflows, dashboards and alerts. One view of what came in, what was answered, and what is stuck.",
    items: ["n8n", "Dashboards", "Alerts", "Handover"],
  },
];

const steps = [
  {
    number: "01",
    title: "Map the leak",
    body: "Where does a ready enquiry stop moving? Missed calls, slow replies, a form nobody owns, a list nobody works.",
  },
  {
    number: "02",
    title: "Build the smallest system",
    body: "One workflow that fixes the highest-cost gap first. No 12-tool stack on day one.",
  },
  {
    number: "03",
    title: "Run it for 30 days",
    body: "Watch the real traffic, fix the failure points, and add the next workflow only when the first one holds.",
  },
  {
    number: "04",
    title: "Hand over",
    body: "You own the accounts, the data and the workflows. Documentation and a walkthrough included.",
  },
];

export default function ForAIAutomation() {
  useSeo({
    title: "AI & automation for service businesses | M.Heax",
    description:
      "Lead sourcing, enrichment, outreach, reply classification, CRM pipelines and intake routing — built on your accounts, handed over with documentation.",
    path: "/for-ai-automation",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          AI &amp; automation — for service businesses
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          The follow-up shouldn't depend on someone remembering.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I build the system behind the site: lead sourcing, outreach, intake routing, CRM pipelines
          and the workflows that keep them moving. One person, from map to running system.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/#contact" variant="primary">Book a free teardown</Button>
          <Button href="https://rivano.mheax.com/" target="_blank" variant="secondary">See a live intake</Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>From $2,500 · scoped per system</span>
          <span>Built on your accounts</span>
          <span>30-day run</span>
          <span>Handover included</span>
        </div>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            What I build
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-[var(--color-paper)] md:text-4xl">
            Four systems. One outcome: no ready enquiry goes cold.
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
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-[var(--color-paper)] md:text-4xl">
            A small system that works beats a big one that doesn't.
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
                AI doesn't fix a broken offer.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                Automation removes friction from a process that already works. If the offer is unclear
                or the intake asks the wrong questions, more emails just move the problem faster.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--color-paper-dim)] md:text-lg">
                So the first job is the map: where does a ready enquiry stop moving? Then we build the
                smallest system that fixes it.
              </p>
              <div className="mt-8">
                <Button to="/#contact" variant="primary">Start with the map</Button>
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
                No proprietary lock-in. The accounts, data and workflows are yours. If you leave, the
                system stays.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16 text-center">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            Where is the ready enquiry going cold?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
            Send the URL and one sentence about how enquiries reach you. I'll send back the first
            bottleneck I would fix.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/#contact" variant="primary">Get a free teardown</Button>
            <Button to="/work" variant="secondary">See the work</Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
