import { dictionary } from "@/content";
import { Banner, Media, SectionHead, TextLink, delay } from "@/components/ui";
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

      <ol className={styles.list} data-reveal>
        {services.items.map((item, i) => (
          <li
            key={item.title}
            className={`${styles.item} r-fade`}
            style={delay(0.1 + i * 0.1)}
          >
            <Media
              image={item.image}
              sizes="(max-width: 760px) 50vw, 24vw"
              className={styles.image}
            />
            <h3 className={styles.title}>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>

      <p className={`caps ${styles.note}`}>{services.note}</p>
    </section>
  );
}
