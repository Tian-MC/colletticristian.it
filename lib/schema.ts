import { getDictionary, paths, serviceKeys } from "@/content/i18n";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";

export const schemaIds = {
  person: `${site.url}/#person`,
  website: `${site.url}/#website`,
  business: `${site.url}/#business`,
  contact: `${site.url}/#contact`,
};

export const absoluteUrl = (path: string) => (path === "/" ? site.url : `${site.url}${path}`);

export const serviceId = (key: (typeof serviceKeys)[number], locale: Locale) => `${absoluteUrl(paths[key][locale])}#servizio`;

const telephone = site.phoneHref.replace("tel:", "");

export const areaServed = (locale: Locale) => [
  { "@type": "City", name: site.city },
  { "@type": "Country", name: locale === "en" ? "Italy" : "Italia" },
];

const address = {
  "@type": "PostalAddress",
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
};

export function personNode(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "Person",
    "@id": schemaIds.person,
    name: site.name,
    givenName: site.givenName,
    additionalName: site.additionalName,
    familyName: site.familyName,
    alternateName: [site.fullName, site.alias],
    description: t.hero.subtitle,
    url: site.url,
    image: { "@type": "ImageObject", url: absoluteUrl(site.photo), width: 800, height: 1128, caption: site.name },
    jobTitle: t.meta.jobTitle,
    email: site.email,
    telephone,
    contactPoint: { "@id": schemaIds.contact },
    workLocation: { "@type": "Place", address },
    knowsAbout: [...serviceKeys.map((key) => t.pages.services[key].serviceType), ...site.skills],
    sameAs: site.profiles.map((profile) => profile.href),
  };
}

export function contactNode(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "ContactPoint",
    "@id": schemaIds.contact,
    contactType: t.contact.eyebrow,
    email: site.email,
    telephone,
    url: `${absoluteUrl(paths.home[locale])}#${t.ids.contact}`,
    areaServed: areaServed(locale),
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.contactHours.days,
      opens: site.contactHours.opens,
      closes: site.contactHours.closes,
    },
  };
}

export function businessNode(locale: Locale) {
  const t = getDictionary(locale);
  return {
    "@type": "ProfessionalService",
    "@id": schemaIds.business,
    name: site.name,
    url: site.url,
    description: t.meta.description,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og/cristian-colletti-${locale}.jpg`,
    email: site.email,
    telephone,
    address,
    areaServed: areaServed(locale),
    contactPoint: { "@id": schemaIds.contact },
    founder: { "@id": schemaIds.person },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.services.eyebrow,
      itemListElement: serviceKeys.map((key) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": serviceId(key, locale),
          name: t.pages.services[key].meta.title,
          serviceType: t.pages.services[key].serviceType,
          url: absoluteUrl(paths[key][locale]),
          provider: { "@id": schemaIds.person },
        },
      })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    url: site.url,
    name: site.name,
    alternateName: ["colletticristian.it"],
    inLanguage: [getDictionary("it").meta.language, getDictionary("en").meta.language],
    publisher: { "@id": schemaIds.person },
  };
}

export function webPageNode(locale: Locale, path: string, name: string, description: string, extra: Record<string, unknown> = {}) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${url}#pagina`,
    url,
    name,
    description,
    inLanguage: getDictionary(locale).meta.language,
    isPartOf: { "@id": schemaIds.website },
    author: { "@id": schemaIds.person },
    ...extra,
  };
}

export function jsonLd(data: object) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
