import { Container } from "../ui/Container";
import { Button } from "../ui/Button";

export function About() {
  return (
    <section id="about" className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div>
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
              About
            </p>

            <img
              src="/images/about/mohamed-samir.jpg"
              alt="Mohamed Samir"
              className="aspect-[4/5] w-full border border-[var(--color-line)] object-cover"
            />

            <h2 className="mt-8 font-display text-3xl font-medium leading-tight text-[var(--color-paper)] md:text-4xl">
              Mohamed Samir
            </h2>
            <p className="mt-2 text-base text-[var(--color-paper-dim)]">
              One page at a time. Based in Cairo.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a href="mailto:Samir@mheax.com" className="text-sm text-[var(--color-paper)] hover:text-[var(--color-gold)]">
                Samir@mheax.com
              </a>
            </div>

            <div className="mt-10">
              <Button
                variant="secondary"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Work With Me
              </Button>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
            <p>I&apos;m Samir. I build one page at a time for immigration firms.</p>
            <p>
              Before this, I spent years in customer experience and travel operations. I watched
              people give up on a form, a queue, a phone tree. That is where I learned where a client
              leaves — long before a designer sees the page.
            </p>
            <p>
              Now I do one thing: one page, three questions, a real time on your calendar. I write
              it, build it, and put it live. You talk to me, not an account manager.
            </p>
            <p>I work from Cairo. You get answers before your morning.</p>
            <p className="border-l-2 border-[var(--color-gold)] pl-5 text-base font-medium uppercase tracking-[0.05em] text-[var(--color-paper)] md:text-lg">
              One page. One person. No agency.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
