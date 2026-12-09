import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { SectionHeading } from "../components/ui/SectionHeading";

const audiences = [
  {
    title: "Service businesses",
    body: "Where one customer is worth thousands. The site has to turn attention into a call, an estimate, or a booking — not just look good.",
  },
  {
    title: "B2B firms",
    body: "Consulting, recruiting, finance, insurance, MSPs. The buyer reads before they reply, so the site carries the proof and the next step.",
  },
  {
    title: "Local operators",
    body: "Roofing, dental, med spa, legal, home services. The work is local; the website should make the phone ring and the form fill.",
  },
  {
    title: "Founders & small teams",
    body: "A site that has to sell before the first call. Clear offer, strong proof, and one path to a conversation.",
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
    name: "The 14-Day Booking Page",
    price: "From $1,000",
    listPrice: "$1,500",
    duration: "14 days, guaranteed",
    description: "One page, one form, one action: a booked call, estimate, or consultation.",
    items: [
      "1 page + booking / estimate form",
      "Conversion copy — research + positioning",
      "Design, build, launch — you own it",
      "Bonus: Google Business Profile cleanup",
      "Bonus: 3 months of copy updates",
      "30-day conversion review",
    ],
    featured: true,
  },
  {
    name: "Growth website",
    price: "From $2,000",
    listPrice: "$2,500",
    duration: "2–3 weeks",
    description: "The full site: 5–7 pages, copy, design, build, and a clear path to enquiry.",
    items: ["5–7 pages", "Conversion copy", "Design + build", "Booking / estimate form", "SEO basics + analytics", "30 days support"],
    featured: false,
  },
  {
    name: "Custom",
    price: "From $3,500",
    listPrice: "$4,000",
    duration: "3–5 weeks",
    description: "For a web app, a multi-location site, or a booking flow that needs real engineering.",
    items: ["Custom scope", "React / Next.js", "Integrations", "Auth / dashboards", "Scoped per project"],
    featured: false,
  },
];

const steps = [
  {
    number: "01",
    title: "20-minute fit call",
    body: "What you sell, who buys it, what the site needs to do, and the deadline. No pitch deck.",
  },
  {
    number: "02",
    title: "Free 5-minute teardown",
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
  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Website design &amp; build
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Websites that turn attention into booked jobs.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I design, write, and build conversion-focused websites for businesses where one customer
          is worth thousands. One person, one point of contact, live in 2–3 weeks.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button
            variant="primary"
            onClick={() => document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })}
          >
            See packages
          </Button>
          <Button to="/#contact" variant="secondary">Get a free teardown</Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>From $1,000 · 14 days</span>
          <span>Fixed price</span>
          <span>14-day guarantee</span>
          <span>30-day review</span>
        </div>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Who it is for"
            title="High-ticket businesses, not everyone."
            supporting="If one customer is worth thousands, a better website pays for itself. These are the businesses I build for."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {audiences.map((item) => (
              <div key={item.title} className="border border-[var(--color-line)] p-6">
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
            supporting="Most projects start with the 14-Day Booking Page. If you need the full site, the Growth website is the next step."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col border p-6 ${
                  pkg.featured
                    ? "border-[var(--color-gold)] bg-[var(--color-ink-soft)]"
                    : "border-[var(--color-line)]"
                }`}
              >
                {pkg.featured && (
                  <span className="mb-4 w-fit rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-medium text-[var(--color-paper)]">{pkg.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">{pkg.description}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl text-[var(--color-paper)]">{pkg.price}</span>
                  <span className="text-xs text-[var(--color-paper-dim)]">/ project</span>
                </div>
                <p className="mt-1 text-xs text-[var(--color-paper-dim)]">
                  Early rate · list {pkg.listPrice}
                </p>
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
            Early pricing applies to the first three projects in exchange for a testimonial and a
            case study. After that, the rates are $1,500 / $2,500 / $4,000 — the scope is the same.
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
            Send the URL. I will send a free 5-minute teardown with the first changes I would make.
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
