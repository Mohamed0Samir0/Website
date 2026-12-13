import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { ClientStories } from "../components/home/ClientStories";
import { LiveBuilds } from "../components/home/LiveBuilds";
import { useSeo } from "../lib/seo";

export default function Work() {
  useSeo({
    title: "Work — live demos and concept builds | M.Heax",
    description:
      "Four working demos: an immigration consultation intake in English and Arabic, a freight quote flow, and a boutique inn booking path. Self-initiated builds, honestly labelled.",
    path: "/work",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Work
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Client work and clickable demos.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          Four live demos and concept builds — websites, intakes, and booking paths. No paid client
          work yet: the first two firms get the founding rate. The older concept work sits in the
          archive, clearly separated.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/for-immigration-law" variant="primary">
            See the immigration offer
          </Button>
          <Button to="/archive" variant="secondary">
            View the archive
          </Button>
        </div>
      </Container>

      <ClientStories />
      <LiveBuilds />

      <Container>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Archive
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)]">
              Strategy and creative concepts from outside the current niche — kept for reference,
              not as client work.
            </p>
          </div>
          <Button to="/archive" variant="secondary">
            Open the archive
          </Button>
        </div>
      </Container>
    </div>
  );
}
