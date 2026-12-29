import type { Metadata } from "next";
import { VoiceAgent, VoiceAgentDetails } from "@/components/sections/VoiceAgent";
import { Guarantee } from "@/components/sections/Guarantee";
import { Integrations } from "@/components/sections/Integrations";
import { PageCTA } from "@/components/sections/PageCTA";

export const metadata: Metadata = {
  title: "AI Voice Agents — honestly scoped",
  description:
    "An AI employee that answers your operations' calls 24/7, captures intake and routes priority matters to your team. See a sample call and how we build it for you.",
  alternates: { canonical: "/voice-agent" },
};

export default function VoiceAgentPage() {
  return (
    <div>
      <VoiceAgent />
      <Integrations />
      <VoiceAgentDetails />
      <Guarantee />
      <PageCTA heading="A phone line that answers, books and qualifies?" />
    </div>
  );
}
