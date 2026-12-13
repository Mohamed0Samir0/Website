import { Link } from "react-router-dom";
import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

interface Build {
  name: string;
  location: string;
  type: string;
  image: string;
  href: string;
  note: string;
  internal?: boolean;
  label: string;
  badge: "Concept" | "Live demo";
}

const builds: Build[] = [
  {
    name: "Case Path Finder",
    location: "Live product demo",
    type: "Immigration consultation intake",
    image: "/images/work/immigration-case-path.jpg",
    href: "/live/immigration-case-path",
    note: "Three questions route a visitor to the right consultation and a named slot.",
    internal: true,
    label: "mheax.com/live/immigration-case-path",
    badge: "Live demo",
  },
  {
    name: "Intake عربي",
    location: "Live product demo",
    type: "Arabic-first consultation intake",
    image: "/images/work/arabic-intake.jpg",
    href: "/live/arabic-intake",
    note: "The same three questions, right-to-left, ending on WhatsApp and a named slot.",
    internal: true,
    label: "mheax.com/live/arabic-intake",
    badge: "Live demo",
  },
  {
    name: "Freight Quote Page",
    location: "Live product demo",
    type: "Freight forwarding intake",
    image: "/images/work/freight-quote.jpg",
    href: "/live/freight-quote",
    note: "Mode, route, Incoterm and HS code — a quote request that ends in a reference number.",
    internal: true,
    label: "mheax.com/live/freight-quote",
    badge: "Live demo",
  },
  {
    name: "Alder House Inn",
    location: "Savannah, USA",
    type: "Boutique inn booking flow",
    image: "/images/work/alder-demo.jpg",
    href: "https://alder.mheax.com/",
    note: "Rooms, availability and a direct booking path — without the OTA tab.",
    label: "alder.mheax.com",
    badge: "Live demo",
  },
];

function BuildLink({
  build,
  className,
  children,
}: {
  build: Build;
  className: string;
  children: React.ReactNode;
}) {
  if (build.internal) {
    return (
      <Link to={build.href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={build.href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

export function LiveBuilds() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Demos"
            title="Click the intake, not a screenshot."
            supporting="Four live demos: an immigration intake in English and Arabic, a freight quote flow, and a boutique hotel booking path. Same process — research, copy, design, QA, launch."
          />
          <p className="shrink-0 text-[11px] uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
            4 live demos
          </p>
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--color-paper-dim)]">
          All four demos are live and clickable. Each one is the same build system applied to a
          different decision: a consultation, a quote, or a booking.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {builds.map((build) => (
            <BuildLink
              key={build.name}
              build={build}
              className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] transition-colors duration-300 hover:border-[var(--color-gold)]"
            >
              <div className="flex items-center gap-2 border-b border-[var(--color-line)] px-3.5 py-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3a342d]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#3a342d]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#3a342d]" />
                <span className="ml-1.5 truncate text-[9px] tracking-wide text-[var(--color-paper-dim)]">
                  {build.label}
                </span>
                <span className="ml-auto flex shrink-0 items-center gap-1 rounded-full border border-[var(--color-gold)]/40 px-2 py-0.5 text-[8px] font-medium uppercase tracking-[0.14em] text-[var(--color-gold)]">
                  <span className="h-1 w-1 rounded-full bg-[var(--color-gold)]" />
                  {build.badge}
                </span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-ink)]">
                <img
                  src={build.image}
                  alt={`${build.name} ${build.badge.toLowerCase()}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/50 via-transparent to-transparent" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[var(--color-ink)]/70 px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--color-paper)] backdrop-blur">
                  {build.location}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div>
                  <h3 className="font-display text-xl font-medium text-[var(--color-paper)] transition-colors group-hover:text-[var(--color-gold)]">
                    {build.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                    {build.type}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">{build.note}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[var(--color-paper)] transition-colors group-hover:text-[var(--color-gold)]">
                  {build.badge === "Concept" ? "View concept" : "Open live demo"}
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </BuildLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
