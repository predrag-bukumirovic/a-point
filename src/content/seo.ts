import type { Metadata } from "next";
import { dictionary } from ".";
import { projectHref, type Project } from "./projects";
import { serviceHref, type Service } from "./services";
import {
  BRAND,
  CONTACT,
  FOUNDED,
  LEGAL_NAME,
  POSTAL,
  SITE_URL,
  absoluteUrl,
} from "./site";

type Image = { url: string; width: number; height: number; alt: string };

export function pageMetadata(
  path: string,
  {
    title,
    description,
    image,
  }: { title?: string; description: string; image?: Image },
): Metadata {
  const { meta } = dictionary;

  return {
    title: title ?? { absolute: meta.title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: BRAND,
      locale: meta.ogLocale,
      url: path,
      title: title ? `${title} | ${BRAND}` : meta.title,
      description,
      images: [
        image ?? {
          url: "/media/og.jpg",
          width: 1200,
          height: 630,
          alt: meta.ogAlt,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

/* ---------- Strukturirani podaci (schema.org) ---------- */

const CONTEXT = "https://schema.org";
const STUDIO_ID = `${SITE_URL}/#studio`;

/** Gde studio radi (studio i svaka usluga). */
const AREAS = [
  "Dubai",
  "Abu Dhabi",
  "United Arab Emirates",
  "Middle East",
  "Cyprus",
  "Serbia",
];

/** Studio i sajt, na svim stranama. Iz WebSite Google uzima i naziv sajta u rezultatima pretrage. */
export function siteLd() {
  const { meta, aboutPage } = dictionary;
  const founders = aboutPage.team.people.filter((p) => /founder/i.test(p.role));

  return {
    "@context": CONTEXT,
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": STUDIO_ID,
        name: BRAND,
        legalName: LEGAL_NAME,
        foundingDate: FOUNDED,
        founder: founders.map(({ name, role }) => ({
          "@type": "Person",
          name,
          jobTitle: role,
        })),
        description: meta.description,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/media/logo.svg"),
        image: absoluteUrl("/media/og.jpg"),
        sameAs: [CONTACT.instagram],
        areaServed: AREAS,
        knowsAbout: [
          "Architecture",
          "Interior design",
          "Villa design",
          "3D visualisation",
          "Residential developments",
        ],
        address: [
          {
            "@type": "PostalAddress",
            postOfficeBoxNumber: POSTAL.box,
            addressLocality: POSTAL.city,
            addressCountry: POSTAL.country,
          },
          { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
          { "@type": "PostalAddress", addressLocality: "Belgrade", addressCountry: "RS" },
          { "@type": "PostalAddress", addressLocality: "Limassol", addressCountry: "CY" },
        ],
        ...(CONTACT.email && { email: CONTACT.email }),
        ...(CONTACT.phone && { telephone: CONTACT.phone }),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: absoluteUrl("/"),
        name: BRAND,
        alternateName: LEGAL_NAME,
        inLanguage: "en",
        publisher: { "@id": STUDIO_ID },
      },
    ],
  };
}

type Crumb = { name: string; path: string };

/** Putanja do strane (Home › ... › strana); Google je prikazuje umesto adrese u rezultatima. */
export function breadcrumbsLd(...trail: Crumb[]) {
  const home = dictionary.nav.links.find((l) => l.href === "/")?.label ?? BRAND;
  const crumbs = [{ name: home, path: "/" }, ...trail];

  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

/** Česta pitanja sa strane (kontakt, strana usluge). */
export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Projekat kao delo studija: opis, lokacija, godina i sve fotografije. */
export function projectLd(project: Project) {
  const url = absoluteUrl(projectHref(project.slug));

  return {
    "@context": CONTEXT,
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    url,
    name: project.title,
    description: project.summary,
    genre: project.category,
    keywords: project.scope.split(" · "),
    contentLocation: { "@type": "Place", name: project.location },
    ...(project.year && { dateCreated: project.year }),
    creator: { "@id": STUDIO_ID },
    image: project.gallery.map(({ src, alt }) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(src.src),
      caption: alt,
      width: src.width,
      height: src.height,
    })),
  };
}

/** Usluga studija: opis, gde se pruža i šta obuhvata. */
export function serviceLd(service: Service) {
  const url = absoluteUrl(serviceHref(service.slug));

  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: service.title,
    serviceType: service.title,
    description: service.meta.description,
    image: absoluteUrl(service.hero.src.src),
    provider: { "@id": STUDIO_ID },
    areaServed: AREAS,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.title,
      itemListElement: service.includes.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}
