import type { Metadata } from "next";
import JsonLd from "@/components/layout/JsonLd";
import ProjectsPage from "@/components/pages/ProjectsPage";
import { dictionary } from "@/content";
import { breadcrumbsLd, pageMetadata } from "@/content/seo";

export const metadata: Metadata = pageMetadata("/projects", dictionary.projectsPage.meta);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbsLd({ name: dictionary.projectsPage.label, path: "/projects" })} />
      <ProjectsPage />
    </>
  );
}
