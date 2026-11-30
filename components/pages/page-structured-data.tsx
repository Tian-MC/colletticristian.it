import { getDictionary, paths, type Page } from "@/content/i18n";
import { site } from "@/content/site";
import type { CaseKey, Locale, ServiceKey } from "@/content/types";
import { absoluteUrl, areaServed, contactNode, jsonLd, personNode, schemaIds, serviceId, webPageNode, websiteNode } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { caseInfo } from "./cases";

export function PageStructuredData({ locale, page }: { locale: Locale; page: Exclude<Page, "home"> }) {
  const t = getDictionary(locale);
  const url = absoluteUrl(paths[page][locale]);
  const meta = pageMeta(t, page);
  const person = { "@id": schemaIds.person };
  const key = page.startsWith("case-") ? (page.slice("case-".length) as CaseKey) : null;
  const service = page !== "privacy" && !key ? (page as ServiceKey) : null;
  const name = key ? t.pages.cases[key].nav : service ? t.pages.services[service].nav : t.privacy.metaTitle;

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.pages.common.breadcrumbHome, item: absoluteUrl(paths.home[locale]) },
      { "@type": "ListItem", position: 2, name, item: url },
    ],
  };

  const info = key ? caseInfo(t, key) : null;
  const listings = site.listings.filter((listing) => listing.service === service);
  const main = key && info
    ? {
        "@type": "CreativeWork",
        "@id": `${url}#lavoro`,
        name: t.pages.cases[key].meta.title,
        description: meta.description,
        url,
        inLanguage: t.meta.language,
        image: `${site.url}${info.image}`,
        ...(t.pages.cases[key].authored ? { creator: person } : {}),
        about: info.domain
          ? { "@type": "WebSite", name: info.name, url: `https://${info.domain}` }
          : { "@type": "WebApplication", name: info.name, applicationCategory: "BusinessApplication", browserRequirements: "Browser web" },
      }
    : service
      ? {
          "@type": "Service",
          "@id": serviceId(service, locale),
          name: meta.title,
          serviceType: t.pages.services[service].serviceType,
          description: meta.description,
          url,
          provider: person,
          areaServed: areaServed(locale),
          ...(listings.length
            ? { subjectOf: listings.map((listing) => ({ "@type": "WebPage", name: `${meta.title} · ${listing.label}`, url: listing.href })) }
            : {}),
        }
      : null;

  const webPage = webPageNode(locale, paths[page][locale], meta.title, meta.description, {
    breadcrumb: { "@id": `${url}#breadcrumb` },
    ...(main ? { mainEntity: { "@id": main["@id"] } } : {}),
  });

  const data = {
    "@context": "https://schema.org",
    "@graph": [webPage, breadcrumbs, ...(main ? [main] : []), websiteNode(), personNode(locale), contactNode(locale)],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />;
}
