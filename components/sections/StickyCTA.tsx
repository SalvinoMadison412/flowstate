"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

/**
 * Thumb-reachable CTA that slides up after the hero, on the long pages
 * (home, /services). Keeps the one next step in view for scrollers who
 * missed the hero button. Not rendered on /contact (the form already lives
 * at the bottom there).
 */
export function StickyCTA() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 transition-transform duration-300",
        shown ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="border-t border-border-subtle bg-bg/95 px-4 py-3 shadow-ring backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-site items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-text-primary">
              Find the leak that costs you the most
            </p>
            <p className="truncate text-xs text-text-secondary">
              30 minutes, no pitch — you keep the findings.
            </p>
          </div>
          <Button
            href="/contact"
            variant="filled"
            size="md"
            className="shrink-0"
            data-track="sticky"
          >
            Find your most expensive leak →
          </Button>
        </div>
      </div>
    </div>
  );
}
