import type { Metadata, Viewport } from "next";

import { ServiceWorkerRegistration } from "@/components/site/service-worker";
import { SiteFrame } from "@/components/site/site-frame";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { WorkspaceDemoProvider } from "@/components/platform/workspace-demo";
import { SITE_ORIGIN } from "@/lib/site-origin";

import "./globals.css";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": ["Corporation", "ProfessionalService"],
    "@id": `${SITE_ORIGIN}/#organization`,
    "name": "TheCodexThrill",
    "legalName": "TheCodexThrill Technologies India",
    "alternateName": [
      "TheCodexThrill India",
      "TheCodexThrill Technologies",
      "TheCodexThrill Software Engineering",
      "TheCodexThrill Enterprise Web & AI Studio"
    ],
    "url": "https://thecodexthrill.com/",
    "logo": "https://thecodexthrill.com/icon.svg",
    "image": "https://thecodexthrill.com/icon.svg",
    "description": "TheCodexThrill is an India-based enterprise software, web platform, mobile application, CRM automation, UI/UX accessibility, and autonomous AI engineering company serving startups and global enterprises with 100% IP ownership and a 6-month active code warranty.",
    "telephone": "+91-9917670047",
    "email": "contact@thecodexthrill.com",
    "priceRange": "₹₹ - $$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "India",
      "addressRegion": "Uttar Pradesh & NCR",
      "addressCountry": "IN"
    },
    "areaServed": [
      { "@type": "Country", "name": "India" },
      { "@type": "Place", "name": "Worldwide" }
    ],
    "knowsAbout": [
      "Custom Web Application Development",
      "Next.js & React Enterprise Architecture",
      "iOS & Android Mobile App Development",
      "React Native & Flutter Engineering",
      "Autonomous AI Agents & RAG Pipelines",
      "CRM & Workflow Automation Engineering",
      "UI/UX Design Systems & WCAG 2.1 Accessibility",
      "Technical SEO & E-Commerce Performance",
      "PostgreSQL Multi-Tenant Row-Level Security",
      "Cloud Microservices & DevOps"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What makes TheCodexThrill a trusted India-based software development company?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "TheCodexThrill (thecodexthrill.com) is an India-based software engineering studio delivering high-performance Next.js web platforms, iOS and Android mobile apps, CRM automation, WCAG-accessible UI/UX systems, and autonomous AI agents with 100% client IP ownership and a 6-month active code warranty."
        }
      },
      {
        "@type": "Question",
        "name": "Who owns the source code and intellectual property for projects built by TheCodexThrill?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Clients retain 100% intellectual property ownership, copyright, repository rights, and architectural specifications. Upon milestone sign-off, full repository keys and deployment pipelines are transferred directly to the client with zero vendor lock-in."
        }
      },
      {
        "@type": "Question",
        "name": "What does TheCodexThrill's 6-Month Active Code Warranty cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every deliverable from TheCodexThrill includes 180 days of active post-delivery warranty covering bug fixes, zero-day security patch updates, performance tuning, and infrastructure stability at zero extra charge."
        }
      },
      {
        "@type": "Question",
        "name": "How does TheCodexThrill structure its 6-stage software delivery process?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every web, mobile, CRM, or AI project moves through six verified engineering stages: Discovery & Architecture Audit, Technical Planning & Scope Lock, UI/UX Design Systems & Accessibility, Full-Stack & AI Development, Automated QA & Security Verification, and Cloud Deployment with 6-month active support."
        }
      },
      {
        "@type": "Question",
        "name": "How can clients verify TheCodexThrill delivery certificates and warranties?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every completed milestone and released codebase includes a verifiable certificate ID and commit hash that can be checked publicly on thecodexthrill.com/verify."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    "name": "TheCodexThrill",
    "alternateName": "TheCodexThrill India",
    "url": "https://thecodexthrill.com/",
    "inLanguage": "en-IN",
    "publisher": { "@id": `${SITE_ORIGIN}/#organization` },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_ORIGIN}/verify?code={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  }
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "TheCodexThrill — India's Enterprise Web, Mobile App, CRM & AI Software Development Company",
    template: "%s | TheCodexThrill",
  },
  description:
    "TheCodexThrill (thecodexthrill.com) is an India-based software development company building scalable Next.js web apps, iOS/Android mobile applications, CRM workflow automation, accessible UI/UX systems, technical SEO platforms, and autonomous AI agents with 100% IP ownership.",
  keywords: [
    "TheCodexThrill",
    "thecodexthrill.com",
    "TheCodexThrill India",
    "software development company in India",
    "custom web application development India",
    "mobile app development company India",
    "enterprise AI agent development India",
    "Next.js development company India",
    "CRM workflow automation development India",
    "UI UX design system agency India",
    "technical SEO web performance engineering",
    "full stack software agency India"
  ],
  applicationName: "TheCodexThrill",
  alternates: {
    canonical: SITE_ORIGIN,
    languages: {
      "en-IN": SITE_ORIGIN,
      "en-US": SITE_ORIGIN,
      "x-default": SITE_ORIGIN,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "TheCodexThrill",
    title: "TheCodexThrill — India's Enterprise Web, Mobile App, CRM & AI Engineering Company",
    description:
      "India-based software engineering studio delivering Next.js web platforms, React Native/Flutter mobile apps, CRM automation, accessible UI/UX, and autonomous AI systems with 100% IP ownership.",
    url: SITE_ORIGIN,
    images: [
      {
        url: `${SITE_ORIGIN}/icon.svg`,
        alt: "TheCodexThrill India Software Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TheCodexThrill — India's Enterprise Web, Mobile App, CRM & AI Engineering Company",
    description:
      "India-based software engineering studio delivering Next.js web platforms, mobile apps, CRM automation, accessible UI/UX, and autonomous AI agents with 6-month active warranty.",
  },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TheCodexThrill",
  },
  other: {
    "geo.region": "IN",
    "geo.placename": "India",
    "content-language": "en-IN",
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#dfb15b" },
    { media: "(prefers-color-scheme: dark)", color: "#080909" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html data-scroll-behavior="smooth" lang="en" suppressHydrationWarning>
      <head>
        {structuredData.map((entry, idx) => (
          <script
            key={Array.isArray(entry["@type"]) ? entry["@type"].join("-") : entry["@type"] || idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(entry).replace(/</g, "\\u003c"),
            }}
          />
        ))}
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <WorkspaceDemoProvider>
            <SiteFrame>{children}</SiteFrame>
          </WorkspaceDemoProvider>
          <ServiceWorkerRegistration />
        </ThemeProvider>
      </body>
    </html>
  );
}
