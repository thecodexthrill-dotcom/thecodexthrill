import type { Metadata } from "next";
import { LoginPage } from "@/components/pages/LoginPage";

export const metadata: Metadata = {
  title: "Sign in | TheCodexThrill Platform",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LoginPage />;
}
