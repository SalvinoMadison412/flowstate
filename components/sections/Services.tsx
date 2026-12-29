"use client";

import { Section, SectionHeading, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import {
  IconBroadcast,
  IconLoop,
  IconPencil,
  IconCheck,
  IconArrowRight,
} from "@/components/ui/icons";

type Service = {
  id: string;
  kicker: string;
  title: string;
  positioning: string;
  covers: string[];
  differentiator: string;
  cta: { label: string; href: string };
  Icon: (p: { className?: string }) => JSX.Element;
};

const SERVICES: Service[] = [
  {
    id: "workflow-automation",
    kicker: "Workflow automation",
    title: "Workflow Automation",
    positioning:
      "Manpower is expensive and unreliable — it scales linearly and errors quietly. We map every process that eats your team's hours and rebuild it as an AI workflow, so the output holds steady while the labor behind it drops to a fraction.",
    covers: [
      "An audit of the repetitive work that eats your team's day, automated first",
      "Lead follow-up, booking, data entry and reporting that run without a human in the loop",
      "Connecting the tools you already use, so nothing gets copy-pasted between them",
      "Workflows built around how your business actually runs, not a template",
      "Illustrative: a brand that spent three full-time equivalents on back-office entry and follow-up runs the same volume on under one — measured in hours returned per week. (Illustrative scenario, not a client result.)",
    ],
    differentiator:
      "We price the result, not the effort: if a workflow doesn't cut hours and cost, it isn't shipped.",
    cta: { label: "Recover your team's hours", href: "/contact" },
    Icon: IconPencil,
  },
  {
    id: "demand-capture",
    kicker: "Demand",
    title: "AI-Powered Demand Capture",
    positioning:
      "Your spend should buy pipeline, not impressions. We run AI-driven bidding, creative and attribution across Meta, Google, SEO and GEO, wired to your CRM so you track cost-per-customer — not cost-per-click.",
    covers: [
      "AI bidding and creative optimisation across Meta and Google",
      "SEO and GEO: where customers search, and where AI answers get your name",
      "Attribution that follows the customer to the CRM, not the click",
      "Cost-per-customer reporting, assembled automatically",
      "Spend redirected to the regions, offers and angles that actually convert",
      "Illustrative: a 3-location service brand cut cost-per-qualified-lead by redirecting spend to what converted — not what looked good in the dashboard. (Illustrative scenario, not a client result.)",
    ],
    differentiator:
      "Applied, not ad hoc: every campaign is wired to the numbers you actually track, by a former S&P Global data analyst who measures before he builds.",
    cta: { label: "Find where your spend leaks", href: "/contact" },
    Icon: IconLoop,
  },
  {
    id: "lead-response",
    kicker: "Lead response",
    title: "Speed-to-Lead & Sales Automation",
    positioning:
      "The first responder wins; the leads that wait are lost. We build the AI layer that answers every inquiry in seconds, qualifies it and books it — then runs the follow-up sequence until it converts or is disqualified.",
    covers: [
      "Every inquiry answered in seconds, 24/7, in the customer's language",
      "Qualification and booking straight into your calendar and CRM",
      "Sequenced follow-up that re-engages dormant CRM lists",
      "Pipeline scoring so your team works the leads most likely to close",
      "Customer win-back: the accounts about to churn get flagged before they leave",
      "Illustrative: a law firm's inbound inquiries answered within seconds and booked straight to the attorney's calendar — no more &ldquo;we&rsquo;ll get back to you&rdquo; that loses cases. (Illustrative scenario, not a client result.)",
    ],
    differentiator:
      "Built by the founder around how your sales process actually runs, not bolted on as a separate project.",
    cta: { label: "Stop losing leads to slow follow-up", href: "/contact" },
    Icon: IconBroadcast,
  },
  {
    id: "voice-agents",
    kicker: "Voice",
    title: "AI Voice Agents",
    positioning:
      "An agent that answers, books and qualifies calls — day or night. Best fit for multi-location teams (3+ branches) or brands with 6k+ followers. We can have a live agent you can call within the first week.",
    covers: [
      "Answers your line around the clock, in the caller's language",
      "Takes bookings and captures details, routes the urgent to a person",
      "Connects to the booking and CRM tools you already use",
      "Honest scoping: it earns its place at real call volume — that's the bar above",
    ],
    differentiator:
      "Built and tuned by the founder for your business, not a generic template. You talk to the person who builds it.",
    cta: { label: "See a sample call", href: "/voice-agent" },
    Icon: IconBroadcast,
  },
];

const CATALOG = [
  { title: "Customer win-back & retention", body: "At-risk accounts flagged early; the save sequence runs itself." },
  { title: "Support deflection", body: "Routine inquiries resolved by AI; anything it can't handle escalates to a person with the full context attached." },
  { title: "Review & reputation automation", body: "Reviews requested, collected and answered, on a schedule you never have to think about." },
  { title: "Booking & no-show management", body: "Reminders, reschedules and slot filling, handled without a human touching it." },
  { title: "Reports that build themselves", body: "Live pipelines and dashboards that assemble the report itself, with analyst-grade checks." },
];

export function Services() {
  return (
    <Section id="services">
      <SectionLabel>What we do</SectionLabel>
      <SectionHeading as="h1" className="mt-4 max-w-3xl">
        The catalog grows with every engagement.
      </SectionHeading>
      <p className="mt-5 max-w-2xl text-lg text-text-secondary">
        From the workflows that cut manpower to a fraction, to the demand that
        funds everything &mdash; each service stands on its own. Either way,
        you work with the people who build it.
      </p>

      <div className="mt-14 flex flex-col gap-4">
        {SERVICES.map((s, i) => (
          <article
            key={s.id}
            id={s.id}
            className="scroll-mt-24 card-hover rounded-card shadow-ring bg-surface-elevated p-6 sm:p-9"
          >
            <div
              className={cn(
                "grid gap-8 lg:gap-12",
                i % 2 === 0
                  ? "lg:grid-cols-[1.05fr_1fr]"
                  : "lg:grid-cols-[1fr_1.05fr]",
              )}
            >
              {/* Identity + CTA */}
              <div className={cn("flex flex-col", i % 2 === 1 && "lg:order-2")}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg shadow-ring text-text-primary">
                    <s.Icon className="h-5 w-5" />
                  </span>
                  <span className="font-medium text-xs uppercase tracking-[0.18em] text-text-secondary">
                    {s.kicker}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium leading-tight tracking-tight2 sm:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
                  {s.positioning}
                </p>

                <div className="mt-6 lg:mt-auto lg:pt-8">
                  <Button href={s.cta.href} variant="ghost" size="md">
                    {s.cta.label}
                    <IconArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* What it covers + differentiator */}
              <div className={cn(i % 2 === 1 && "lg:order-1")}>
                <ul className="space-y-3">
                  {s.covers.map((c) => (
                    <li
                      key={c}
                      className="flex gap-3 text-sm leading-relaxed text-text-primary"
                    >
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-text-secondary" />
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-card shadow-ring bg-bg p-4">
                  <span className="font-medium text-[10px] uppercase tracking-[0.18em] text-text-muted">
                    Why Flow State
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {s.differentiator}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Wider catalog: the problems the diagnostic usually lands on next. */}
        <div>
          <h3 className="font-display text-xl font-medium tracking-tight2">
            Also on the catalog
          </h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATALOG.map((c) => (
              <div key={c.title} className="rounded-card bg-surface p-5 shadow-ring">
                <p className="font-medium text-text-primary">{c.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-text-secondary">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
