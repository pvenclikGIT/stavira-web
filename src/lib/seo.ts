import type { Metadata } from "next";
import { siteConfig } from "./config";

interface PageMetaOptions {
  title?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path = "",
  noIndex = false,
  image,
}: PageMetaOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.shortName}`
    : `${siteConfig.shortName} — ${siteConfig.tagline}`;

  const pageDescription = description ?? siteConfig.description;
  const pageUrl = `${siteConfig.url}${path}`;
  const ogImage = image ?? `${siteConfig.url}/og-image.jpg`;

  return {
    title: pageTitle,
    description: pageDescription,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: pageUrl,
      languages: { "cs-CZ": pageUrl },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: pageUrl,
      siteName: siteConfig.name,
      title: pageTitle,
      description: pageDescription,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [ogImage],
    },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    formatDetection: { email: false, telephone: false },
    keywords: [
      "stavební firma Praha",
      "rekonstrukce bytu Praha",
      "klempířské práce Praha",
      "rekonstrukce koupelny",
      "obklady a dlažby Praha",
      "zednické práce",
      "stavební práce na klíč",
      "STAVIRA",
      "stavební firma středočeský kraj",
    ],
  };
}

/** Local Business schema.org JSON-LD */
export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/og-image.jpg`,
    priceRange: "$$",
    currenciesAccepted: "CZK",
    paymentAccepted: "Hotovost, Bankovní převod",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.zip,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 50.0755,
      longitude: 14.4378,
    },
    areaServed: [
      { "@type": "City", name: "Praha" },
      { "@type": "AdministrativeArea", name: "Středočeský kraj" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
    ],
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "87",
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Stavební služby",
      itemListElement: [
        "Rekonstrukce bytů a domů",
        "Klempířské práce",
        "Obklady a dlažby",
        "Štukatérství a malby",
        "Rekonstrukce zahrad",
        "Koordinace řemesel",
      ].map((service, i) => ({
        "@type": "Offer",
        "@id": `${siteConfig.url}/#offer-${i}`,
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
  };
}

/** FAQ schema for the FAQ section */
export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** BreadcrumbList schema */
export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
