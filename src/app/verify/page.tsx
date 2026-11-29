import type { Metadata } from "next";
import { VerificationPage } from "@/components/pages/VerificationPage";

export const metadata: Metadata = {
  title: "Cryptographic Certificate & Delivery Verification | TheCodexThrill",
  description: "Cryptographically verify authentic project deliveries, certificates of technical completion, and code warranties issued by TheCodexThrill.",
};

export default function Page() {
  return <VerificationPage />;
}
