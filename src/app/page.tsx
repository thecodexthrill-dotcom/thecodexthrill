import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";

export const metadata: Metadata = {
  title: "TheCodexThrill — #1 Software Development & IT Company in Agra & Mathura | Enterprise Web, Mobile Apps & AI Platforms",
  description:
    "TheCodexThrill is Agra & Mathura's premier software development and IT company. Headquartered in Agra with AI Lab in Mathura, we architect enterprise web platforms, iOS/Android mobile apps, autonomous AI agents, and secure cloud microservices with 6-month active SLA warranty.",
};

export default function Page() {
  return <HomePage />;
}
