import { dictionary, lightboxLabels } from "@/content";
import { getProjects } from "@/content/projects";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import ProjectGallery from "@/components/sections/ProjectGallery";
import { ProjectCard, SectionHead, delay } from "@/components/ui";
import styles from "./ProjectsPage.module.scss";

export default function ProjectsPage() {
  const { projectsPage: p } = dictionary;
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
            <ProjectCard
              project={project}
              sizes="(max-width: 900px) 100vw, 46vw"
              priority={i < 2}
            />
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
