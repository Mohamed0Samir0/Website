import { Link } from "react-router-dom";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

interface Demo {
  name: string;
  decision: string;
  body: string;
  href: string;
  internal: boolean;
  badge: string;
}

const demos: Demo[] = [
  {
    name: "Case Path Finder",
    decision: "Immigration consultation",
    body: "Three questions route the visitor to the right consultation and a named slot. English, LTR.",
    href: "/live/immigration-case-path",
    internal: true,
    badge: "EN",
  },
  {
    name: "Intake عربي",
    decision: "Arabic-first intake",
    body: "The same three questions in Arabic, right-to-left, ending on WhatsApp and a named slot.",
    href: "/live/arabic-intake",
    internal: true,
    badge: "AR",
  },
  {
    name: "Freight Quote",
    decision: "Quote request",
    body: "Mode, route, Incoterm and HS code — a quote request that ends in a reference number.",
    href: "/live/freight-quote",
    internal: true,
    badge: "EN",
  },
  {
    name: "Alder House Inn",
    decision: "Direct booking",
    body: "Rooms, availability and a direct booking path built around the stay, not the OTA tab.",
    href: "https://alder.mheax.com/",
    internal: false,
    badge: "EN",
  },
];

export default function Live() {
  useSeo({
    title: "Live demos — intakes, quote flows and booking paths | M.Heax",
    description:
      "Four working demos you can click: an immigration consultation intake in English and Arabic, a freight quote flow, and a boutique inn booking path. Self-initiated builds, not client work.",
    path: "/live",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Live demos
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Click the intake, not a screenshot.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          Each demo is the same build system pointed at a different decision: a consultation, a
          quote, or a booking. They are self-initiated builds — not paid client engagements — so you
          are judging the work itself, not a testimonial.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {demos.map((demo, i) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-sm text-[var(--color-gold)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-[var(--color-line)] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                    {demo.badge}
                  </span>
                </div>
                <h2 className="mt-6 font-display text-2xl font-medium text-[var(--color-paper)] transition-colors group-hover:text-[var(--color-gold)]">
                  {demo.name}
                </h2>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
                  {demo.decision}
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  {demo.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-[var(--color-line)] pt-4 text-sm font-medium text-[var(--color-paper)] transition-colors group-hover:text-[var(--color-gold)]">
                  Open demo
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </>
            );

            const className =
              "group flex flex-col rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6 transition-colors hover:border-[var(--color-gold)]";

            return demo.internal ? (
              <Link key={demo.name} to={demo.href} className={className}>
                {inner}
              </Link>
            ) : (
              <a
                key={demo.name}
                href={demo.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Want this for your firm
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)]">
              The immigration offer is one page, one intake, one consultation slot — live in 14
              days. The first two firms get the founding rate and become the first real case study.
            </p>
          </div>
          <Button to="/for-immigration-law" variant="primary">
            See the immigration offer
          </Button>
        </div>
      </Container>
    </div>
  );
}
