import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";

const packages = [
  {
    name: "The 72-Hour Pilot",
    price: "$400",
    duration: "72 hours",
    description:
      "One page, one three-question intake, one booking link. You see it on staging before you pay.",
    items: [
      "One page, written and built",
      "3-question intake with routing",
      "Booking link or a named slot",
      "Wired to a demo inbox",
      "First three firms only",
    ],
    featured: true,
    badge: "Start here",
  },
  {
    name: "The 14-Day Page",
    price: "$1,500",
    duration: "14 days, guaranteed",
    description: "The full offer: strategy, copy, design, build, launch, and the 30-day fix window.",
    items: [
      "1 page + booking / estimate form",
      "Conversion copy",
      "Design, build, launch",
      "Analytics + lead alerts",
      "Bonus: 3 months of copy updates",
    ],
    featured: false,
    badge: "",
  },
  {
    name: "Growth website",
    price: "$2,500",
    duration: "2–3 weeks",
    description: "The full site: copy, design, build, and a clear path to enquiry.",
    items: ["5–7 pages", "Conversion copy", "Booking / estimate form", "SEO basics + analytics"],
    featured: false,
    badge: "",
  },
  {
    name: "Custom",
    price: "$4,000",
    duration: "3–5 weeks",
    description: "A web app, a multi-location site, or a booking flow that needs engineering.",
    items: ["Custom scope", "React / Next.js", "Integrations", "Auth / dashboards"],
    featured: false,
    badge: "",
  },
];

export function Packages() {
  return (
    <section id="packages" className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Packages"
            title="Fixed price. Fixed date. One person."
            supporting="The pilot is the first step: $400, 72 hours, and you see it before you pay. The 14-Day Page is the full build."
          />
          <Button to="/websites" variant="ghost" className="hidden md:inline-flex">
            What is included
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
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
                  {pkg.badge || "Start here"}
                </span>
              )}
              <h3 className="font-display text-2xl font-medium text-[var(--color-paper)]">{pkg.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">{pkg.description}</p>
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
                <Button
                  to="/#contact"
                  variant={pkg.featured ? "primary" : "secondary"}
                  className="w-full justify-center"
                >
                  Start a project
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-5 md:p-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
            The pilot rule
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
            You see the page on staging before you pay. If it is not right, you do not continue — and
            you keep what was built. After the pilot, the 14-day guarantee applies: if the full page
            is not live within 14 days of kickoff, you do not pay. Three builds a month, so the date
            holds.
          </p>
        </div>

        <div className="mt-10 md:hidden">
          <Button to="/websites" variant="ghost">What is included</Button>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-[var(--color-paper-dim)]">
          Prices are fixed in USD. The $1,000 14-day rate is the founding rate for the first two
          immigration law firms —{" "}
          <a
            href="/for-immigration-law"
            className="text-[var(--color-paper)] underline decoration-[var(--color-gold)] underline-offset-4"
          >
            see the immigration offer
          </a>
          . Everything else is quoted at the standard rate.
        </p>
      </Container>
    </section>
  );
}
