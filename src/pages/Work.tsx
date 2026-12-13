import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { LiveBuilds } from "../components/home/LiveBuilds";
import { useSeo } from "../lib/seo";

export default function Work() {
  useSeo({
    title: "Work — four pages you can click | M.Heax",
    description:
      "Four working pages: immigration in English and Arabic, a freight quote and a hotel booking. My own builds, not client work. The first three firms get the $500 page.",
    path: "/work",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Work
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Four pages you can click.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          No paid client work yet. These are my own builds, so you are judging the page, not a
          testimonial. The first three firms get the $500 page and become the first case study. The
          older concept work sits in the archive, clearly separated.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/live" variant="primary">
            Open a demo
          </Button>
          <Button to="/for-immigration-law" variant="secondary">
            See the $500 page
          </Button>
        </div>
      </Container>

      <LiveBuilds />

      <Container>
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
              Archive
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)]">
              Strategy and creative concepts from outside the current niche — kept for reference, not
              as client work.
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
