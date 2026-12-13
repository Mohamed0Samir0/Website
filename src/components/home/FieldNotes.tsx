import { Link } from "react-router-dom";
import { Container } from "../ui/Container";

const notes = [
  {
    eyebrow: "Manifesto",
    title: "Most sites describe the work. The best ones sell it.",
    body: "The beliefs behind every build — and the enemy this studio is pointed at.",
    href: "/manifesto",
    cta: "Read the manifesto",
  },
  {
    eyebrow: "Field notes",
    title: "The 9pm gap: why immigration firm websites lose the ready client.",
    body: "Five patterns that show up again and again, and what the fix looks like.",
    href: "/research/9pm-gap",
    cta: "Read the research",
  },
];

export function FieldNotes() {
  return (
    <section className="border-t border-[var(--color-line)] py-20 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {notes.map((note) => (
            <Link
              key={note.href}
              to={note.href}
              className="group flex flex-col border border-[var(--color-line)] p-6 transition-colors hover:border-[var(--color-gold)] md:p-8"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
                {note.eyebrow}
              </p>
              <h3 className="mt-4 max-w-md font-display text-2xl leading-snug text-[var(--color-paper)] transition-colors group-hover:text-[var(--color-gold)] md:text-3xl">
                {note.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--color-paper-dim)]">
                {note.body}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-paper)]">
                {note.cta}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
