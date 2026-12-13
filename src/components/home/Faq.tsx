import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";

const faqs = [
  {
    q: "What if I do not like it?",
    a: "You do not pay. I send a link first. Open it on your phone. If it is not right, say no.",
  },
  {
    q: "Do I get the page before I pay?",
    a: "You see it on a preview link on my server. It moves to your domain, and the files become yours, when you pay.",
  },
  {
    q: "How fast is it?",
    a: "Three days from when I have your logo and one sentence about your firm.",
  },
  {
    q: "Do I need a new website?",
    a: "No. This is one page. It can sit next to your site, or be the page your ads point to.",
  },
  {
    q: "How do the answers reach me?",
    a: "By email. The name, the phone, what they need, and the time they picked.",
  },
  {
    q: "Does it work with my calendar?",
    a: "Yes. Your booking link, or a simple form that emails you. I set it up.",
  },
  {
    q: "Why $500?",
    a: "The first three firms get $500 and give me a testimonial and a case study. After that, the page is $1,500.",
  },
  {
    q: "Do you promise more clients?",
    a: "No. I promise the page, the words, and the date. More clients come from your traffic and your prices.",
  },
];

export function Faq() {
  return (
    <section className="border-t border-[var(--color-line)] py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Questions"
          title="What people ask before they say yes."
          supporting="If your question is not here, send it. I answer the same day."
        />

        <div className="mt-14 max-w-3xl">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group border-t border-[var(--color-line)] py-5 last:border-b"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-base font-medium text-[var(--color-paper)] marker:content-none">
                <span>{item.q}</span>
                <span className="mt-0.5 shrink-0 text-[var(--color-gold)] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
