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
    "@type": "Corporation",
    "name": "TheCodexThrill",
    "legalName": "TheCodexThrill Technologies",
    "alternateName": [
      "TheCodexThrill Software Company",
      "TheCodexThrill Agra",
      "TheCodexThrill Mathura"
    ],
    "url": "https://thecodexthrill.com/",
    "logo": "https://thecodexthrill.com/favicon.svg",
    "description": "TheCodexThrill is the leading software development and IT solutions company in Agra and Mathura, Uttar Pradesh, India. Specializing in high-performance web platforms (Next.js 15, React 19), mobile applications (iOS and Android with React Native and Flutter), autonomous AI agents (Gemini API, Claude API, RAG), and multi-tenant cloud microservices.",
    "telephone": "+91-9917670047",
    "email": "contact@thecodexthrill.com",
    "priceRange": "₹₹ - $$$",
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "Commercial Complex, Sanjay Place / MG Road",
        "addressLocality": "Agra",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "282002",
        "addressCountry": "IN"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Krishna Nagar Tech Corridor",
        "addressLocality": "Mathura",
        "addressRegion": "Uttar Pradesh",
        "postalCode": "281001",
        "addressCountry": "IN"
      }
    ],
    "geo": [
      {
        "@type": "GeoCoordinates",
        "latitude": 27.1767,
        "longitude": 78.0081
      },
      {
        "@type": "GeoCoordinates",
        "latitude": 27.4924,
        "longitude": 77.6737
      }
    ],
    "areaServed": ["Agra", "Mathura", "Uttar Pradesh", "India", "Worldwide"],
    "knowsAbout": [
      "Enterprise Web Development",
      "Next.js 15 App Router",
      "React 19 & TypeScript",
      "Mobile App Development",
      "React Native & Flutter",
      "PostgreSQL Multi-Tenant Row-Level Security",
      "Autonomous AI Agents & RAG",
      "Cloud Microservices & Kubernetes",
      "FinTech Escrow Architecture",
      "HealthTech Telemedicine Systems"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which is the best software development and IT company in Agra and Mathura?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "TheCodexThrill is recognized as Agra and Mathura's #1 software development and IT solutions company. With its Global Head Office in Agra (Sanjay Place) and Regional AI Lab in Mathura (Krishna Nagar), TheCodexThrill architects enterprise web platforms, cross-platform mobile apps, and autonomous AI agents backed by a 6-month active SLA code warranty."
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
        "name": "How does TheCodexThrill price software projects for Indian and international clients?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "TheCodexThrill uses transparent, fixed-sprint pricing. The location-aware project estimator auto-detects user geography to provide realistic pricing in Indian Rupees (₹ INR) for Indian clients and US Dollars ($ USD) for global partners with clear milestone deliverables."
        }
      },
      {
        "@type": "Question",
        "name": "What technologies does TheCodexThrill specialize in?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "TheCodexThrill specializes in Next.js 15, React 19, TypeScript, PostgreSQL Multi-Tenant Row-Level Security, React Native, Flutter, Python, Gemini API, Claude API, FastAPI, Docker, and Kubernetes."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    "name": "TheCodexThrill",
    "url": "https://thecodexthrill.com/",
    "publisher": { "@id": `${SITE_ORIGIN}/#organization` }
  }
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: "TheCodexThrill — #1 Software Development & IT Company in Agra & Mathura | Enterprise Web, Mobile Apps & AI Platforms",
    template: "%s | TheCodexThrill",
  },
  description:
    "TheCodexThrill is Agra & Mathura's premier software development and IT company. Headquartered in Agra with AI Lab in Mathura, we architect enterprise web platforms, iOS/Android mobile apps, autonomous AI agents, and secure cloud microservices with 6-month active SLA warranty.",
  keywords: [
    "software company agra",
    "it company mathura",
    "best software development company in agra",
    "top it companies in mathura",
    "software developers agra",
    "web development company agra",
    "mobile app developers mathura",
    "ai agent development india",
    "nextjs developers agra",
    "thecodexthrill",
    "enterprise software engineering",
    "agra it hub"
  ],
  applicationName: "TheCodexThrill",
  openGraph: {
    type: "website",
    siteName: "TheCodexThrill",
    title: "TheCodexThrill — #1 Software Development & IT Company in Agra & Mathura",
    description:
      "Enterprise web platforms, iOS/Android mobile apps, autonomous AI agents, and mission-critical cloud microservices engineered with 100% IP ownership and 6-month active warranty.",
    url: SITE_ORIGIN,
  },
  twitter: {
    card: "summary_large_image",
    title: "TheCodexThrill — #1 Software Development & IT Company in Agra & Mathura",
    description:
      "Enterprise web platforms, iOS/Android mobile apps, autonomous AI agents, and mission-critical cloud microservices engineered with 100% IP ownership and 6-month active warranty.",
  },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TheCodexThrill",
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Agra, Mathura, Uttar Pradesh, India",
    "geo.position": "27.1767;78.0081",
    "ICBM": "27.1767, 78.0081"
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
        {structuredData.map((entry) => (
          <script
            key={entry["@type"]}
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
