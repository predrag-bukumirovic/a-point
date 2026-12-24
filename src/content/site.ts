import type { StaticImageData } from "next/image";

export const BRAND = "A Point";
export const LEGAL_NAME = "A Point I.D.A";
export const FOUNDED = "2011";

export const CONTACT = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@a-pnt.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+971 7 203 1618",
  whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "",
  instagram: "https://www.instagram.com/apoint_ida/",
  instagramHandle: "@apoint_ida",
  instagramDm: "https://ig.me/m/apoint_ida",
};

export const whatsappHref = (number: string, text: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

/** Gotovi linkovi za telefon i email; prazni ako podatak nije upisan. */
export const LINKS = {
  phone: CONTACT.phone && `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`,
  email: CONTACT.email && `mailto:${CONTACT.email}`,
};

export const POSTAL = { box: "331208", city: "Ras Al Khaimah", country: "AE" };

const gaId = process.env.NEXT_PUBLIC_GA_ID || "";
export const GA_ID = /^G-[A-Z0-9]+$/.test(gaId) ? gaId : "";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.a-pnt.com"
).replace(/\/$/, "");

/** Puna adresa strane ili fajla na sajtu. */
export const absoluteUrl = (path: string) =>
  SITE_URL + (path === "/" ? "" : path);

/**
 * Strane za sitemap. `updated` je datum poslednje značajne izmene sadržaja
 * strane (GGGG-MM-DD) - promeni ga kad se promene tekst ili slike na strani.
 */
export const PAGES = [
  { path: "/", updated: "2026-12-03" },
  { path: "/about", updated: "2026-12-03" },
  { path: "/projects", updated: "2026-11-03" },
  { path: "/services", updated: "2026-12-23" },
  { path: "/contact", updated: "2026-10-30" },
  { path: "/privacy", updated: "2026-10-30" },
];

export type Img = { src: StaticImageData; alt: string };
