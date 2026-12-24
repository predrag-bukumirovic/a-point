import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/layout/JsonLd";
import ProjectPage from "@/components/pages/ProjectPage";
import { dictionary } from "@/content";
import {
  PROJECT_SLUGS,
  getNextProject,
  getProject,
  projectHref,
} from "@/content/projects";
import { breadcrumbsLd, pageMetadata, projectLd } from "@/content/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const { src, alt } = project.hero;
  return pageMetadata(`/projects/${slug}`, {
    title: `${project.title} - ${project.category} in ${project.location}`,
    description: project.summary,
    image: { url: src.src, width: src.width, height: src.height, alt },
  });
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbsLd(
            { name: dictionary.projectsPage.label, path: "/projects" },
            { name: project.title, path: projectHref(slug) },
          ),
          projectLd(project),
        ]}
      />
      <ProjectPage project={project} next={getNextProject(slug)} />
    </>
  );
}
