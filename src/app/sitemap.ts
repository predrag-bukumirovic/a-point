import type { MetadataRoute } from "next";
import { getProjects, projectHref } from "@/content/projects";
import { getServices, serviceHref } from "@/content/services";
import { PAGES, absoluteUrl } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = PAGES.map(({ path, updated }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
    priority: path === "/" ? 1 : 0.7,
  }));

  // Fotografije projekta idu u sitemap da bi ih Google našao i u pretrazi slika.
  const projects = getProjects().map(({ slug, updated, gallery }) => ({
    url: absoluteUrl(projectHref(slug)),
    lastModified: updated,
    priority: 0.7,
    images: gallery.map(({ src }) => absoluteUrl(src.src)),
  }));

  const services = getServices().map(({ slug, updated, hero, scope }) => ({
    url: absoluteUrl(serviceHref(slug)),
    lastModified: updated,
    priority: 0.8,
    images: [hero, scope.image].map(({ src }) => absoluteUrl(src.src)),
  }));

  return [...pages, ...services, ...projects];
}
