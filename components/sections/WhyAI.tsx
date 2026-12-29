"use client";

import { Section, SectionHeading, SectionLabel } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const REASONS = [
  {
    name: "Demand capture",
    text: "AI-driven bidding, creative and attribution across Meta, Google, SEO and GEO — wired to your CRM so you track cost-per-customer, not cost-per-click. It&rsquo;s the spend that funds every other build.",
  },
  {
    name: "Speed-to-lead",
    text: "An AI layer that answers every inquiry in seconds — qualifies, books and routes to the right human before the lead cools. The first responder wins; the leads that wait are lost.",
  },
  {
    name: "Reports that build themselves",
    text: "Live pipelines and dashboards that assemble the report itself, with analyst-grade checks. Illustrative: a monthly close that used to take a finance team three days of pull-and-reconcile now assembles overnight from the CRM and ad spend, flagged where it disagrees. (Illustrative scenario, not a client result.)",
  },
  {
    name: "Measured, not assumed",
    text: "Every build ships with documentation and a handoff doc your team — or anyone else — can run it by. For regulated industries, builds are TCPA- and HIPAA-aware from day one; BAA on request.",
  },
];

export function WhyAI() {
  return (
    <Section id="why-ai">
      <SectionLabel>Where the leaks are</SectionLabel>
      <SectionHeading className="mt-4 max-w-3xl">
        Three places where money leaks. The detail on each fix, with worked
        examples, lives on the services page.
      </SectionHeading>

      <Reveal className="mt-10 grid gap-3 sm:grid-cols-2">
        {REASONS.map((item) => (
          <div
            key={item.name}
            className="card-hover rounded-card bg-surface-elevated p-5 shadow-ring"
          >
            <span className="block font-medium text-text-primary">
              {item.name}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-text-secondary">
              {item.text}
            </span>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
