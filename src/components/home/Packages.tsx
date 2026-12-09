import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";

const packages = [
  {
    name: "The 14-Day Booking Page",
    price: "From $1,000",
    listPrice: "$1,500",
    duration: "14 days, guaranteed",
    description: "One page, one form, one action: a booked call, estimate, or consultation.",
    items: [
      "1 page + booking / estimate form",
      "Conversion copy",
      "Design, build, launch",
      "Bonus: Google Business Profile cleanup",
      "Bonus: 3 months of copy updates",
    ],
    featured: true,
  },
  {
    name: "Growth website",
    price: "From $2,000",
    listPrice: "$2,500",
    duration: "2–3 weeks",
    description: "The full site: copy, design, build, and a clear path to enquiry.",
    items: ["5–7 pages", "Conversion copy", "Booking / estimate form", "SEO basics + analytics"],
    featured: false,
  },
  {
    name: "Custom",
    price: "From $3,500",
    listPrice: "$4,000",
    duration: "3–5 weeks",
    description: "A web app, a multi-location site, or a booking flow that needs engineering.",
    items: ["Custom scope", "React / Next.js", "Integrations", "Auth / dashboards"],
    featured: false,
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
            supporting="Most projects start with the 14-Day Booking Page. If you need the full site, the Growth website is the next step."
          />
          <Button to="/websites" variant="ghost" className="hidden md:inline-flex">
            What is included
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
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
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">{pkg.description}</p>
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
            The 14-day guarantee
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
            If your booking page is not live within 14 days of the kickoff call, you do not pay.
            Four builds a month, so the date holds. No lead-count promises — one clear next step
            for every ready visitor.
          </p>
        </div>

        <div className="mt-10 md:hidden">
          <Button to="/websites" variant="ghost">What is included</Button>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-[var(--color-paper-dim)]">
          Early pricing is available on the first three projects. After that, list prices are
          $1,500 / $2,500 / $4,000.
        </p>
      </Container>
    </section>
  );
}
