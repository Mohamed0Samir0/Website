import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: "url('/images/hero-texture.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/40 via-[var(--color-ink)]/80 to-[var(--color-ink)]" />

      <Container className="relative">
        <div className="animate-fade-up max-w-4xl">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-[var(--color-gold)]">
            M.Heax — one page for immigration firms
          </p>
          <h1 className="font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl lg:text-[4.2rem]">
            The 9pm client books a call — not another firm.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
            One page for your firm. Three questions, then a real time on your calendar. Live in 3
            days. $500. You see it first.
          </p>
          <p className="mt-4 text-sm font-medium text-[var(--color-gold)]">
            One missed consultation costs more than the page.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              variant="primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Start the $500 pilot
            </Button>
            <Button to="/work" variant="secondary">View the work</Button>
          </div>

          <a
            href="/for-immigration-law"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-gold)] transition-colors hover:text-[var(--color-gold-soft)]"
          >
            For immigration law firms — the $500 page, live in 3 days
            <span aria-hidden="true">→</span>
          </a>

          <p className="mt-10 text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-paper-dim)]">
            Copy, design, build, automation. One person.
          </p>
        </div>
      </Container>
    </section>
  );
}
