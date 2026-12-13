import { Container } from "../ui/Container";

export function FaceStrip() {
  return (
    <section className="border-t border-[var(--color-line)] py-10">
      <Container>
        <div className="flex items-center gap-5">
          <img
            src="/images/about/mohamed-samir.jpg"
            alt="Mohamed Samir"
            className="h-16 w-16 shrink-0 rounded-full border border-[var(--color-line)] object-cover object-[center_22%]"
          />
          <div className="min-w-0">
            <p className="text-sm leading-relaxed text-[var(--color-paper)]">
              I&apos;m Samir. I build one page at a time for immigration firms.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-paper-dim)]">
              Cairo · you get answers before your morning · one person, no agency
            </p>
          </div>
          <a
            href="/about"
            className="ml-auto hidden shrink-0 text-sm text-[var(--color-paper-dim)] underline decoration-[var(--color-line)] underline-offset-4 transition-colors hover:text-[var(--color-gold)] sm:block"
          >
            More about me
          </a>
        </div>
      </Container>
    </section>
  );
}
