import type { Metadata } from "next";
import { PageStructuredData } from "@/components/pages/page-structured-data";
import { PrivacyPage } from "@/components/sections/privacy-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata("en", "privacy");

export default function EnglishPrivacy() {
  return (
    <>
      <PageStructuredData locale="en" page="privacy" />
      <PrivacyPage locale="en" />
    </>
  );
}
