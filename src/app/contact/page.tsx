import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import ContactPage from "@/components/pages/ContactPage";
import { dictionary } from "@/content";
import { breadcrumbsLd, faqLd, pageMetadata } from "@/content/seo";

export const metadata: Metadata = pageMetadata("/contact", dictionary.contactPage.meta);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbsLd({ name: dictionary.nav.contact.label, path: "/contact" }),
          faqLd(dictionary.contactPage.faq.items),
        ]}
      />
      <ContactPage />
    </>
  );
}
