import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const whatIDo = ["One page", "The words", "The build", "The form", "Go live"];

export default function About() {
  useSeo({
    title: "About Mohamed Samir — one page at a time | M.Heax",
    description:
      "I build one page at a time for firms where one client is worth a lot. I write it, build it, and put it live. Based in Cairo, one person, no agency.",
    path: "/about",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          About
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.1] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Mohamed Samir
        </h1>
        <p className="mt-3 text-lg text-[var(--color-paper-dim)]">
          One page at a time. Based in Cairo.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.3fr] md:gap-20">
          <div>
            <img
              src="/images/about/mohamed-samir.jpg"
              alt="Mohamed Samir"
              className="aspect-[4/5] w-full border border-[var(--color-line)] object-cover"
            />
            <div className="mt-8 flex flex-col gap-3">
              <a href="mailto:Samir@mheax.com" className="text-sm text-[var(--color-paper)] hover:text-[var(--color-gold)]">
                Samir@mheax.com
              </a>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button to="/#contact" variant="primary">Start my page</Button>
                <Button to="/work" variant="secondary">See the work</Button>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
            <p>I&apos;m Samir. I build one page at a time for firms where one client is worth a lot.</p>
            <p>
              Before this, I spent years in customer experience and travel operations. I watched
              people give up on a form, a queue, a phone tree. That is where I learned where a client
              leaves — long before a designer sees the page.
            </p>
            <p>
              Now I do one thing: one page, three questions, a real time on your calendar. I write
              it, build it, and put it live.
            </p>
            <p>I work from Cairo. You get answers before your morning.</p>
            <p className="border-l-2 border-[var(--color-gold)] pl-5 text-base font-medium uppercase tracking-[0.05em] text-[var(--color-paper)] md:text-lg">
              One page. One person. No agency.
            </p>
          </div>
        </div>

        <div className="mt-32 border-t border-[var(--color-line)] pt-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            The studio
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            M.Heax is one person, and that is the point.
          </h2>

          <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed text-[var(--color-paper-dim)]">
            <p>
              I write the page, design it, build it, and put it live. No template, no hand-off, no
              account manager between you and the work.
            </p>
            <p>
              I work with firms where one client pays for the page many times over. A better page pays
              for itself with one case.
            </p>
            <p>
              Fixed price, fixed date, one person. Most pages are live in 3 days, and you see the page
              before you pay.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {whatIDo.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[var(--color-line)] px-3.5 py-1.5 text-xs text-[var(--color-paper-dim)]"
              >
                {s}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Button to="/#contact">Start my page</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
