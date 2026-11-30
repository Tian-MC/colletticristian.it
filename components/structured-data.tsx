import { getDictionary, paths } from "@/content/i18n";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { absoluteUrl, businessNode, contactNode, jsonLd, personNode, schemaIds, webPageNode, websiteNode } from "@/lib/schema";

export function StructuredData({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      {
        ...webPageNode(locale, paths.home[locale], t.meta.title, t.meta.description, {
          mainEntity: { "@id": schemaIds.person },
          about: { "@id": schemaIds.person },
          primaryImageOfPage: absoluteUrl(site.photo),
        }),
        "@type": "ProfilePage",
      },
      personNode(locale),
      contactNode(locale),
      businessNode(locale),
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(data)} />;
}
