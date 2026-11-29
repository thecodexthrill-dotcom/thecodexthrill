import type { Metadata } from "next";
import { PortalPage } from "@/components/pages/PortalPage";

export const metadata: Metadata = {
  title: "Client Portal & Delivery Hub | TheCodexThrill",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PortalPage />;
}
