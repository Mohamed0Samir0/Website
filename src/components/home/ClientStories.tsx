import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const demos = [
  {
    tag: "Immigration law",
    title: "Rivano — intake demo",
    body: "A three-question pre-screening intake that routes the visitor to the right consultation and a named slot — not a generic inbox.",
    href: "https://rivano.mheax.com/",
    cta: "View demo",
  },
  {
    tag: "Arabic-first",
    title: "Intake عربي — demo",
    body: "The same three questions in Arabic, right-to-left, ending on WhatsApp and a named slot. Built for firms with Arabic-speaking clients.",
    href: "/live/arabic-intake",
    cta: "Run the demo",
    internal: true,
  },
  {
    tag: "Freight forwarding",
    title: "Freight quote — demo",
    body: "A quote flow that captures mode, route, weight and commodity, and returns a reference number the shipper can track.",
    href: "https://freight.mheax.com/",
    cta: "View demo",
  },
  {
    tag: "Boutique hospitality",
    title: "Alder House — booking demo",
    body: "Rooms, availability and a direct booking path built around the stay, so the OTA tab is not the default.",
    href: "https://alder.mheax.com/",
    cta: "View demo",
  },
];

export function ClientStories() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Demos — not client work"
            title="Four builds you can click."
            supporting="Self-initiated builds, not paid engagements. Each one is the same system pointed at a different decision: a consultation, a quote, or a booking. The first two firms get the founding rate and become the first real case study."
          />
          <p className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
            4 live demos
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {demos.map((demo, i) => (
            <article
              key={demo.tag}
              className="flex flex-col rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-gold)]/50 font-display text-sm text-[var(--color-gold)]">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span className="rounded-full border border-[var(--color-line)] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                  {demo.tag}
                </span>
              </div>

              <p className="mt-6 text-[9px] uppercase tracking-[0.16em] text-[var(--color-gold)]">
                Demo build
              </p>
              <h3 className="mt-2 font-display text-xl font-medium leading-snug text-[var(--color-paper)]">
                {demo.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                {demo.body}
              </p>

              <a
                href={demo.href}
                target={demo.internal ? undefined : "_blank"}
                rel={demo.internal ? undefined : "noopener noreferrer"}
                className="group mt-6 inline-flex items-center gap-2 border-t border-[var(--color-line)] pt-4 text-sm font-medium text-[var(--color-paper)] transition-colors hover:text-[var(--color-gold)]"
              >
                {demo.cta}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
            </article>
          ))}
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-[var(--color-paper-dim)]">
          These are self-initiated demo builds, not paid client engagements. Casa Alfama and InPátio
          are concept builds in the archive. The founding rate is $1,000 (list $1,500) for the first
          two immigration firms — in exchange for the before-and-after numbers that become the first
          case study.
        </p>
      </Container>
    </section>
  );
}
