// JSON-LD builders for schema.org types used across the site.
// Facts here must match the Über-uns page; change both together.

export const SITE_URL = "https://xn--bestenfitnessstudiogerte-ccc.de";

const ORG_ID = `${SITE_URL}/#organization`;
const DAMIAN_ID = `${SITE_URL}/autor/damian-stal#person`;

export const TELJU_SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/telju-deutschland/" },
  { label: "Instagram", href: "https://www.instagram.com/telju.de/" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCHVP_-wBSNlw_W86Ex8W-MQ" },
];

export const DAMIAN_SAME_AS = ["https://www.linkedin.com/in/damian-stal-a1080b209/"];

type Json = Record<string, unknown>;

export function organizationSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Telju Fitness BeNeLux B.V.",
    alternateName: "Telju Fitness",
    legalName: "Telju Fitness BeNeLux B.V.",
    url: "https://www.telju.de",
    logo: "https://www.telju.de/images/telju-logo.svg",
    description:
      "Hersteller gewerblicher Fitnessgeräte aus Spanien, der neue Fitnessstudios von der Planung bis zur Übergabe einrichtet.",
    foundingDate: "2023",
    founder: [
      { "@type": "Person", "@id": DAMIAN_ID, name: "Damian Stal" },
      { "@type": "Person", name: "Jan Willem van der Klis" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Havenkant 2",
      postalCode: "4781 AA",
      addressLocality: "Moerdijk",
      addressCountry: "NL",
    },
    vatID: "NL866112881B01",
    telephone: "+31 6 18484802",
    email: "info@telju.de",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: "+31 6 18484802",
      email: "info@telju.de",
      availableLanguage: ["de", "nl", "en", "es"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
    },
    areaServed: ["DE", "AT", "CH", "NL", "BE", "LU"],
    knowsAbout: ["Fitnessgeräte", "Kraftgeräte", "Fitnessstudio-Planung", "Fitnessstudio-Einrichtung"],
    sameAs: TELJU_SOCIAL.map((s) => s.href),
  };
}

export function damianStalSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": DAMIAN_ID,
    name: "Damian Stal",
    url: `${SITE_URL}/autor/damian-stal`,
    jobTitle: "CEO und Mitgründer, Telju Fitness BeNeLux B.V.",
    worksFor: { "@type": "Organization", "@id": ORG_ID, name: "Telju Fitness BeNeLux B.V." },
    knowsAbout: ["Fitnessstudio-Planung", "Fitnessstudio-Einrichtung", "Kraftgeräte"],
    sameAs: DAMIAN_SAME_AS,
  };
}

export type Faq = { q: string; a: string };

export function faqPageSchema(faqs: Faq[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** Serialises JSON-LD for a script tag; escapes "<" so content cannot close the tag. */
export function jsonLd(data: Json | Json[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** WebPage (money page), Article or BlogPosting (posts) JSON-LD; dates are ISO (YYYY-MM-DD). */
export function contentPageSchema(page: {
  type: "WebPage" | "Article" | "BlogPosting";
  path: string;
  headline: string;
  description: string;
  published: string;
  modified: string;
  image?: string;
}): Json {
  const url = `${SITE_URL}${page.path}`;
  return {
    "@context": "https://schema.org",
    "@type": page.type,
    "@id": `${url}#page`,
    url,
    headline: page.headline,
    name: page.headline,
    description: page.description,
    inLanguage: "de-DE",
    datePublished: page.published,
    dateModified: page.modified,
    author: { "@type": "Person", "@id": DAMIAN_ID, name: "Damian Stal", url: `${SITE_URL}/autor/damian-stal` },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Telju Fitness BeNeLux B.V.", url: "https://www.telju.de" },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(page.image ? { image: `${SITE_URL}${page.image}` } : {}),
  };
}
