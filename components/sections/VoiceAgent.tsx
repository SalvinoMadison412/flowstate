"use client";

import { Section, SectionLabel } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { FOUNDERS } from "@/components/sections/About";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

// Legal first: after-hours personal-injury intake (inbound only, never outbound to law firms).
const CALL: { who: string; text: string }[] = [
  {
    who: "Agent",
    text: "Thank you for calling Hartley & Moore Injury Law. I'm the firm's virtual intake assistant. Are you safe right now?",
  },
  {
    who: "Caller",
    text: "Yes. I was rear-ended on the highway tonight. My neck is killing me.",
  },
  {
    who: "Agent",
    text: "I'm sorry that happened. If you need medical help, please call 911 first. Otherwise I can take down the details so an attorney can review them. May I have your name and best number?",
  },
  { who: "Caller", text: "Dana Whitfield, 555 0172." },
  {
    who: "Agent",
    text: "Thanks, Dana. When and where did the accident happen, and did you see a doctor or go to the ER?",
  },
  {
    who: "Caller",
    text: "About two hours ago, Route 9. The ER checked me out. Their insurance company already called me.",
  },
  {
    who: "Agent",
    text: "An attorney can talk you through that call. Is another law firm already representing you?",
  },
  { who: "Caller", text: "No, nobody." },
  {
    who: "Agent",
    text: "Understood. I can't give legal advice, but I've marked this urgent for our on-call attorney. Would you prefer a call back tonight, or a free consultation Monday at 9?",
  },
  { who: "Caller", text: "Monday at 9 works." },
  {
    who: "Agent",
    text: "Booked. You'll get a text confirmation with the address and what to bring.",
  },
];

const POINTS = [
  {
    title: "Answers every call",
    body: "No hold music, no voicemail. Callers get a real conversation the moment they ring, day or night.",
  },
  {
    title: "Knows your business",
    body: "Your intake questions, practice areas and policies live in its instructions. If it doesn't know something, it says so instead of guessing.",
  },
  {
    title: "Hands off to your team",
    body: "A person is always one request away. Bookings and anything unusual go to the people who close them.",
  },
];

const STEPS = [
  {
    tile: "bg-tile-sky text-tile-skyInk",
    title: "We learn your intake",
    body: "Tell us how your firm handles a new caller: the questions you ask, what counts as urgent, and who should hear about it.",
  },
  {
    tile: "bg-tile-peach text-tile-peachInk",
    title: "We build and test it",
    body: "We write its script, connect it to your tools where possible, and you call it yourself before it goes live.",
  },
  {
    tile: "bg-tile-lime text-tile-limeInk",
    title: "It answers your calls",
    body: "It picks up day and night. Anything urgent or outside its script goes to your team.",
  },
];

// TODO(owner): add cost, time to go live, keeping your number, call recording/consent, languages and HIPAA/BAA only once confirmed. Do not add placeholders that render.
const FAQ = [
  {
    q: "What if it gets it wrong?",
    a: "It's instructed to say when it doesn't know something instead of guessing, and to take a message for your team. Its instructions are written with you and can be changed whenever your intake changes.",
  },
  {
    q: "Does it give legal advice?",
    a: "No. It's instructed never to give legal advice or say whether someone has a case. Those questions go to an attorney.",
  },
  {
    q: "Will callers know it's an AI?",
    a: "Yes. It introduces itself as a virtual assistant and says so if asked.",
  },
  {
    q: "Can a caller reach a person?",
    a: "Yes. When a caller asks for someone, it takes their details and flags the call for your team to call back.",
  },
];

export function VoiceAgent() {
  return (
    <Section id="voice-agent">
      <SectionLabel>Voice agents</SectionLabel>
      <h1 className="mt-4 max-w-5xl font-display text-[2.1rem] font-medium leading-[1.05] tracking-display sm:text-5xl lg:text-[64px]">
        An AI receptionist that answers every call, day or night &mdash;
        books what it can,{" "}
        <span className="text-accent-ink">
          and routes the rest to your team.
        </span>
      </h1>
      <div className="mt-8 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr]">
        <p className="max-w-2xl text-lg leading-snug text-text-secondary">
          It picks up your line, asks your intake questions, and hands anything
          urgent to a person. Best fit for multi-location teams (3+ branches)
          or brands with 6k+ followers. Below: a sample call, and how we build
          one around your operations.
        </p>
        <div className="lg:text-right">
          <Button href="/contact" variant="filled" size="lg" data-track="hero">
            Book a voice agent scoping call →
          </Button>
        </div>
      </div>
    </Section>
  );
}

