import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";

const findings = [
  {
    title: "The only next step is a phone number",
    body: "Practice areas, credentials, attorney bios — then one phone number and office hours. A ready client at 9pm has nowhere to go.",
  },
  {
    title: "The form asks for too much",
    body: "Eight fields before a callback is a test, not an intake. Most people leave before the third field — especially someone with a court date.",
  },
  {
    title: "Practice areas don't route anyone",
    body: "Family, removal, employment and humanitarian cases sit in one menu. The page explains the law but never asks what the visitor needs.",
  },
  {
    title: "There is no after-hours path",
    body: "A calendar, a named slot, or even a clear 'we reply by 9am' is missing. The visitor has no idea what happens after they submit.",
  },
  {
    title: "Proof sits far from the button",
    body: "Reviews, results and credentials live on another page. At the moment of decision, the visitor is asked to trust a form.",
  },
];

export default function Research() {
  useSeo({
    title: "The 9pm gap — why immigration firm websites lose the ready client | M.Heax",
    description:
      "Five patterns that show up again and again on immigration firm websites, and what the fix looks like.",
    path: "/research/9pm-gap",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Field notes · Immigration law
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          The 9pm gap: why immigration firm websites lose the ready client.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          A review of immigration firm websites across the US, UK and Canada — plus the intake patterns
          behind the demo builds. The same five gaps showed up again and again.
        </p>

        <div className="mt-12 border-l-2 border-[var(--color-gold)] pl-6">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
            The setup
          </p>
          <p className="mt-3 max-w-2xl font-display text-2xl leading-snug text-[var(--color-paper)] md:text-3xl">
            Someone searches “marriage green card lawyer” at 9pm. They find three firms. They book
            whichever one makes the next step obvious.
          </p>
        </div>

        <div className="mt-20 flex flex-col">
          {findings.map((finding, i) => (
            <div
              key={finding.title}
              className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] py-8 last:border-b md:grid-cols-[80px_1fr_1.3fr] md:items-start md:gap-10"
            >
              <span className="font-display text-2xl text-[var(--color-gold)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-xl font-medium leading-snug text-[var(--color-paper)] md:text-2xl">
                {finding.title}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-paper-dim)]">{finding.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 border-t border-[var(--color-line)] pt-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
            What the fix looks like
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-[var(--color-line)] p-5">
              <p className="text-sm font-medium text-[var(--color-paper)]">Three questions, not eight fields</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                What they need, where they are, how soon. That is enough to route the case.
              </p>
            </div>
            <div className="border border-[var(--color-line)] p-5">
              <p className="text-sm font-medium text-[var(--color-paper)]">A named slot, not a callback promise</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                Show the consultation type, the length and a real time. The visitor knows what happens next.
              </p>
            </div>
            <div className="border border-[var(--color-line)] p-5">
              <p className="text-sm font-medium text-[var(--color-paper)]">Proof next to the action</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                Reviews, languages and a real person within sight of the button — not three pages away.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 sm:flex-row">
          <Button to="/for-immigration-law" variant="primary">See the immigration offer</Button>
          <Button href="https://rivano.mheax.com/" target="_blank" variant="secondary">Run the intake demo</Button>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-[var(--color-paper-dim)]">
          Method: a review of publicly visible immigration firm websites and intake paths, plus the
          patterns from the demo builds. No firm is named. The point is the pattern, not any one site.
        </p>
      </Container>
    </div>
  );
}
