import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import AboutPage from "@/components/pages/AboutPage";
import { dictionary } from "@/content";
import { breadcrumbsLd, pageMetadata } from "@/content/seo";

export const metadata: Metadata = pageMetadata("/about", dictionary.aboutPage.meta);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbsLd({ name: dictionary.aboutPage.hero.label, path: "/about" })} />
      <AboutPage />
    </>
  );
}
