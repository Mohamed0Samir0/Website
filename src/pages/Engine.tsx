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
    body: "Leads come from Maps exports, pasted rows or a paid enrichment file. One shape in, whatever the source.",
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
    body: "One atomic Postgres function claims the batch, picks the mailbox and applies the daily cap — so two runs can never double-send.",
  },
  {
    number: "05",
    title: "Catch the reply",
    body: "The inbox poller reads only real replies to real sends, plus bounces and one-click opt-outs. Everything else is noise and is dropped.",
  },
  {
    number: "06",
    title: "Tell me",
    body: "A reply, a lead or a dead engine produces an alert. The system is not allowed to fail quietly.",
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
      "M.Heax runs on the same system it builds for clients: lead sourcing, verification, sequencing, a Postgres send queue, reply classification and intake routing. Here are the live numbers.",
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
          I do not have a client logo wall yet. What I have is the machine: a CRM, a send queue, an
          inbox poller, an intake and the alerts around them — running on my own pipeline, every day,
          with the numbers on this page read live from Postgres.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button to="/for-ai-automation" variant="primary">
            See the automation offer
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
              in the last 30 days — first-party, no third-party analytics script.
            </p>
          )}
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
                <li>— The send queue holds daily caps and send windows in Postgres, not in a workflow.</li>
                <li>— Replies, bounces and opt-outs are separated before anyone reads the inbox.</li>
                <li>— Every number above survives a restart, a redeploy and a closed laptop.</li>
              </ul>
            </div>
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-[var(--color-gold)]">
                What it does not prove
              </p>
              <ul className="space-y-3 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                <li>— That a firm has paid for it yet. No client case study exists — that is the honest gap.</li>
                <li>— That cold email fixes a weak offer. It moves the problem faster, nothing more.</li>
                <li>— That your pipeline will look like mine. Yours starts with your list and your market.</li>
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-[var(--color-paper-dim)]">
                The first two firms get the founding rate and become the real case study — before and
                after, with the numbers.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-line)] pt-10 md:flex-row md:items-center">
          <p className="max-w-xl text-base leading-relaxed text-[var(--color-paper-dim)]">
            If you want the same engine pointed at your enquiries, the first step is a map of where a
            ready client stops moving.
          </p>
          <Button to="/for-ai-automation" variant="primary">
            See how a build runs
          </Button>
        </div>
      </Container>
    </div>
  );
}