export function VoiceAgentDetails() {
  return (
    <Section>
      {/* Stacked sticky tiles (same Clay-style effect as Explore). overflow-clip
          rounds off the stuck tiles behind the last one without breaking sticky. */}
      <div className="overflow-clip rounded-b-[48px]">
        {STEPS.map((st, i) => (
          <div
            key={st.title}
            style={{ top: `${88 + i * 28}px` }}
            className={cn(
              "sticky flex min-h-[18rem] flex-col rounded-t-[48px] px-6 pb-10 pt-8 sm:px-12 sm:pb-12 sm:pt-10 lg:min-h-[22rem]",
              // Non-last tiles run 48px under the next one, so its rounded top sits on
              // this tile's colour instead of showing a square seam.
              i === STEPS.length - 1 ? "rounded-b-[48px]" : "-mb-12 !pb-[88px] sm:!pb-24",
              st.tile,
            )}
          >
            <span className="text-sm font-medium opacity-70">
              {String(i + 1).padStart(2, "0")} /{" "}
              {String(STEPS.length).padStart(2, "0")}
            </span>
            <h3 className="mt-8 max-w-3xl font-display text-3xl font-medium leading-none tracking-display sm:text-5xl lg:text-[56px]">
              {st.title}
            </h3>
            <p className="mt-4 max-w-xl text-lg leading-snug">{st.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        <Reveal className="rounded-panel bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.14em]">
            <span className="text-text-secondary">Example call · Legal</span>
            <span className="text-text-muted">Sample script</span>
          </div>
          <ul className="mt-6 space-y-3">
            {CALL.map((line, i) => (
              <li
                key={i}
                className={cn(
                  "tx-line max-w-[88%] rounded-card px-4 py-2.5 text-sm leading-relaxed shadow-ring",
                  line.who === "Agent"
                    ? "ml-auto rounded-br-sm bg-bg text-text-primary"
                    : "rounded-bl-sm bg-surface-elevated text-text-secondary",
                )}
                style={{
                  ["--d" as string]: `${i * 2.2}s`,
                  ["--dur" as string]: "34s",
                }}
              >
                <span
                  className={cn(
                    "block text-[11px] font-medium uppercase tracking-[0.14em]",
                    line.who === "Agent"
                      ? "text-accent-ink"
                      : "text-text-muted",
                  )}
                >
                  {line.who}
                </span>
                {line.text}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-border-active pt-5">
            {[
              "Intake captured",
              "Marked urgent",
              "Sent to your team",
              "Consult requested",
            ].map((c, i, all) => (
              <span
                key={c}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium",
                  i === all.length - 1
                    ? "bg-text-primary text-bg"
                    : "bg-bg shadow-ring",
                )}
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="flex flex-col gap-4">
          <Reveal className="flex flex-col gap-4">
            {POINTS.map((p) => (
              <div
                key={p.title}
                className="card-hover rounded-card bg-surface-elevated p-5 shadow-ring"
              >
                <h3 className="font-display text-xl font-medium tracking-tight2">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {p.body}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal className="space-y-3">
            <h3 className="mt-4 font-display text-2xl font-medium tracking-tight2">
              Questions firms ask
            </h3>
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group rounded-card bg-surface p-5">
                <summary className="cursor-pointer text-lg font-medium">
                  {q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {a}
                </p>
              </details>
            ))}
          </Reveal>

          <div className="flex items-center gap-4 rounded-card bg-surface-elevated p-5 shadow-float">
            <Image
              src={FOUNDERS[0].photo}
              alt={FOUNDERS[0].name}
              width={64}
              height={64}
              className="h-16 w-16 rounded-full object-cover"
            />
            <div>
              <p className="text-lg font-medium">{FOUNDERS[0].name}</p>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-text-muted">
                {FOUNDERS[0].role}
              </p>
              <p className="mt-1 text-sm text-text-secondary">
                Flow State is run by its founder. You&apos;ll talk to him
                directly, not an account manager.
              </p>
              <Link
                href="/about"
                className="mt-1 inline-block text-sm font-medium text-accent-ink underline underline-offset-4"
              >
                More about us
              </Link>
            </div>
          </div>

          <p className="px-1 text-xs leading-relaxed text-text-muted">
            Runs on OpenAI&apos;s Realtime speech model over an encrypted
            connection. Data sent through OpenAI&apos;s API isn&apos;t used to
            train their models by default.
          </p>
        </div>
      </div>
    </Section>
  );
}
