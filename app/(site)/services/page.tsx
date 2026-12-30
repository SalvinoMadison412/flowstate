import type { Metadata } from "next";
import { Services } from "@/components/sections/Services";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { PageCTA } from "@/components/sections/PageCTA";
import { StickyCTA } from "@/components/sections/StickyCTA";

export const metadata: Metadata = {
  title: "Services: workflow automation, lead response, voice agents",
  description:
    "The leaks we close: AI workflow automation that cuts manpower to a fraction, speed-to-lead and sales automation, self-assembling reporting — and AI voice agents, honestly scoped.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div>
      <Services />
      <CaseStudy />
      <PageCTA heading="Ready to find the leak AI can close?" />
      <StickyCTA />
    </div>
  );
}
