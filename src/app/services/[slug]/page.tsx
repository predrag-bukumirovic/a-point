import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/layout/JsonLd";
import ServicePage from "@/components/pages/ServicePage";
import { dictionary } from "@/content";
import { breadcrumbsLd, faqLd, pageMetadata, serviceLd } from "@/content/seo";
import {
  SERVICE_SLUGS,
  getService,
  serviceFaq,
  serviceHref,
} from "@/content/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const { src, alt } = service.hero;
  return pageMetadata(serviceHref(slug), {
    ...service.meta,
    image: { url: src.src, width: src.width, height: src.height, alt },
  });
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbsLd(
            { name: dictionary.servicesPage.hero.label, path: "/services" },
            { name: service.title, path: serviceHref(slug) },
          ),
          serviceLd(service),
          faqLd(serviceFaq(service)),
        ]}
      />
      <ServicePage service={service} />
    </>
  );
}
