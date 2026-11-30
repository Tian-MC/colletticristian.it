import type { Metadata } from "next";
import { PageStructuredData } from "@/components/pages/page-structured-data";
import { PrivacyPage } from "@/components/sections/privacy-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("it", "privacy");

export default function ItalianPrivacy() {
  return (
    <>
      <PageStructuredData locale="it" page="privacy" />
      <PrivacyPage locale="it" />
    </>
  );
}
