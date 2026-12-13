import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const companyServices = [
  "Website Design",
  "Website Copy",
  "Landing Pages",
  "React / Next.js",
  "Framer",
  "SEO Basics",
  "Analytics",
  "CRO",
];

export default function About() {
  useSeo({
    title: "About Mohamed Samir — M.Heax",
    description:
      "One person, from research to launch. Conversion copy and strategy, design, build, and the automation behind the page.",
    path: "/about",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        {/* Personal */}
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          About
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Mohamed Samir
        </h1>
        <p className="mt-3 text-lg text-[var(--color-paper-dim)]">
          Web Designer &amp; Developer
        </p>

        <div className="mt-12 grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div>
            <img
              src="/images/about/mohamed-samir.jpg"
              alt="Mohamed Samir"
              className="aspect-[4/5] w-full border border-[var(--color-line)] object-cover"
            />
            <div className="mt-8 flex flex-col gap-3">
              <a href="mailto:Samir@mheax.com" className="text-sm text-[var(--color-paper)] hover:text-[var(--color-gold)]">
                Samir@mheax.com
              </a>
              <div className="mt-4">
                <Button to="/#contact" variant="secondary">Work With Me</Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
            <p>I'm Samir, a web designer and developer.</p>
            <p>
              I build conversion-focused websites for businesses where one customer is worth
              thousands. One person, one point of contact, from research to launch.
            </p>
            <p>
              My background is in conversion copy and strategy, so the site is not just a design. It
              starts with the customer, the offer, and the one action the page needs to produce.
            </p>
            <p>
              Before web design, I spent years in customer experience and travel operations. That is
              where I learned where a customer gives up — long before a designer sees the page.
            </p>
            <p>
              I design and build the whole thing: the pages, the copy, the forms, the analytics, and
              the launch. No hand-offs, no agency account manager.
            </p>
            <p className="border-l-2 border-[var(--color-gold)] pl-5 text-base font-medium uppercase tracking-[0.05em] text-[var(--color-paper)] md:text-lg">
              Copy, design, build, launch. One person.
            </p>
          </div>
        </div>

        {/* Company */}
        <div className="mt-32 border-t border-[var(--color-line)] pt-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            The Studio
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            M.Heax — a web studio for businesses where one customer is worth thousands.
          </h2>

          <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--color-paper-dim)]">
            <p>
              M.Heax is a one-person web studio. I design, write, and build the whole site — not a
              template, not a hand-off to a developer.
            </p>
            <p>
              The work is for businesses where one customer is worth thousands: service companies,
              B2B firms, and local operators. A better website pays for itself with one or two jobs.
            </p>
            <p>
              Every project starts with the customer and the offer, then turns that into the pages,
              the copy, the proof, and the form. The build is responsive, fast, and connected to the
              way you already capture leads.
            </p>
            <p>
              Fixed price, fixed date, one point of contact. Most sites go live in 2–3 weeks.
            </p>
            <p>
              M.Heax is intentionally small. You talk to the person doing the work.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {companyServices.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--color-line)] px-3.5 py-1.5 text-xs text-[var(--color-paper-dim)]"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Button to="/#contact">Work With M.Heax</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
