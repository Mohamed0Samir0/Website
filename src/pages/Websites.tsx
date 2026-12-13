import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { SectionHeading } from "../components/ui/SectionHeading";

const audiences = [
  {
    title: "Immigration law firms",
    body: "Family petitions, removal defense, employment visas, humanitarian cases. The site routes each visitor to the right consultation through a pre-screening intake instead of dropping them in a generic inbox.",
    primary: true,
  },
  {
    title: "Freight & logistics",
    body: "Forwarders, brokers and drayage operators. Lane pages, a quote form that asks for weight, commodity and ZIP codes, and a reference number the shipper can track.",
    primary: false,
  },
  {
    title: "Boutique hospitality",
    body: "Independent inns and guesthouses that lose bookings to the OTAs. Room detail, a direct-booking flow, and the local landmarks guests actually search for.",
    primary: false,
  },
];

const included = [
  "5–7 pages, written and structured around one action",
  "Conversion copy — research, positioning, headlines, CTAs",
  "Custom design, responsive on real phones",
  "Build on React / Next.js or Framer — you own the site",
  "Estimate, booking, or consultation form",
  "SEO basics, analytics, and a launch checklist",
  "Two revision rounds and 30 days of support",
  "One person, one point of contact, fixed price",
];

const packages = [
  {
    name: "The 72-Hour Pilot",
    price: "$400",
    listPrice: "$400",
    duration: "72 hours",
    description: "One page, one three-question intake, one booking link. You see it on staging before you pay.",
    items: [
      "One page, written and built",
      "3-question intake with routing",
      "Booking link or a named slot",
      "Wired to a demo inbox",
      "First three firms only",
    ],
    featured: false,
    pilot: true,
  },
  {
    name: "The 14-Day Page",
    price: "$1,500",
    listPrice: "$1,500",
    duration: "14 days, guaranteed",
    description: "One page, one form, one action: a booked call, estimate, or consultation.",
    items: [
      "1 page + booking / estimate form",
      "Conversion copy — research + positioning",
      "Design, build, launch — you own it",
      "Analytics + lead alerts",
      "Bonus: 3 months of copy updates",
      "30-day conversion review",
    ],
    featured: true,
    pilot: false,
  },
  {
    name: "Growth website",
    price: "$2,500",
    listPrice: "$2,500",
    duration: "2–3 weeks",
    description: "The full site: 5–7 pages, copy, design, build, and a clear path to enquiry.",
    items: ["5–7 pages", "Conversion copy", "Design + build", "Booking / estimate form", "SEO basics + analytics", "30 days support"],
    featured: false,
    pilot: false,
  },
  {
    name: "Custom",
    price: "$4,000",
    listPrice: "$4,000",
    duration: "3–5 weeks",
    description: "For a web app, a multi-location site, or a booking flow that needs real engineering.",
    items: ["Custom scope", "React / Next.js", "Integrations", "Auth / dashboards", "Scoped per project"],
    featured: false,
    pilot: false,
  },
];

const steps = [
  {
    number: "01",
    title: "30-minute fit call",
    body: "What you sell, who buys it, what the site needs to do, and the deadline. No pitch deck.",
  },
  {
    number: "02",
    title: "Free 60-second teardown",
    body: "I record a short walkthrough of your current page: what is clear, what leaks, and what I would change first.",
  },
  {
    number: "03",
    title: "Fixed scope + 50% deposit",
    body: "One page: deliverables, date, revisions, price. You know the number before anything starts.",
  },
  {
    number: "04",
    title: "Build in 2–3 weeks",
    body: "Daily updates, a staging link from day one, and you review in context — not in screenshots.",
  },
  {
    number: "05",
    title: "Launch + 30 days",
    body: "Deploy, analytics, a short handover, and 30 days of support while the first enquiries come in.",
  },
];

const faqs = [
  {
    q: "Do you write the copy?",
    a: "Yes. Copy is part of every package. I research the customer, the offer, and the objections, then write the pages around one action.",
  },
  {
    q: "Do you build on WordPress, Framer, or React?",
    a: "Whichever fits the job. Framer for fast marketing sites, React/Next.js for custom flows and integrations, WordPress when the client needs the familiar admin. You own the site and the domain.",
  },
  {
    q: "Can you connect our booking or estimate form?",
    a: "Yes — a form, a booking link, or an embed for your existing tool. If you need a custom booking engine, that is a custom scope.",
  },
  {
    q: "What do you need from me?",
    a: "Photos, access to your domain/hosting, and one decision-maker for approvals. If you do not have photos, we use licensed stock or shoot on a phone — never fake a result.",
  },
  {
    q: "How do payments work?",
    a: "50% to start, 50% on delivery. Payoneer, Wise, or bank transfer. Invoices in USD.",
  },
  {
    q: "Do you guarantee more leads?",
    a: "I guarantee the build, the copy, the date, and a 30-day conversion review. If the page is not live within 14 days of the kickoff call, you do not pay. I do not guarantee enquiry volume — that depends on your traffic and demand. What I can do is make sure every ready visitor has one clear next step.",
  },
];

