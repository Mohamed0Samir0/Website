import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const signs = [
  {
    title: "Traffic goes up. The phone does not.",
    body: "People read the page. Nobody calls. That is not a traffic problem.",
  },
  {
    title: "They ask on the call what the page already says.",
    body: "The page is clear to you. It is not clear to a worried reader on a phone.",
  },
  {
    title: "Your form asks eight questions.",
    body: "You get two answers. The rest close the tab before they finish.",
  },
  {
    title: "A ready client emails at 9pm.",
    body: "You reply at 9am. By then they booked with the firm that answered first.",
  },
  {
    title: "Your competitor answers in Arabic.",
    body: "You answer in English, if they wait long enough to read it.",
  },
];

export function Signs() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="The test"
          title="Five signs the 9pm client goes somewhere else."
          supporting="You do not need all five. Two is enough to lose the case."
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-[var(--color-line)] bg-[var(--color-line)] md:grid-cols-2">
          {signs.map((sign, i) => (
            <div key={sign.title} className="flex gap-5 bg-[var(--color-ink)] p-6 md:p-8">
              <span className="font-display text-2xl leading-none text-[var(--color-gold)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium leading-snug text-[var(--color-paper)]">
                  {sign.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">{sign.body}</p>
              </div>
            </div>
          ))}
          <div className="flex flex-col justify-center bg-[var(--color-ink-soft)] p-6 md:p-8">
            <p className="text-sm leading-relaxed text-[var(--color-paper-dim)]">
              All five are the same problem: the page asks for a form, not for a time.
            </p>
            <p className="mt-3 text-sm font-medium text-[var(--color-gold)]">
              One page fixes it in three days.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
