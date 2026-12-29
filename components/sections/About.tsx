"use client";

import Image from "next/image";
import Link from "next/link";
import { Section, SectionHeading, SectionLabel } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { IconArrowRight, IconInstagram, IconLinkedIn } from "@/components/ui/icons";

export const FOUNDERS = [
  {
    name: "Salvino Kevin Madison",
    role: "Founder",
    photo: "/founders/salvino.jpg",
    linkedin: "https://www.linkedin.com/in/salvino-madison",
    email: "salvino@flowstateaiagents.com",
    bio: [
      "Salvino spent two years as a Data Analyst at S&P Global, building the habit of making calls from data, not instinct, while running The Library Company's operations on the side, proving he could turn strategy into execution, not just slides.",
      "At Flow State, he brings both disciplines together: the rigor to read what the data is actually saying, and the creative judgment to act on it. He builds the automations and AI workflows behind a business: lead follow-up, booking, reporting and the repetitive work that eats a team's day.",
      "He is the person you talk to from the first call to the day a workflow goes live. He scopes the work, builds it himself, and stays on it after launch, so nothing gets lost between a sales conversation and delivery.",
      "Salvino is multilingual, so he can work with businesses and their customers in the language they are most comfortable in.",
    ],
  },
  {
    name: "Sherwin Judas Madison",
    role: "Compliance & Finance",
    photo: "/founders/sherwin.webp",
    linkedin: "https://www.linkedin.com/in/sherwin-judas-madison-b7b649338/",
    email: "sherwin@flowstateaiagents.com",
    bio: [
      "Sherwin is a Chartered Accountancy candidate who has spent the past one and a half years at SRVN & Associates working closely with businesses on accounting, taxation, and advisory.",
      "He supports Flow State on compliance and finance: the numbers are tracked carefully, and everything is held to the discipline he'd bring to an audit.",
      "In practice that means clear records, sensible handling of client data and money, and a second pair of eyes on the numbers, so clients can trust what they are being shown and what they are being billed.",
      "Working alongside Salvino, he helps make sure the automations and voice agents Flow State builds are not only effective, but also sound from a financial and regulatory point of view.",
    ],
  },
];

const PRINCIPLES = [
  { n: "01", title: "Data over instinct", body: "Every recommendation starts from how your calls and workflows actually run, not from what sounds good in a pitch." },
  { n: "02", title: "One point of contact", body: "No account managers and no hand-offs. The person who builds your system is the person who answers when you call." },
  { n: "03", title: "Test, don't set and forget", body: "We keep tuning scripts, prompts and workflows after launch, so nothing we build goes stale." },
  { n: "04", title: "Reported in plain numbers", body: "Plain reporting. We agree up front which numbers matter, such as calls answered and time saved, and share them." },
];

const OFFERS = [
  { href: "/services#workflow-automation", title: "Workflow Automation", body: "The work that eats your team's hours, rebuilt as AI workflows — steady output at a fraction of the labor." },
  { href: "/services#demand-capture", title: "AI-Powered Demand Capture", body: "AI-driven bidding, creative and attribution across ads, SEO and GEO — wired to your CRM." },
  { href: "/services#lead-response", title: "Speed-to-Lead & Sales Automation", body: "Every inquiry answered in seconds, qualified and booked — then the follow-up runs itself." },
  { href: "/services#voice-agents", title: "AI Voice Agents", body: "Answers, books and qualifies calls. Honest scoping: it earns its place at 3+ branches or 6k+ followers." },
];

export function About() {
  return (
    <>
      <Section id="about">
        <SectionLabel>About</SectionLabel>
        <SectionHeading as="h1" className="mt-4 max-w-2xl">
          Run by a founder who builds the systems, backed by finance and compliance.
        </SectionHeading>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-secondary">
          Flow State is founded and run by Salvino Madison, with Sherwin
          Madison on compliance and finance. No account managers, no hand-offs
          &mdash; the person who builds your system is the person who answers
          when you call.
        </p>

        <Reveal className="mt-12 grid gap-6 md:grid-cols-2">
          {FOUNDERS.map((f) => (
            <div key={f.name} className="flex flex-col rounded-card shadow-ring bg-surface-elevated p-6 sm:p-8">
              <Image
                src={f.photo}
                alt={f.name}
                width={640}
                height={640}
                className="aspect-square w-full rounded-card shadow-ring object-cover object-top"
              />
              <h3 className="mt-6 font-display text-xl font-medium tracking-tight2">{f.name}</h3>
              <div className="mt-1 font-medium text-xs uppercase tracking-[0.2em] text-text-secondary">
                {f.role}
              </div>
              {f.bio.map((p) => (
                <p key={p.slice(0, 20)} className="mt-4 text-sm leading-relaxed text-text-secondary">
                  {p}
                </p>
              ))}
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6 text-sm text-text-primary">
                <a
                  href={f.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 underline-offset-4 hover:text-accent-ink hover:underline"
                >
                  <IconLinkedIn className="h-4 w-4" />
                  LinkedIn
                </a>
                {"email" in f && (
                  <a href={`mailto:${f.email}`} className="underline-offset-4 hover:text-accent-ink hover:underline">
                    {f.email}
                  </a>
                )}
              </div>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section id="instagram">
        <div className="flex flex-col items-start justify-between gap-6 rounded-card shadow-ring bg-surface-elevated p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <SectionLabel>Follow Flow State</SectionLabel>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-tight2">
              See what we&apos;re building on Instagram.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-secondary">
              What we&rsquo;re building &mdash; the systems that close the leaks in
              demand, lead response and reporting, and the voice agents that answer
              your phone &mdash; posted on our own Flow State account.
            </p>
          </div>
          <a
            href="https://www.instagram.com/flowstate.agents"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-btn bg-gradient-to-r from-[#0b1d3a] via-[#0f6e78] to-[#1a8fa3] px-5 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <IconInstagram className="h-4 w-4" />
            @flowstate.agents
          </a>
        </div>
      </Section>

      <Section id="principles">
        <SectionLabel>How we work</SectionLabel>
        <SectionHeading className="mt-4 max-w-2xl">Four rules we run every account by.</SectionHeading>
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p.n}
              className="card-hover rounded-card shadow-ring bg-surface-elevated p-6 sm:p-8"
            >
              <span className="font-medium text-xs text-accent-ink">{p.n}</span>
              <h3 className="mt-4 font-display text-xl font-medium tracking-tight2">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      <Section id="what-we-do">
        <SectionLabel>What we do</SectionLabel>
        <SectionHeading className="mt-4 max-w-2xl">
          You work with the operator, not an account manager.
        </SectionHeading>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          The person who designs your system is the one who builds it &mdash;
          and every build ships with documentation and a handoff doc, so your
          team (or anyone else) can run it after we do. For regulated
          industries, builds are TCPA- and HIPAA-aware from day one; BAA on
          request.
        </p>
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2">
          {OFFERS.map((o) => (
            <Link
              key={o.title}
              href={o.href}
              className="group card-hover rounded-card shadow-ring bg-surface-elevated p-6 hover:border-border-active"
            >
              <h3 className="font-display text-lg font-medium tracking-tight2">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{o.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm text-text-primary">
                Learn more
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Reveal>
      </Section>
    </>
  );
}
