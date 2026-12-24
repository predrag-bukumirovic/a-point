import { dictionary } from "@/content";
import { getServices, serviceHref } from "@/content/services";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import Process from "@/components/sections/Process";
import ServiceFeature from "@/components/sections/ServiceFeature";
import { TextLink } from "@/components/ui";
import styles from "./ServicesPage.module.scss";

export default function ServicesPage() {
  const { servicesPage: s, ui } = dictionary;

  return (
    <SiteFrame>
      <PageHero
        image={s.hero.image}
        label={s.hero.label}
        lines={s.hero.lines}
        text={s.hero.text}
      />

      <div className={styles.list}>
        {getServices().map((service, i) => (
          <ServiceFeature
            key={service.slug}
            id={service.slug}
            lines={[service.title]}
            text={service.text}
            image={service.image}
            includesLabel={s.includesLabel}
            includes={service.includes}
            reverse={i % 2 === 1}
          >
            <TextLink href={serviceHref(service.slug)} label={ui.viewService} />
          </ServiceFeature>
        ))}
      </div>

      <Process
        label={s.process.label}
        lines={s.process.lines}
        steps={s.process.steps}
      />

      <CtaBand />
    </SiteFrame>
  );
}
