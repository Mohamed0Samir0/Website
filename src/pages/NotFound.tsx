import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

export default function NotFound() {
  useSeo({
    title: "Page not found | M.Heax",
    description: "That page does not exist. The work, the demos and the offers are one click away.",
    path: "/404",
    noindex: true,
  });

  return (
    <div className="pb-28 pt-40 md:pt-48">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          404
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          This page moved, or never existed.
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
          The demos, the immigration offer and the AI &amp; automation offer are all still here.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button to="/live" variant="primary">
            Open the live demos
          </Button>
          <Button to="/" variant="secondary">
            Back to the start
          </Button>
        </div>
      </Container>
    </div>
  );
}
