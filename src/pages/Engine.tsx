import { useEffect, useState } from "react";
import { Container } from "../components/ui/Container";
import { Button } from "../components/ui/Button";
import { useSeo } from "../lib/seo";
import { rpc } from "../lib/supabase";

interface EngineStats {
  contacts: number;
  companies: number;
  sends_total: number;
  sends_30d: number;
  campaigns: number;
  mailboxes: number;
  replies: number;
  suppressed: number;
  intake_leads: number;
  page_views: number;
  page_views_30d: number;
  since: string | null;
}

const steps = [
  {
    number: "01",
    title: "Source",
    body: "Leads come from Maps exports, pasted rows, or a paid enrichment file. One shape in, whatever the source.",
  },
  {
    number: "02",
    title: "Verify",
    body: "Every address is checked before it is allowed near a mailbox. An unverified list is a burned domain.",
  },
  {
    number: "03",
    title: "Enroll",
    body: "A contact becomes an enrollment, with a niche, a timezone and the step it is on. Nothing is sent by hand.",
  },
  {
    number: "04",
    title: "Send",
    body: "One Postgres function claims the batch, picks the mailbox and applies the daily cap, so two runs can never double-send.",
  },
  {
    number: "05",
    title: "Catch the reply",
    body: "The inbox poller keeps only real replies to real sends, plus bounces and one-click opt-outs. The rest is noise and is dropped.",
  },
  {
    number: "06",
    title: "Tell me",
    body: "A reply, a lead, or a dead engine sends an alert to email and Telegram. The system is not allowed to fail quietly.",
  },
];

const shots = [
  {
    src: "/images/engine/crm-contacts.jpg",
    label: "The list",
    title: "851 contacts, checked before anything is sent.",
    body: "Every row has a niche, a source and a channel. Names and emails are blurred here; the count is not.",
    alt: "CRM contacts screen showing 851 firms with niche, status and source",
  },
  {
    src: "/images/engine/crm-pipeline.jpg",
    label: "The pipeline",
    title: "A reply becomes a deal, not a note in an inbox.",
    body: "One active deal at $500, sitting in the stage it belongs to. If nobody follows up, the board shows it.",
    alt: "CRM dashboard showing pipeline value of $500 and the stage distribution",
  },
  {
    src: "/images/engine/crm-imports.jpg",
    label: "The list intake",
    title: "1,452 rows imported. 0 skipped, 0 failed.",
    body: "Every list lands with a row count, so a broken import cannot look like an empty pipeline.",
    alt: "CRM imports screen showing four completed import batches",
  },
];

function n(value: number | undefined): string {
  if (value === undefined || value === null) return "—";
  return new Intl.NumberFormat("en-US").format(value);
}

export default function Engine() {
  useSeo({
    title: "The engine — the system this site runs on | M.Heax",
    description:
      "The CRM, the queue, the inbox and the intake behind M.Heax, with real screens and numbers read live from Postgres. Names blurred, numbers unchanged.",
    path: "/engine",
  });

  const [stats, setStats] = useState<EngineStats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    rpc<EngineStats>("engine_stats", {})
      .then((s) => {
        if (alive) setStats(s);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  const months =
    stats?.since
      ? Math.max(
          1,
          Math.round((Date.now() - new Date(stats.since).getTime()) / (1000 * 60 * 60 * 24 * 30))
        )
      : null;

  const live = [
    { value: n(stats?.contacts), label: "leads sourced" },
    { value: n(stats?.companies), label: "companies mapped" },
    { value: n(stats?.sends_total), label: "emails sent by the queue" },
    { value: n(stats?.campaigns), label: "sequences run" },
    { value: n(stats?.mailboxes), label: "mailboxes on caps" },
    { value: n(stats?.replies), label: "replies caught" },
    { value: months ? `${months} mo` : "—", label: "running unattended" },
  ];

  return (
    <div className="pb-28 pt-36 md:pt-44">
      <Container>
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
          The engine
        </p>
        <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.08] text-balance text-[var(--color-paper)] sm:text-5xl md:text-6xl">
          This site runs on the system I sell.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-paper-dim)] md:text-xl">
          No client logo wall yet. What I have is the machine: a list, a send queue, an inbox, an
          intake, and the alerts around them. It runs on my own pipeline every day. The numbers below
          are read from the database when this page loads.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/for-immigration-law" variant="primary">
            See the $500 page
          </Button>
          <Button to="/live" variant="secondary">
            Open a demo
          </Button>
        </div>

        <section className="mt-16 border-t border-[var(--color-line)] pt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--color-gold)]">
              Live from the database
            </p>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[var(--color-paper-dim)]">
              {stats
                ? "read on page load — no cached screenshot"
                : failed
                  ? "database unreachable — numbers hidden rather than faked"
                  : "reading…"}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {live.map((item) => (
              <div key={item.label}>
                <p className="font-display text-3xl text-[var(--color-paper)] md:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 text-[10px] uppercase leading-relaxed tracking-[0.16em] text-[var(--color-paper-dim)]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {stats && stats.page_views > 20 && (
            <p className="mt-8 text-xs leading-relaxed text-[var(--color-paper-dim)]">
              {n(stats.page_views)} page views logged in the same database, {n(stats.page_views_30d)}{" "}
              in the last 30 days. First-party, no third-party analytics script.
            </p>
          )}
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            Inside the engine
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] sm:text-4xl">
            The screens behind the numbers.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
            Real screens from my own CRM. Names, emails and phone numbers are blurred. The numbers
            are unchanged, including the ones that are not flattering.
          </p>

          <div className="mt-12 space-y-16">
            {shots.map((shot) => (
              <figure key={shot.src}>
                <div className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-soft)]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="block w-full"
                  />
                </div>
                <figcaption className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[200px_1fr] md:items-start md:gap-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--color-gold)]">
                    {shot.label}
                  </p>
                  <div>
                    <h3 className="font-display text-2xl font-medium leading-snug text-[var(--color-paper)]">
                      {shot.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--color-paper-dim)]">
                      {shot.body}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
            What actually runs
          </p>
          <h2 className="max-w-3xl font-display text-3xl font-medium leading-[1.15] text-balance text-[var(--color-paper)] sm:text-4xl">
            Six steps, one queue, no one remembering anything.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-line)] sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="bg-[var(--color-ink-soft)] p-6">
                <p className="font-display text-sm text-[var(--color-gold)]">{step.number}</p>
                <h3 className="mt-3 font-display text-xl font-medium text-[var(--color-paper)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 border-t border-[var(--color-line)] pt-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                What this proves
              </p>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <li>— The intake on this site is the same function a client gets, not a mockup.</li>
                <li>— Daily caps and send windows live in Postgres, not in a workflow someone edits.</li>
                <li>— Replies, bounces and opt-outs are separated before anyone reads an inbox.</li>
                <li>— Every number above survives a restart, a redeploy and a closed laptop.</li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                What it does not prove
              </p>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <li>— That a firm has paid for it yet. There is no client case study, and that is the honest gap.</li>
                <li>— That cold email fixes a weak offer. It moves the problem faster, nothing more.</li>
                <li>— That your pipeline will look like mine. Yours starts with your list and your market.</li>
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                The first three firms get the $500 page and become the first case study — before and
                after, with the numbers.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)]">
            If you want this pointed at your firm, start with the page. It is the smallest piece of
            the system, and you see it before you pay.
          </p>
          <Button to="/for-immigration-law" variant="primary">
            See the $500 page
          </Button>
        </div>
      </Container>
    </div>
  );
}
