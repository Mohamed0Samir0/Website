import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "You send your page",
    description: "Send the page you use now. Or just your firm name. That is all I need.",
  },
  {
    number: "02",
    title: "I build one page",
    description: "One page, three easy questions, and real times for calls. Three days.",
  },
  {
    number: "03",
    title: "You look, then pay",
    description: "I send you a link. Open it on your phone. If you like it, you pay $400. If not, you pay nothing.",
  },
];

export function HowIWork() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Three steps. Three days."
          supporting="No meetings. No long forms. No contract. You see the page before you pay."
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="border-t border-[var(--color-line)] pt-6">
              <span className="font-display text-2xl text-[var(--color-gold)]">{step.number}</span>
              <h3 className="mt-4 font-display text-xl font-medium text-[var(--color-paper)] md:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-paper-dim)]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
