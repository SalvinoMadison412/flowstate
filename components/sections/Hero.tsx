"use client";

import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="top" className="px-[5vw] pb-16 pt-8">
      {/* Panel runs the full width (Clay-style); content stays at max-w-site inside it. */}
      <div>
        <div className="relative overflow-hidden rounded-panel bg-tile-sky px-6 pb-10 pt-12 sm:px-12 sm:pt-16 lg:py-16 2xl:px-0">
          <div className="mx-auto max-w-site lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12 2xl:px-12">
            {/* Product vignette: FlowState's own sample call (see VoiceAgent.tsx CALL). */}
            <div
              aria-hidden
              className="mx-auto grid w-full max-w-3xl gap-3 lg:order-last"
            >
              <div className="ml-auto w-full max-w-md rounded-card bg-surface-elevated p-4 text-text-primary shadow-float">
                <div className="flex items-center justify-between text-xs font-medium text-text-secondary">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    Live · Intake line
                  </span>
                  <span>Hartley &amp; Moore</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed">
                  Thank you for calling Hartley &amp; Moore Injury Law. I&apos;m
                  the firm&apos;s virtual intake assistant. Are you safe right
                  now?
                </p>
              </div>
              <div className="w-full max-w-sm rounded-card bg-bg p-4 text-text-primary shadow-ring">
                <p className="text-xs font-medium text-text-secondary">
                  Caller
                </p>
                <p className="mt-1 text-sm leading-relaxed">
                  Yes. I was rear-ended on the highway tonight. My neck is
                  killing me.
                </p>
              </div>
              <div className="ml-auto flex flex-wrap justify-end gap-2">
                <span className="rounded-full bg-bg px-3 py-1 text-xs font-medium shadow-ring">
                  Intake captured
                </span>
                <span className="rounded-full bg-bg px-3 py-1 text-xs font-medium shadow-ring">
                  Marked urgent
                </span>
                <span className="rounded-full bg-text-primary px-3 py-1 text-xs font-medium text-bg">
                  Consult requested
                </span>
              </div>
            </div>

            {/* Entrance is CSS-driven (see .reveal-up) so the LCP headline is never
              left mid-fade by a throttled tab. */}
            <div className="mt-14 grid items-end gap-8 lg:mt-0">
              <div>
                <p className="reveal-up text-xs font-medium uppercase tracking-[0.18em] text-tile-skyInk">
                  Applied AI &nbsp;&middot;&nbsp; Founders, not account managers
                </p>
                <h1
                  className="reveal-up mt-4 font-display text-[2.6rem] font-[575] leading-none tracking-display text-tile-skyInk sm:text-6xl lg:text-[72px]"
                  style={{ animationDelay: "0.06s" }}
                >
                  We find the one leak in your P&amp;L that AI can{" "}
                  <span className="text-accent-ink">actually close.</span>
                </h1>
              </div>
              <div className="reveal-up" style={{ animationDelay: "0.13s" }}>
                <p className="max-w-xl text-lg leading-snug text-tile-skyInk">
                  A founder-led applied-AI firm for high-stakes B2B teams
                  &mdash; run by a former S&amp;P Global data analyst who
                  measures before he builds. We build the agents and
                  automation workflows that take the repetitive work off your
                  team &mdash; lead response, operations, reporting &mdash; and
                  instrument the result from day one. You leave with one
                  measured number you can point to, not a transformation
                  program. Measured, not assumed.
                </p>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-tile-skyInk">
                  Workflows that run without a human in the loop, agents that
                  answer every call, and reports that build themselves
                  &mdash; wired to the numbers you actually track.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button href="/contact" variant="accent" size="lg">
                    Find your most expensive leak →
                  </Button>
                  <a
                    href="/services"
                    className="text-sm font-medium underline underline-offset-4 decoration-border-subtle hover:decoration-accent-ink"
                  >
                    See how the builds work
                  </a>
                </div>
                <p className="mt-5 text-xs font-medium uppercase tracking-[0.14em] text-tile-skyInk/70">
                  Ex-S&amp;P Global analyst &middot; Chartered accountant on
                  compliance &middot; No account managers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
