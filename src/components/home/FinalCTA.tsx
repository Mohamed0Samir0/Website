import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function FinalCTA() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-medium leading-tight text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            Send your page. I will send back the first thing I would change.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
            One message. One fix. No charge. If it makes sense, the page is $500 and live in 3 days.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              variant="primary"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Send my page
            </Button>
            <Button to="/live" variant="secondary">
              See a demo first
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
