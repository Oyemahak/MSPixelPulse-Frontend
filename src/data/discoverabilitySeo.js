import { allFaqs } from "./faqs.js";
import { locationPages } from "./locationPages.js";
import { servicePages, servicePath } from "./servicePages.js";
import {
  breadcrumbJsonLd,
  organizationId,
  seoReleaseDate,
  webPageJsonLd,
} from "./seoPages.js";
import { site } from "./site.js";
import {
  adSpendNotes,
  bundleCard,
  bundlePrices,
  marketingCurrency,
  marketingPriceCards,
  socialAddOns,
} from "./marketingPricing.js";

const absolute = (path = "/") => (path.startsWith("http") ? path : `${site.url}${path}`);
const websiteId = `${site.url}/#website`;

export const faqSeo = {
  path: "/faq",
  title: "Website Development FAQ | MSPixelPulse",
  description:
    "Answers about MSPixelPulse website development, WordPress, React, UX/UI, pricing, process, maintenance, Moodle LMS, school, and small-business website services.",
  canonical: "/faq",
  component: "src/pages/Faq.jsx",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${absolute("/faq")}#faq`,
      url: absolute("/faq"),
      isPartOf: { "@id": websiteId },
      mainEntity: allFaqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Frequently asked questions", path: "/faq" },
    ]),
  ],
  // Online-first location answers added 2026-12-13.
  lastModified: "2026-12-13",
};

// Published marketing prices as schema.org offers (owner approval, 13 Dec
// 2026). Every figure comes from marketingPricing.js, in CAD, before taxes.
// No ratings or reviews are ever added here.
function feeSpecs({ monthly, setup, setupName = "One-time setup fee" }) {
  return [
    ...(monthly
      ? [{ "@type": "UnitPriceSpecification", name: "Monthly management fee", price: monthly, priceCurrency: marketingCurrency, unitCode: "MON", unitText: "month", valueAddedTaxIncluded: false }]
      : []),
    ...(setup
      ? [{ "@type": "PriceSpecification", name: setupName, price: setup, priceCurrency: marketingCurrency, valueAddedTaxIncluded: false }]
      : []),
  ];
}

function marketingOffers(service, url) {
  if (!service.pricing?.published) return [];
  const offer = ({ name, price, specs, description, included }) => ({
    "@type": "Offer",
    name,
    url,
    ...(price ? { price } : {}),
    priceCurrency: marketingCurrency,
    priceSpecification: specs,
    description,
    itemOffered: { "@type": "Service", name, ...(included?.length ? { description: included.join("; ") } : {}) },
  });
  if (service.packages?.length) {
    return Object.entries(bundlePrices).map(([key, bundle]) => {
      const pkg = service.packages.find((item) => item.key === key);
      return offer({
        name: pkg?.name || key,
        // Digital Launch has no price of its own: its fee is added to the
        // website's published price, so only the specification carries it.
        price: bundle.monthly || undefined,
        specs: feeSpecs({
          monthly: bundle.monthly,
          setup: bundle.oneTime,
          setupName: bundle.monthly ? "One-time setup fee" : "One-time fee added to the published website price",
        }),
        description: `${bundle.priceLine}. ${bundleCard(key).adSpendNote}`,
        included: pkg?.highlights,
      });
    });
  }
  const tiers = marketingPriceCards(service.slug).map((card) =>
    offer({
      name: card.name,
      price: card.monthly,
      specs: feeSpecs({ monthly: card.monthly, setup: card.setupAmount }),
      description: card.adSpendNote,
      included: card.includes,
    }),
  );
  const extras = service.slug === "social-media-management"
    ? socialAddOns.map((addOn) =>
        offer({
          name: addOn.name,
          price: addOn.price,
          specs: [
            addOn.unit.includes("a month")
              ? { "@type": "UnitPriceSpecification", name: addOn.name, price: addOn.price, priceCurrency: marketingCurrency, unitCode: "MON", unitText: addOn.unit, valueAddedTaxIncluded: false }
              : { "@type": "PriceSpecification", name: `${addOn.name} (${addOn.unit})`, price: addOn.price, priceCurrency: marketingCurrency, valueAddedTaxIncluded: false },
          ],
          description: adSpendNotes.organic,
        }),
      )
    : [];
  return [...tiers, ...extras];
}

export function servicePageSeo(service) {
  const path = servicePath(service.slug);
  const serviceId = `${absolute(path)}#service`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId,
    name: service.name,
    serviceType: service.name,
    url: absolute(path),
    description: service.summary,
    keywords: [service.primaryIntent, ...(service.keywords || [])].filter(Boolean).join(", "),
    provider: { "@id": organizationId },
    areaServed: [
      { "@type": "City", name: "Toronto, Ontario, Canada" },
      { "@type": "City", name: "Brampton, Ontario, Canada" },
      { "@type": "City", name: "Mississauga, Ontario, Canada" },
      { "@type": "AdministrativeArea", name: "Greater Toronto Area, Ontario, Canada" },
      { "@type": "Country", name: "Canada" },
    ],
    audience: service.audience.map((audienceType) => ({
      "@type": "Audience",
      audienceType,
    })),
  };
  const offers = marketingOffers(service, absolute(path));
  if (offers.length) {
    serviceSchema.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: `${service.name} prices (CAD, before applicable taxes)`,
      itemListElement: offers,
    };
  }

  return {
    path,
    title: service.seoTitle,
    description: service.metaDescription,
    canonical: path,
    image: service.image || "/hero/mspixelpulse-web-design-collaboration.webp",
    imageAlt: service.imageAlt || `${service.name} service from MSPixelPulse`,
    component: "src/pages/ServiceDetail.jsx",
    lastModified: service.lastModified || seoReleaseDate,
    jsonLd: [
      serviceSchema,
      {
        ...webPageJsonLd(path, `${service.name} | MSPixelPulse`),
        mainEntity: { "@id": serviceId },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${absolute(path)}#faq`,
        mainEntity: service.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.name, path },
      ]),
    ],
  };
}

export const serviceSeoEntries = servicePages.map(servicePageSeo);

export function locationPageSeo(location) {
  const path = location.path;
  const serviceId = `${absolute(path)}#service`;

  return {
    path,
    title: location.seoTitle,
    description: location.metaDescription,
    canonical: path,
    image: location.image,
    imageAlt: location.imageAlt,
    component: "src/pages/LocationPage.jsx",
    lastModified: location.lastModified || seoReleaseDate,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": serviceId,
        name: "Web design and development for Brampton businesses",
        serviceType: "Website design and development",
        url: absolute(path),
        description: location.summary,
        provider: { "@id": organizationId },
        areaServed: { "@type": "City", name: "Brampton, Ontario, Canada" },
      },
      {
        ...webPageJsonLd(path, location.name),
        mainEntity: { "@id": serviceId },
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${absolute(path)}#faq`,
        mainEntity: location.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Web design Brampton", path },
      ]),
    ],
  };
}

export const locationSeoEntries = locationPages.map(locationPageSeo);
