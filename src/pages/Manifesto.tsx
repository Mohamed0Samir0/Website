import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const beliefs = [
  {
    title: "A website is a salesperson, not a brochure.",
    body: "If the page doesn't move someone toward a decision, it's decoration. Every section has a job: answer a question, remove a doubt, or make the next step obvious.",
  },
  {
    title: "The next step beats the feature list.",
    body: "Most sites list what the business does. The ones that convert make one action hard to miss — a booked call, an estimate, a consultation.",
  },
  {
    title: "The 9pm visitor is the real customer.",
    body: "The person who searches after hours is ready now. If the only path is a phone number and office hours, they try the next tab.",
  },
  {
    title: "One person, no hand-offs.",
    body: "The strategy, the copy, the design, and the build live in one head. Nothing gets lost between a copywriter, a designer, and a developer.",
  },
  {
    title: "Design is the argument, not the decoration.",
    body: "Type, space, hierarchy and proof are how the page makes its case. A beautiful page that asks the wrong question is a brochure with better lighting.",
  },
  {
    title: "AI is not the product. The outcome is.",
    body: "Automation is only worth it if it removes a real bottleneck — a missed enquiry, a manual follow-up, a queue nobody owns. The tool is the how, not the why.",
  },
];

export default function Manifesto() {
  useSeo({
    title: "Manifesto — most sites describe the work | M.Heax",
    description:
      "The beliefs behind every build, and the enemy this studio is pointed at: pages that describe the business instead of selling the next step.",
    path: "/manifesto",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Manifesto
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          Most sites describe the work. The best ones sell it.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I build for the moment a ready customer decides. That changes what the page says, what it
          asks for, and what it refuses to do.
        </p>

        <div className="mt-12 border-l-2 border-[var(--color-gold)] pl-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
            The enemy
          </p>
          <p className="mt-3 max-w-2xl font-display text-2xl leading-snug text-[var(--color-paper)] md:text-3xl">
            The brochure site that looks fine and books nobody.
          </p>
        </div>

        <div className="mt-20 flex flex-col">
          {beliefs.map((belief, i) => (
            <div
              key={belief.title}
              className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] py-8 last:border-b md:grid-cols-[80px_1fr_1.3fr] md:items-start md:gap-10"
            >
              <span className="font-display text-2xl text-[var(--color-gold)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-xl font-medium leading-snug text-[var(--color-paper)] md:text-2xl">
                {belief.title}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-paper-dim)]">{belief.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-[var(--color-line)] pt-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
              What this means in practice
            </p>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="border border-[var(--color-line)] p-5">
                <p className="text-sm font-medium text-[var(--color-paper)]">No templates</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  Every build starts from the customer and the offer, not a theme with the logo swapped.
                </p>
              </div>
              <div className="border border-[var(--color-line)] p-5">
                <p className="text-sm font-medium text-[var(--color-paper)]">No vanity redesigns</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  If the current site works and one page does not, fix the page. Do not rebuild for the
                  sake of it.
                </p>
              </div>
              <div className="border border-[var(--color-line)] p-5">
                <p className="text-sm font-medium text-[var(--color-paper)]">No lead-count promises</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  You see the page before you pay. I promise the page, the words and the date. Traffic
                  is a separate job.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 sm:flex-row">
            <Button to="/for-immigration-law" variant="primary">See the $500 page</Button>
            <Button to="/live" variant="secondary">Open a demo</Button>
          </div>
      </Container>
    </div>
  );
}
