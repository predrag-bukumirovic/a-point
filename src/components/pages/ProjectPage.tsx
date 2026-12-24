import Link from "next/link";
import { dictionary, lightboxLabels } from "@/content";
import { projectHref, type Project } from "@/content/projects";
import SiteFrame from "@/components/layout/SiteFrame";
import PageHero from "@/components/sections/PageHero";
import ProjectImages from "@/components/sections/ProjectImages";
import { Facts, Media, Paragraphs, TextLink, delay } from "@/components/ui";
import styles from "./ProjectPage.module.scss";

export default function ProjectPage({
  project,
  next,
}: {
  project: Project;
  next: Project;
}) {
  const { projectPage: t } = dictionary;

  const facts = [
    ...(project.year ? [{ label: t.year, value: project.year }] : []),
    { label: t.location, value: project.location },
    { label: t.type, value: project.category },
    { label: t.scope, value: project.scope },
    ...(project.credits
      ? [
          { label: t.client, value: project.credits.client },
          { label: t.architect, value: project.credits.architect },
        ]
      : []),
  ];

  return (
    <SiteFrame>
      {/* Naslovna slika, pa podaci o projektu, velika slika i slajder ostalih slika. */}
      <PageHero
        image={project.hero}
        label={project.category}
        lines={[project.title]}
        text={project.location}
      />

      <section className={styles.intro}>
        <div className={styles.overview}>
          <Facts items={facts} className={styles.facts} reveal />
          <div className={styles.story} data-reveal>
            <p className={`lead ${styles.summary} r-fade`}>{project.summary}</p>
            <Paragraphs texts={project.body} start={0.2} />
          </div>
        </div>
      </section>

      <div className={styles.media}>
        <ProjectImages
          photos={project.gallery.slice(1)}
          labels={{ ...lightboxLabels, gallery: t.gallery }}
        />
      </div>

      {project.film && (
        <section className={styles.film} data-reveal>
          <p className="label r-fade">{t.film}</p>
          <video
            className="r-fade"
            style={delay(0.15)}
            src={project.film.src}
            poster={project.film.poster}
            controls
            playsInline
            preload="none"
          />
        </section>
      )}

      <section className={styles.next}>
        <Link href={projectHref(next.slug)} className={styles.nextLink}>
          <Media
            image={next.hero}
            sizes="100vw"
            className={styles.nextImage}
            backdrop
          />
          <div className={styles.nextContent}>
            <span className="label">{t.next}</span>
            <span className={styles.nextTitle}>{next.title}</span>
            <span className="caps">{next.location}</span>
          </div>
        </Link>
        <div className={styles.back}>
          <TextLink href="/projects" label={t.back} />
        </div>
      </section>
    </SiteFrame>
  );
}
