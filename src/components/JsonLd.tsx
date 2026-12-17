import { COMPANY, SERVICES, type ServiceItem } from "@/data/elisand";
import { SHOP_ITEMS } from "@/data/shop";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://elisandgroup.com";

export function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "RealEstateAgent"],
    "@id": `${BASE_URL}/#organization`,
    name: COMPANY.name,
    alternateName: COMPANY.brand,
    url: BASE_URL,
    logo: `${BASE_URL}/images/elisand-logo.jpg`,
    image: `${BASE_URL}/images/hero-home.jpg`,
    description:
      "Ghanaian-owned construction, architectural design, cured sandcrete block production, verified real estate, borehole drilling, landscaping, mortgage facilitation, and construction equipment company based in Cape Coast, Central Region, Ghana.",
    slogan: COMPANY.tagline,
    foundingDate: COMPANY.since,
    founder: {
      "@type": "Person",
      name: COMPANY.ceo,
      jobTitle: COMPANY.ceoTitle,
    },
    telephone: COMPANY.phones,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Off CCTU Road, adjacent GNAT Regional Office",
      addressLocality: "Cape Coast",
      addressRegion: "Central Region",
      addressCountry: "GH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 5.1053,
      longitude: -1.2466,
    },
    areaServed: [
      { "@type": "City", name: "Cape Coast" },
      { "@type": "City", name: "Elmina" },
      { "@type": "AdministrativeArea", name: "Central Region, Ghana" },
      { "@type": "Country", name: "Ghana" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "08:00",
        closes: "17:30",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Elisand Construction, Property & Supply Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          url: `${BASE_URL}/services/${s.slug}`,
        },
      })),
    },
  };

  return <JsonLdScript data={data} />;
}

export function ServicePageJsonLd({ service }: { service: ServiceItem }) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.category,
    description: service.description,
    url: `${BASE_URL}/services/${service.slug}`,
    image: `${BASE_URL}${service.image}`,
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": `${BASE_URL}/#organization`,
      name: COMPANY.name,
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Central Region, Ghana",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${BASE_URL}/services`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: `${BASE_URL}/services/${service.slug}`,
      },
    ],
  };

  const faqSchema =
    service.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.a,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLdScript data={serviceSchema} />
      <JsonLdScript data={breadcrumbSchema} />
      {faqSchema && <JsonLdScript data={faqSchema} />}
    </>
  );
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return <JsonLdScript data={data} />;
}

export function ShopCatalogJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Elisand Sales Shop — Land, Properties, Blocks & Construction Equipment",
    url: `${BASE_URL}/shop`,
    numberOfItems: SHOP_ITEMS.length,
    itemListElement: SHOP_ITEMS.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type":
          item.category === "Land & Plots" || item.category === "Properties"
            ? "RealEstateListing"
            : "Product",
        name: item.title,
        description: item.summary,
        image: `${BASE_URL}${item.image}`,
        ...(item.priceGHS !== null
          ? {
              offers: {
                "@type": "Offer",
                priceCurrency: "GHS",
                price: item.priceGHS,
                availability: "https://schema.org/InStock",
                seller: {
                  "@type": "Organization",
                  name: COMPANY.name,
                },
              },
            }
          : {}),
      },
    })),
  };

  return <JsonLdScript data={data} />;
}
