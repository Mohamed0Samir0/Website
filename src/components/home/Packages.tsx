import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";

const packages = [
  {
    name: "The $400 pilot",
    price: "$400",
    duration: "3 days",
    description: "One page, three easy questions, and real times for calls. You see it before you pay.",
    items: [
      "One page, short and clear",
      "Three easy questions",
      "A real time for the call",
      "Answers come to your email",
      "First three firms",
    ],
    featured: true,
    badge: "Start here",
  },
  {
    name: "The full page",
    price: "$1,500",
    duration: "2 weeks",
    description: "The whole page, start to finish. More words, more pages, more time.",
    items: [
      "Everything in the pilot",
      "More words and more pages",
      "Google Analytics",
      "Email alerts",
      "3 months of small edits",
    ],
    featured: false,
    badge: "",
  },
  {
    name: "A full site",
    price: "$2,500",
    duration: "2–3 weeks",
    description: "Five to seven pages. Every page has one clear next step.",
    items: ["5–7 pages", "One clear next step per page", "A booking form", "Analytics"],
    featured: false,
    badge: "",
  },
  {
    name: "A web app",
    price: "$4,000",
    duration: "3–5 weeks",
    description: "A tool, not a page. Logins, dashboards, data.",
    items: ["Logins", "Dashboards", "Data and integrations", "Built in React"],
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
            eyebrow="Prices"
            title="One price. One page. One week."
            supporting="Most people start with the $400 pilot. You see the page before you pay."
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
            The simple rule
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
            You see the page before you pay. If you do not like it, you pay nothing. No contract. No
            monthly fee. The page is yours.
          </p>
        </div>

        <div className="mt-10 md:hidden">
          <Button to="/websites" variant="ghost">What is included</Button>
        </div>
        <p className="mt-8 text-xs leading-relaxed text-[var(--color-paper-dim)]">
          The $400 price is for the first three firms. After that it is $1,500. Prices are in USD.
        </p>
      </Container>
    </section>
  );
}
