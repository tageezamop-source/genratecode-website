import { siteConfig } from "@/lib/site-config";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const ORG_ID = `${siteConfig.url}/#organization`;

export function AboutPageJsonLd({ name, description }: { name: string; description: string }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name,
        description,
        url: `${siteConfig.url}/about`,
        mainEntity: { "@id": ORG_ID },
        about: { "@id": ORG_ID },
      }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: siteConfig.name,
        alternateName: "GenrateCode",
        slogan: siteConfig.tagline,
        url: siteConfig.url,
        knowsAbout: [
          "MVP development",
          "SaaS development",
          "AI automation",
          "Custom software development",
          "Internal tools and dashboards",
          "Agentic AI and RAG",
        ],
        areaServed: "Worldwide",
        hasMap: siteConfig.address.mapsUrl,
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50 },
        logo: `${siteConfig.url}/logo.png`,
        image: `${siteConfig.url}/og.png`,
        description: siteConfig.description,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          postalCode: siteConfig.address.postalCode,
          addressLocality: siteConfig.address.locality,
          addressRegion: siteConfig.address.region,
          addressCountry: siteConfig.address.country,
        },
        sameAs: [
          siteConfig.social.twitter,
          siteConfig.social.linkedin,
          siteConfig.social.instagram,
        ],
        priceRange: "$$",
      }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${siteConfig.url}${item.path}`,
        })),
      }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: name,
        name,
        description,
        url: `${siteConfig.url}${path}`,
        provider: {
          "@type": "ProfessionalService",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        areaServed: "Worldwide",
      }}
    />
  );
}

export function FAQJsonLd({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      }}
    />
  );
}
