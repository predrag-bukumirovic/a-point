import { dictionary } from "@/content";
import { getServices, serviceCard } from "@/content/services";
import ServiceCards from "@/components/sections/ServiceCards";
import { Banner, SectionHead, TextLink, delay } from "@/components/ui";
import styles from "./Services.module.scss";

export default function Services() {
  const { services } = dictionary.home;

  return (
    <section className={styles.services}>
      <Banner image={services.background} className={styles.banner}>
        <SectionHead
          label={services.label}
          lines={services.lines}
          reveal={false}
        />
        <p className="r-fade" style={delay(0.35)}>
          {services.text}
        </p>
        <TextLink
          href={services.cta.href}
          label={services.cta.label}
          className="r-fade"
          style={delay(0.5)}
        />
      </Banner>

      <ServiceCards
        items={getServices().map(serviceCard)}
        className={styles.list}
      />
    </section>
  );
}
