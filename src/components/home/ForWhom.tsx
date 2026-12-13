import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const fits = [
  "You are a 2–10 lawyer immigration firm.",
  "Your clients call in English and in another language.",
  "You already pay for ads, or you rank on Google.",
  "Someone answers emails at night.",
];

const doesNotFit = [
  "You want a 20-page website this week.",
  "You need a full CRM or case management system.",
  "You have no traffic and no ads running.",
  "Nobody can approve a page in the next 7 days.",
];

export function ForWhom() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Who this is for"
          title="Built for firms that answer the phone at 9pm."
          supporting="If two of these sound like your week, this is for you. If not, I will tell you before you pay."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
              It fits if
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {fits.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--color-paper)]">
                  <span className="text-[var(--color-gold)]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[var(--color-line)] p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
              It does not fit if
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {doesNotFit.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  <span className="text-[var(--color-line)]">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
