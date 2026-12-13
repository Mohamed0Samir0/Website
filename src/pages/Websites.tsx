import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { SectionHeading } from "../components/ui/SectionHeading";

const audiences = [
  {
    title: "Immigration law firms",
    body: "Family petitions, removal defense, employment visas, humanitarian cases. The page asks three questions and sends the visitor to the right consultation — not a generic inbox.",
    primary: true,
  },
  {
    title: "Freight & logistics",
    body: "Forwarders, brokers and drayage operators. Lane pages, a quote form that asks for weight, commodity and ZIP codes, and a reference number the shipper can track.",
    primary: false,
  },
  {
    title: "Boutique hospitality",
    body: "Independent inns and guesthouses that lose bookings to the OTAs. Room detail, a direct-booking flow, and the local landmarks guests actually search for.",
    primary: false,
  },
];

const included = [
  "One page, short and clear",
  "Every word written for you",
  "Three easy questions",
  "A real time for the call",
  "Your answers come by email",
  "Works on a phone",
  "You own the page",
];

const packages = [
  {
    name: "The $500 page",
    price: "$500",
    listPrice: "$500",
    duration: "3 days",
    description: "One page, three easy questions, and real times for calls. You see it before you pay.",
    items: [
      "One page, short and clear",
      "Three easy questions",
      "A real time for the call",
      "Answers come to your email",
      "First three firms",
    ],
    featured: false,
    pilot: true,
  },
  {
    name: "The full page",
    price: "$1,500",
    listPrice: "$1,500",
    duration: "2 weeks",
    description: "The whole page, start to finish. More words, more pages, more time.",
    items: [
      "Everything in the $500 page",
      "More words and more pages",
      "Google Analytics",
      "Email alerts",
      "3 months of small edits",
    ],
    featured: true,
    pilot: false,
  },
  {
    name: "A full site",
    price: "$2,500",
    listPrice: "$2,500",
    duration: "2–3 weeks",
    description: "Five to seven pages. Every page has one clear next step.",
    items: ["5–7 pages", "One clear next step per page", "A booking form", "Analytics"],
    featured: false,
    pilot: false,
  },
  {
    name: "A web app",
    price: "$4,000",
    listPrice: "$4,000",
    duration: "3–5 weeks",
    description: "A tool, not a page. Logins, dashboards, data.",
    items: ["Logins", "Dashboards", "Data and integrations", "Built in React"],
    featured: false,
    pilot: false,
  },
];

const steps = [
  {
    number: "01",
    title: "You send your page",
    body: "Send the page you use now. Or just your firm name. That is all I need.",
  },
  {
    number: "02",
    title: "I build one page",
    body: "One page, three easy questions, real times for calls. Three days.",
  },
  {
    number: "03",
    title: "You look, then pay",
    body: "Open the link on your phone. If you like it, pay $500. If not, pay nothing.",
  },
];

const faqs = [
  {
    q: "Do you write the words?",
    a: "Yes. I write every word. You read it. You can change anything.",
  },
  {
    q: "Do you use WordPress, Framer, or React?",
    a: "Whatever fits. I pick one and tell you why. You own the page and the domain.",
  },
  {
    q: "Can it connect to my booking or my form?",
    a: "Yes. Your booking link, your form, or your email. Tell me what you use.",
  },
  {
    q: "What do you need from me?",
    a: "Your page, or just your firm name. And one person who can say yes. No photos? I use clean stock images.",
  },
  {
    q: "Do you guarantee more leads?",
    a: "No. I promise the page, the words, and the date. I do not promise a number of calls — that depends on your ads, your area, and your prices. What I can do is make sure every ready visitor has one clear next step.",
  },
  {
    q: "When do I pay?",
    a: "After you see the page and say yes. $500. No deposit. Pay by card, Payoneer, Wise or bank transfer.",
  },
];

