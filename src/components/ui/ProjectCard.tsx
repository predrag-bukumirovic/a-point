import Link from "next/link";
import type { ElementType } from "react";
import { dictionary } from "@/content";
import { projectHref, type Project } from "@/content/projects";
import { Arrow } from "./icons";
import { delay } from "./delay";
import Media from "./Media";
import styles from "./ProjectCard.module.scss";

/**
 * Kartica projekta: naslovna slika, tip i lokacija, naziv i link. Stavku liste
 * sa data-reveal daje sekcija; razmeru slike menja preko --card-ratio.
 */
export default function ProjectCard({
  project,
  sizes,
  as: Title = "h2",
  priority,
  landscape,
}: {
  project: Project;
  sizes: string;
  as?: ElementType;
  priority?: boolean;
  /** Široka prva fotografija galerije umesto uspravne naslovne slike. */
  landscape?: boolean;
}) {
  return (
    <Link href={projectHref(project.slug)} className={styles.card}>
      <Media
        image={landscape ? project.hero : project.cover}
        sizes={sizes}
        className={styles.image}
        priority={priority}
        reveal
      />
      <div className={`${styles.meta} r-fade`} style={delay(0.2)}>
        <span>{project.category}</span>
        <span>
          {project.location}
          {project.year && ` - ${project.year}`}
        </span>
      </div>
      <Title className={`subheading ${styles.title} r-fade`} style={delay(0.28)}>
        {project.title}
      </Title>
      <span className={`caps ${styles.more} r-fade`} style={delay(0.34)}>
        {dictionary.ui.viewProject}
        <Arrow />
      </span>
    </Link>
  );
}
