import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/site-origin";

export function getPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = new URL(path, SITE_ORIGIN);
  const shareTitle = `${title} | TheCodexThrill`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "en-IN": url,
        "en-US": url,
        "x-default": url,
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
      title: shareTitle,
      description,
      url,
      images: [
        {
          url: `${SITE_ORIGIN}/icon.svg`,
          alt: `${title} — TheCodexThrill India`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
    },
  };
}

export function getBreadcrumbStructuredData(
  crumbs: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: crumb.name,
      item: new URL(crumb.path, SITE_ORIGIN).toString(),
    })),
  };
}

export function getServiceStructuredData(service: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: new URL(service.path, SITE_ORIGIN).toString(),
    provider: {
      "@type": "Organization",
      name: "TheCodexThrill",
      url: SITE_ORIGIN,
    },
  };
}

export function getArticleStructuredData(article: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: new URL(article.path, SITE_ORIGIN).toString(),
    author: {
      "@type": "Organization",
      name: "TheCodexThrill Engineering",
      url: SITE_ORIGIN,
    },
    publisher: {
      "@type": "Organization",
      name: "TheCodexThrill",
      url: SITE_ORIGIN,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_ORIGIN}/icon.svg`,
      },
    },
    datePublished: article.datePublished || "2026-10-01",
  };
}

export function getCaseStudyStructuredData(project: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    abstract: project.description,
    url: new URL(project.path, SITE_ORIGIN).toString(),
    creator: {
      "@type": "Organization",
      name: "TheCodexThrill",
      url: SITE_ORIGIN,
    },
  };
}

export function getFaqStructuredData(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getHowToStructuredData(
  steps: ReadonlyArray<{ name: string; summary: string; stepNumber?: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "TheCodexThrill 6-Stage Structured Software Delivery Lifecycle",
    description:
      "How TheCodexThrill India architects, designs, develops, tests, and launches enterprise web, mobile, CRM, and AI software with 100% IP ownership and a 6-month code warranty.",
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.summary,
    })),
  };
}

export function getServiceCatalogStructuredData(
  items: ReadonlyArray<{ title: string; description: string; slug: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "TheCodexThrill India Engineering Services",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: item.title,
        description: item.description,
        url: new URL(`/services/${item.slug}`, SITE_ORIGIN).toString(),
        provider: {
          "@type": "Organization",
          name: "TheCodexThrill",
          url: SITE_ORIGIN,
        },
      },
    })),
  };
}