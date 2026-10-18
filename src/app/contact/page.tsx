import type { Metadata } from "next";

import { ContactHero } from "@/components/site/contact-hero";
import { ContactForm } from "@/components/site/contact-form";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata(
  "Contact",
  "Start a conversation with TheCodexThrill about your software architecture, web application, or product challenge.",
  "/contact",
);

type ContactPageProps = {
  searchParams?: Promise<{
    service?: string;
    source?: string;
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = searchParams ? await searchParams : {};

  return (
    <>
      <ContactHero />
      <section className="section container-shell">
        <ContactForm
          initialService={params.service}
          initialSource={params.source || "website"}
        />
      </section>
    </>
  );
}
