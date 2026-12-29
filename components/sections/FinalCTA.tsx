"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useReveal } from "@/lib/useReveal";
import { IconInstagram } from "@/components/ui/icons";
import { submitLead, type LeadType, type ServiceInterest } from "@/lib/leads";

const SERVICE_OPTIONS: { value: ServiceInterest; label: string }[] = [
  { value: "voice_agent", label: "AI Voice Agent" },
  { value: "automation", label: "AI Automation / Workflows" },
  { value: "not_sure", label: "Not sure yet" },
];

const LEAD_TYPES: { value: LeadType; label: string }[] = [
  { value: "book_call", label: "Book a call" },
  { value: "strategy_demo", label: "Strategy demo" },
];

const inputClass =
  "h-12 w-full rounded-card shadow-ring bg-bg px-4 text-sm text-text-primary placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ink";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FinalCTA() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState<ServiceInterest | "">("");
  const [leadType, setLeadType] = useState<LeadType>("book_call");
  const [message, setMessage] = useState("");
  const [when, setWhen] = useState("");
  const [bookedFor, setBookedFor] = useState("");
  const [bookError, setBookError] = useState("");
  // Same window /api/book enforces (1 hour to 60 days out), so the picker blocks
  // bad times before submit. Set after mount: server and browser clocks differ.
  const [whenRange, setWhenRange] = useState({ min: "", max: "" });
  useEffect(() => {
    const local = (ms: number) =>
      new Date(ms - new Date(ms).getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
    setWhenRange({ min: local(Date.now() + 61 * 60_000), max: local(Date.now() + 60 * 86_400_000) });
  }, []);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle",
  );

  const valid = name.trim().length > 0 && emailRe.test(email);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid || status === "submitting") return;
    setStatus("submitting");
    setBookError("");
    try {
      // Book first: a taken slot should fail before a duplicate-able lead is saved.
      // 503 = booking not configured, so fall through to a plain lead.
      let booked = false;
      if (when) {
        const start = new Date(when);
        const res = await fetch("/api/book", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            company: company.trim(),
            service,
            message: message.trim(),
            start: start.toISOString(),
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          }),
        });
        if (res.ok) {
          booked = true;
          setBookedFor(start.toLocaleString([], { dateStyle: "full", timeStyle: "short" }));
        } else if (res.status !== 503) {
          const err = await res.json().catch(() => ({}));
          setBookError(err.error || "Couldn't book that time. Please try another.");
          setStatus("idle");
          return;
        }
      }
      await submitLead({
        name: name.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        service_interest: service || undefined,
        lead_type: leadType,
        message: (booked ? `[Booked ${when}] ` : when ? `[Wants ${when}] ` : "") + (message.trim() || "") || undefined,
      });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="audit"
      className="px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-site rounded-panel bg-tile-sky px-6 py-16 sm:px-12 sm:py-20">

      <div
        ref={ref}
        className={cn(
          "reveal relative mx-auto max-w-xl text-center",
          shown && "is-visible",
        )}
      >
        <h1 className="font-display text-3xl font-medium leading-[1.1] tracking-tight2 sm:text-5xl">
          Find the leak that costs you the most.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-text-secondary">
          30 minutes, no pitch. We&rsquo;ll look at where your money is quietly
          leaking &mdash; demand, lead response, reporting &mdash; and show
          you the number before you commit to anything. If we can&rsquo;t find a
          leak worth fixing, we&rsquo;ll say so &mdash; you keep the findings
          either way.
        </p>

        <div className="mx-auto mt-8 grid max-w-lg grid-cols-3 gap-3 text-left">
          {[
            { n: "1", t: "Diagnostic", b: "We find the leak and hand you the number." },
            { n: "2", t: "Build", b: "The founder builds the system that closes it." },
            { n: "3", t: "Handoff", b: "A handoff doc your team can run it by." },
          ].map((s) => (
            <div key={s.n}>
              <span className="font-display text-xl font-medium text-tile-skyInk">
                {s.n}
              </span>
              <p className="mt-1 text-sm font-medium text-tile-skyInk">{s.t}</p>
              <p className="mt-1 text-xs leading-snug text-tile-skyInk/70">{s.b}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-tile-skyInk/70">
          Replies within one business day
        </p>

        {status === "done" ? (
          <p className="mx-auto mt-9 max-w-md rounded-card shadow-ring bg-bg px-5 py-4 text-sm text-text-primary">
            {bookedFor
              ? `You're booked for ${bookedFor}. A calendar invite with a Google Meet link is on its way to ${email.trim()}.`
              : "Got it. We\u2019ll reply within one business day with times."}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-9 space-y-3 text-left">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="lead-name" className="sr-only">
                  Name
                </label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lead-email" className="sr-only">
                  Work email
                </label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="lead-company" className="sr-only">
                  Company
                </label>
                <input
                  id="lead-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company (optional)"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lead-service" className="sr-only">
                  Service you&rsquo;re interested in
                </label>
                <select
                  id="lead-service"
                  value={service}
                  onChange={(e) =>
                    setService(e.target.value as ServiceInterest | "")
                  }
                  className={cn(inputClass, "appearance-none")}
                >
                  <option value="">Interested in… (optional)</option>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset className="flex gap-2">
              <legend className="sr-only">What do you want to book?</legend>
              {LEAD_TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  aria-pressed={leadType === t.value}
                  onClick={() => setLeadType(t.value)}
                  className={cn(
                    "h-11 flex-1 rounded-btn text-sm font-medium transition-colors",
                    leadType === t.value
                      ? "bg-text-primary text-bg"
                      : "bg-bg text-text-primary shadow-ring hover:bg-surface-elevated",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </fieldset>

            <div>
              <label htmlFor="lead-when" className="mb-1 block text-xs text-text-secondary">
                Preferred time for the call (optional, your local time)
              </label>
              <input
                id="lead-when"
                type="datetime-local"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
                min={whenRange.min || undefined}
                max={whenRange.max || undefined}
                className={cn(inputClass)}
              />
              {bookError && <p className="mt-2 text-sm text-text-secondary">{bookError}</p>}
            </div>

            <div>
              <label htmlFor="lead-message" className="sr-only">
                Anything we should know?
              </label>
              <textarea
                id="lead-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Anything we should know? (optional)"
                rows={3}
                className={cn(inputClass, "h-auto resize-none py-3")}
              />
            </div>

            <button
              type="submit"
              disabled={!valid || status === "submitting"}
              className="h-12 w-full rounded-btn bg-text-primary px-6 text-lg font-medium text-bg transition-colors hover:bg-text-primary/85 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {status === "submitting" ? "Sending…" : "Request my call"}
            </button>
            <p className="text-center text-xs text-text-secondary">
              No pitch, no obligation &mdash; a calendar invite with a Meet
              link lands in your inbox. Your details go to the founder, not a
              lead pipeline.
            </p>

            {status === "error" && (
              <p className="text-sm text-text-secondary">
                Something went wrong. Call{" "}
                <a
                  href="tel:+16292818264"
                  className="underline underline-offset-4 hover:decoration-accent-ink"
                >
                  +1 (629) 281-8264
                </a>{" "}
                or email{" "}
                <a
                  href="mailto:salvino@flowstateaiagents.com"
                  className="underline underline-offset-4 hover:decoration-accent-ink"
                >
                  salvino@flowstateaiagents.com
                </a>{" "}
                and we&rsquo;ll sort it out.
              </p>
            )}
          </form>
        )}

        <div className="mt-8 flex flex-col items-center gap-3">
        <a
          href="https://www.instagram.com/flowstate.agents"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          <IconInstagram className="h-4 w-4" />
          Follow @flowstate.agents on Instagram
        </a>
        <a
          href="tel:+16292818264"
          className="block text-sm text-text-secondary transition-colors hover:text-text-primary"
        >
          Or call us: +1 (629) 281-8264
        </a>
        </div>
      </div>
    </div>
    </section>
  );
}