export default function Websites() {
  useSeo({
    title: "Websites — one page, $500, live in 3 days | M.Heax",
    description:
      "One page. Three easy questions. A real time for the call. Live in 3 days for $500. You see it before you pay. If you do not like it, you pay nothing.",
    path: "/websites",
  });

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          Websites — one page, $500
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          One page that brings you calls.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          I build one page for your firm. Three easy questions. A real time for the call. Live in 3
          days. $500. You see it first — if you do not like it, you do not pay.
        </p>
        <p className="mt-4 text-sm font-medium text-[var(--color-gold)]">
          One missed client costs more than the page.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/#contact" variant="primary">
            Send my page
          </Button>
          <Button to="/work" variant="secondary">
            See the work
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--color-line)] pt-6 text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-paper-dim)]">
          <span>$500</span>
          <span>3 days</span>
          <span>You see it first</span>
          <span>You own it</span>
        </div>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Who it is for"
            title="Firms where one client is worth a lot."
            supporting="Immigration law is the focus now. The same page works for freight, hotels, clinics — any business where one client pays for the page many times over."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {audiences.map((item) => (
              <div
                key={item.title}
                className={`border p-6 ${item.primary ? "border-[var(--color-gold)] bg-[var(--color-ink-soft)]" : "border-[var(--color-line)]"}`}
              >
                {item.primary && (
                  <span className="mb-4 inline-block rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    Current focus
                  </span>
                )}
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="What is included"
            title="One project, one price, no hand-offs."
            supporting="Copy, design, build, and launch are one job. You are not coordinating a copywriter, a designer, and a developer."
          />
          <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {included.map((item) => (
              <li key={item} className="flex gap-3 border-t border-[var(--color-line)] pt-4 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <span className="text-[var(--color-gold)]">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="packages" className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Prices"
            title="Pick the smallest version that does the job."
            supporting="Start with the $500 page. You see it before you pay. If you want more later, the full page is $1,500."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className={`flex flex-col border p-6 ${
                  pkg.featured || pkg.pilot
                    ? "border-[var(--color-gold)] bg-[var(--color-ink-soft)]"
                    : "border-[var(--color-line)]"
                }`}
              >
                {(pkg.featured || pkg.pilot) && (
                  <span className="mb-4 w-fit rounded-full bg-[var(--color-gold)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-ink)]">
                    {pkg.pilot ? "Start here" : "Next step"}
                  </span>
                )}
                <h3 className="font-display text-2xl font-medium text-[var(--color-paper)]">{pkg.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-paper-dim)]">{pkg.description}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl text-[var(--color-paper)]">{pkg.price}</span>
                  <span className="text-xs text-[var(--color-paper-dim)]">/ project</span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--color-gold)]">{pkg.duration}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-[var(--color-paper-dim)]">
                      <span className="text-[var(--color-gold)]">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button to="/#contact" variant={pkg.featured ? "primary" : "secondary"} className="w-full justify-center">
                    Start my page
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 border border-[var(--color-gold)] bg-[var(--color-ink-soft)] p-6 md:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-gold)]">
              The simple rule
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-paper-dim)]">
              You see the page before you pay. If you do not like it, you pay nothing. No contract.
              No monthly fee. The page is yours.
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--color-paper-dim)]">
            The $500 price is for the first three firms. After that the page is $1,500.{" "}
            <a
              href="/for-immigration-law"
              className="text-[var(--color-paper)] underline decoration-[var(--color-gold)] underline-offset-4"
            >
              This is what it looks like for an immigration firm
            </a>
            .
          </p>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="How it works"
            title="Three steps. Three days."
            supporting="No meetings. No long forms. No contract. You see the page before you pay."
          />
          <div className="mt-12 flex flex-col">
            {steps.map((step) => (
              <div
                key={step.number}
                className="grid grid-cols-1 gap-4 border-t border-[var(--color-line)] py-8 last:border-b md:grid-cols-[100px_1fr_1.4fr] md:items-center md:gap-10"
              >
                <span className="font-display text-2xl text-[var(--color-gold)]">{step.number}</span>
                <h3 className="font-display text-xl font-medium text-[var(--color-paper)] md:text-2xl">{step.title}</h3>
                <p className="text-base leading-relaxed text-[var(--color-paper-dim)]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <SectionHeading
            eyebrow="Questions"
            title="What people ask before they say yes."
            supporting="If yours is not here, email Samir@mheax.com. I answer from Cairo — you get it before your morning."
          />
          <div className="mt-10 max-w-3xl">
            {faqs.map((item) => (
              <details key={item.q} className="group border-t border-[var(--color-line)] py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-base font-medium text-[var(--color-paper)]">
                  {item.q}
                  <span className="text-[var(--color-gold)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16 text-center">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-medium leading-tight text-balance text-[var(--color-paper)] sm:text-4xl md:text-5xl">
            Send your page. I&apos;ll send back the first thing I would change.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-paper-dim)]">
            One message. One fix. No charge. If it makes sense, the page is $500 and live in 3 days.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/#contact" variant="primary">Send my page</Button>
            <Button to="/work" variant="secondary">See the work</Button>
          </div>
        </section>
      </Container>
    </div>
  );
}
