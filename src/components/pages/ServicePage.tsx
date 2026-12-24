import type { CSSProperties } from "react";
import { dictionary } from "@/content";
import {
  getServiceProjects,
  getServices,
  serviceCard,
  serviceFaq,
  type Service,
} from "@/content/services";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import FaqSection from "@/components/sections/FaqSection";
import Intro from "@/components/sections/Intro";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import ServiceCards from "@/components/sections/ServiceCards";
import ServiceFeature from "@/components/sections/ServiceFeature";
import {
  ProjectCard,
  SectionHead,
  TextLink,
  cx,
  delay,
} from "@/components/ui";
import styles from "./ServicePage.module.scss";

/** Zaglavlje sekcije sa linkom desno (projekti, ostale usluge). */
function Head({
  label,
  lines,
  link,
}: {
  label: string;
  lines: string[];
  link: { href: string; label: string };
}) {
  return (
    <div className={styles.head} data-reveal>
      <SectionHead label={label} lines={lines} reveal={false} />
      <TextLink
        href={link.href}
        label={link.label}
        className="r-fade"
        style={delay(0.3)}
      />
    </div>
  );
}

export default function ServicePage({ service }: { service: Service }) {
  const { servicePage: t, servicesPage, ui } = dictionary;
  const projects = getServiceProjects(service);
  const others = getServices().filter((s) => s.slug !== service.slug);
  // Jedan projekat ide preko cele širine, inače do tri u redu.
  const single = projects.length === 1;

  return (
    <SiteFrame>
      <PageHero
        image={service.hero}
        label={servicesPage.hero.label}
        lines={service.lines}
        text={service.text}
      />

      <Intro
        label={t.overview}
        text={service.intro.lead}
        paragraphs={service.intro.paragraphs}
        facts={[
          { label: t.facts.clients, value: service.clients },
          { label: t.facts.region, value: t.region },
          { label: t.facts.pairs, value: service.pairs },
        ]}
      />

      <ServiceFeature
        as="section"
        label={t.scope.label}
        lines={t.scope.lines}
        text={service.scope.text}
        image={service.scope.image}
        includesLabel={servicesPage.includesLabel}
        includes={service.includes}
        className={styles.scope}
        reverse
      />

      <Process
        label={t.process}
        lines={service.process.lines}
        steps={service.process.steps}
      />

      {projects.length > 0 && (
        <section className={styles.projects}>
          <Head
            label={t.projects.label}
            lines={t.projects.lines}
            link={{ href: "/projects", label: ui.allProjects }}
          />
          <ul
            className={cx(styles.grid, single && styles.single)}
            style={{ "--cols": Math.min(projects.length, 3) } as CSSProperties}
          >
            {projects.map((project) => (
              <li key={project.slug} data-reveal>
                <ProjectCard
                  project={project}
                  as="h3"
                  landscape={single}
                  sizes={
                    single
                      ? "(max-width: 900px) 100vw, 60vw"
                      : "(max-width: 900px) 100vw, 31vw"
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <FaqSection
        label={t.faq.label}
        lines={t.faq.lines}
        items={serviceFaq(service)}
      />

      <section className={styles.others}>
        <Head
          label={t.others.label}
          lines={t.others.lines}
          link={{ href: "/services", label: ui.allServices }}
        />
        <ServiceCards items={others.map(serviceCard)} />
      </section>

      <CtaBand />
    </SiteFrame>
  );
}
