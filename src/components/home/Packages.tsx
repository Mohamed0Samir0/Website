import { Link } from "react-router-dom";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";

const included = [
  "One page, written and built for your firm",
  "Three easy questions that pick the right call",
  "A real time on your calendar",
  "Every answer in your email",
  "Live on your domain in 3 days",
];

const ladder = [
  {
    name: "The full page",
    price: "$1,500",
    time: "2 weeks",
    body: "More words, more sections, more proof. Same page, finished.",
  },
  {
    name: "A full site",
    price: "$2,500",
    time: "2–3 weeks",
    body: "Five to seven pages. One clear next step on each.",
  },
  {
    name: "A web app",
    price: "$4,000",
    time: "3–5 weeks",
    body: "Logins, dashboards, data. For when a page is not enough.",
  },
];

export function Packages() {
  return (
    <section id="packages" className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="The page"
          title="One page. Three days. $500."
          supporting="That is the whole offer. No retainer, no monthly fee, no discovery phase, no 12-page proposal."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
                What you get
              </p>
              <span className="rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)]">
                First 3 firms
              </span>
            </div>

            <ul className="mt-6 flex flex-col gap-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--color-paper)]">
                  <span className="text-[var(--color-gold)]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-end gap-3 border-t border-[var(--color-line)] pt-6">
              <span className="font-display text-5xl leading-none text-[var(--color-paper)]">$500</span>
              <span className="pb-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
                one page · 3 days
              </span>
            </div>

            <div className="mt-6">
              <Button
                variant="primary"
                className="w-full justify-center"
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Start my page
              </Button>
            </div>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-[var(--color-paper-dim)]">
              You see it before you pay. If you do not like it, you pay nothing.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
              If you want more later
            </p>
            <div className="mt-4">
              {ladder.map((item) => (
                <div
                  key={item.name}
                  className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 border-t border-[var(--color-line)] py-4"
                >
                  <p className="text-sm font-medium text-[var(--color-paper)]">{item.name}</p>
                  <p className="text-right font-display text-lg text-[var(--color-paper)]">{item.price}</p>
                  <p className="col-span-2 text-xs leading-relaxed text-[var(--color-paper-dim)]">
                    {item.body} <span className="text-[var(--color-paper-dim)]/70">· {item.time}</span>
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--color-paper-dim)]">
              Prices are fixed in USD. No monthly fee. You own everything.
            </p>

            <p className="mt-6 text-xs leading-relaxed text-[var(--color-paper-dim)]">
              Need the follow-up and the CRM behind the page?{" "}
              <Link
                to="/for-ai-automation"
                className="text-[var(--color-paper)] underline decoration-[var(--color-gold)] underline-offset-4"
              >
                See the automation offer
              </Link>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
