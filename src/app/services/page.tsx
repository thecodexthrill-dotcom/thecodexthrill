import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Engineering Services Directory | TheCodexThrill",
  description: "Specialized software engineering services: Full-Stack Web Applications, Mobile Apps, Autonomous AI Agents, and High-Security Cloud Platforms.",
};

export default function Page() {
  return <ServicesPage />;
}