export default function Websites() {
  useSeo({
    title: "Websites — the $400 pilot, then the 14-day page | M.Heax",
    description:
      "Start with a $400, 72-hour pilot: one page, a three-question intake and a booking slot. You see it before you pay. Then the 14-Day Page or the full site.",
    path: "/websites",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Independent web studio
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Websites that turn attention into business.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I design, write, and build conversion-focused websites for businesses where one customer is
          worth thousands — plus the intake, booking, and AI automation behind them. One person, from
          research to launch.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/work" variant="primary">
            See the work
          </Button>
          <Button to="/#contact" variant="secondary">Get a free teardown</Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>From $1,500 · 14 days</span>
          <span>Fixed price</span>
          <span>14-day guarantee</span>
          <span>30-day review</span>
        </div>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Who it is for"
            title="One studio, three kinds of business."
            supporting="Immigration law is the current focus. Freight and hospitality come from the same build system — same copy process, same 14-day page."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {audiences.map((item) => (
              <div
                key={item.title}
                className={`border p-6 ${item.primary ? "border-[var(--color-gold)] bg-[var(--color-ink-soft)]" : "border-[var(--color-line)]"}`}
              >
                {item.primary && (
                  <span className="mb-4 inline-block rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    Current focus
                  </span>
                )}
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="What is included"
            title="One project, one price, no hand-offs."
            supporting="Copy, design, build, and launch are one job. You are not coordinating a copywriter, a designer, and a developer."
          />
          <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {included.map((item) => (
              <li key={item} className="flex gap-3 border-t border-[var(--color-line)] pt-4 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <span className="text-[var(--color-gold)]">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="packages" className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Packages"
            title="Pick the smallest version that does the job."
            supporting="Start with the $400 pilot — 72 hours, and you see it before you pay. Most projects then move to the 14-Day Page."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col border p-6 ${
                  pkg.featured || pkg.pilot
                    ? "border-[var(--color-gold)] bg-[var(--color-ink-soft)]"
                    : "border-[var(--color-line)]"
                }`}
              >
                {(pkg.featured || pkg.pilot) && (
                  <span className="mb-4 w-fit rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    {pkg.pilot ? "Start here" : "Most popular"}
                  </span>
                )}
                <h3 className="font-display text-2xl font-medium text-[var(--color-paper)]">{pkg.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">{pkg.description}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl text-[var(--color-paper)]">{pkg.price}</span>
                  <span className="text-xs text-[var(--color-paper-dim)]">/ project</span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">{pkg.duration}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-[var(--color-paper-dim)]">
                      <span className="text-[var(--color-gold)]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button to="/#contact" variant={pkg.featured ? "primary" : "secondary"} className="w-full justify-center">
                    Start a project
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
              The 14-day guarantee
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-paper-dim)]">
              If your booking page is not live within 14 days of the kickoff call, you do not pay.
              After launch, we review the form for 30 days and fix anything that does not work as
              scoped. I take four builds a month so the date holds. I do not promise a lead count —
              that depends on your traffic — I promise the build, the copy, the date, and the
              follow-through.
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--color-paper-dim)]">
            Founding rate of $1,000 for the first two immigration law firms, in exchange for a
            testimonial and a case study.{" "}
            <a
              href="/for-immigration-law"
              className="text-[var(--color-paper)] underline decoration-[var(--color-gold)] underline-offset-4"
            >
              See the immigration offer
            </a>
            . Everything else is quoted at the standard rate.
          </p>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Process"
            title="From brief to launch in 2–3 weeks."
            supporting="A short, fixed process. You always know what is happening and what is next."
          />
          <div className="mt-12 flex flex-col">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] py-8 last:border-b md:grid-cols-[100px_1fr_1.4fr] md:items-center md:gap-10"
              >
                <span className="font-display text-2xl text-[var(--color-gold)]">{step.number}</span>
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)] md:text-2xl">{step.title}</h3>
                <p className="text-base leading-relaxed text-[var(--color-paper-dim)]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Questions"
            title="The things worth asking before you hire anyone."
            supporting="If yours is not here, email Samir@mheax.com — I answer during EU hours."
          />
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
            Have a site that should be bringing in more work?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
            Send the URL. I will send a free 60-second teardown with the first changes I would make.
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
