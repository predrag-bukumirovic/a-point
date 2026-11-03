import Link from "next/link";
import { dictionary, lightboxLabels } from "@/content";
import { getProjects, projectHref } from "@/content/projects";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { Arrow, Media, SectionHead, delay } from "@/components/ui";
import styles from "./ProjectsPage.module.scss";

export default function ProjectsPage() {
  const { projectsPage: p, ui } = dictionary;
  const { archive } = p;
  const projects = getProjects();

  return (
    <SiteFrame header="solid">
      <section className={styles.head}>
        <SectionHead as="h1" label={p.label} lines={p.lines} />
        <p className={`body-text ${styles.text}`} data-reveal>
          <span className="r-fade" style={delay(0.3)}>
            {p.text}
          </span>
        </p>
      </section>

      <ul className={styles.grid}>
        {projects.map((project, i) => (
          <li key={project.slug} className={styles.item} data-reveal>
            <Link href={projectHref(project.slug)} className={styles.card}>
              <Media
                image={project.cover}
                sizes="(max-width: 900px) 100vw, 46vw"
                className={styles.image}
                priority={i < 2}
                reveal
              />
              <div className={`${styles.meta} r-fade`} style={delay(0.2)}>
                <span>{project.category}</span>
                <span>
                  {project.location}
                  {project.year && ` — ${project.year}`}
                </span>
              </div>
              <h2
                className={`subheading ${styles.title} r-fade`}
                style={delay(0.28)}
              >
                {project.title}
              </h2>
              <span
                className={`caps ${styles.more} r-fade`}
                style={delay(0.34)}
              >
                {ui.viewProject}
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <section className={styles.archive}>
        <div className={styles.archiveHead} data-reveal>
          <SectionHead
            label={archive.label}
            lines={archive.lines}
            reveal={false}
          />
          <p className="body-text r-fade" style={delay(0.3)}>
            {archive.text}
          </p>
        </div>
        <ProjectGallery
          photos={archive.images}
          layout="grid"
          labels={lightboxLabels}
        />
      </section>

      <CtaBand />
    </SiteFrame>
  );
}
