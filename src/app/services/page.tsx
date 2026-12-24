import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import ServicesPage from "@/components/pages/ServicesPage";
import { dictionary } from "@/content";
import { breadcrumbsLd, pageMetadata } from "@/content/seo";

export const metadata: Metadata = pageMetadata("/services", dictionary.servicesPage.meta);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbsLd({ name: dictionary.servicesPage.hero.label, path: "/services" })} />
      <ServicesPage />
    </>
  );
}
