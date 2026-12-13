import { Container } from "../ui/Container";

const proof = [
  { value: "$500", label: "one page" },
  { value: "3 days", label: "start to live" },
  { value: "1 person", label: "no hand-offs" },
  { value: "3", label: "firms at this price" },
];

export function ProofBar() {
  return (
    <section className="border-y border-[var(--color-line)] bg-[var(--color-ink-soft)]/40">
      <Container>
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 py-6 md:grid-cols-4 md:py-7">
          {proof.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="font-display text-2xl text-[var(--color-paper)]">{item.value}</span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
