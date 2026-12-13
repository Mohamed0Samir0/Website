import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { SectionHeading } from "../components/ui/SectionHeading";
import { WorkCard } from "../components/home/WorkCard";
import { caseStudies } from "../data/work";

const conceptBuilds = [
  {
    name: "Casa Alfama",
    type: "Eight-room guesthouse · Lisbon",
    href: "https://mheax-client-casa-alfama-site.mheax-studio.workers.dev",
    image: "/images/work/casa-alfama.jpeg",
  },
  {
    name: "InPátio",
    type: "Five-room guesthouse · Porto",
    href: "https://mheax-client-inpatio.mheax-studio.workers.dev",
    image: "/images/work/inpatio.jpeg",
  },
];

export default function Archive() {
  useSeo({
    title: "Archive — concept work, honestly labelled | M.Heax",
    description:
      "Strategy and creative concepts from outside the current niche, kept for reference and clearly separated from client work.",
    path: "/archive",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Archive
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Concept work, kept honestly labelled.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          These are strategy and design explorations, not paid client engagements. They show how the
          thinking works outside immigration law. The current client work and live demos are on the{" "}
          <a href="/work" className="text-[var(--color-paper)] underline decoration-[var(--color-gold)] underline-offset-4">
            work page
          </a>
          .
        </p>
        <div className="mt-10">
          <Button to="/work" variant="secondary">
            Back to client work
          </Button>
        </div>
      </Container>

      <section className="mt-24 border-t border-[var(--color-line)] py-20">
        <Container>
          <SectionHeading
            eyebrow="Concept builds"
            title="Hospitality concepts"
            supporting="Booking-first layouts for independent guesthouses. Kept as concept work — no client relationship is implied."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {conceptBuilds.map((build) => (
              <a
                key={build.name}
                href={build.href}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-gold)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--color-ink)]">
                  <img
                    src={build.image}
                    alt={`${build.name} concept build`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-gold)]">
                    Concept
                  </p>
                  <h3 className="mt-2 font-display text-xl font-medium text-[var(--color-paper)] group-hover:text-[var(--color-gold)]">
                    {build.name}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[var(--color-paper-dim)]">
                    {build.type}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--color-line)] py-20">
        <Container>
          <SectionHeading
            eyebrow="Creative strategy"
            title="Messaging concepts"
            supporting="Customer insight, angle, big idea and copy for brands outside the current niche."
          />
          <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:gap-8">
            {caseStudies.map((project, i) => (
              <WorkCard key={project.slug} project={project} index={i} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
