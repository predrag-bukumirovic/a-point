import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import PrivacyPage from "@/components/pages/PrivacyPage";
import { dictionary } from "@/content";
import { breadcrumbsLd, pageMetadata } from "@/content/seo";

export const metadata: Metadata = pageMetadata("/privacy", dictionary.privacyPage.meta);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbsLd({ name: dictionary.privacyPage.title, path: "/privacy" })} />
      <PrivacyPage />
    </>
  );
}
