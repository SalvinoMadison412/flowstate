import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { WhyAI } from "@/components/sections/WhyAI";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded and run by a former S&P Global data analyst, with a compliance and finance partner. No account managers: the person who designs your system is the one who builds it.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div>
      <About />
      <WhyAI />
      <PageCTA heading="Talk to the founder directly." />
    </div>
  );
}
