import { dictionary } from "@/content";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import {
  Heading,
  InfoList,
  Media,
  SectionHead,
  cx,
  delay,
} from "@/components/ui";
import styles from "./ServicesPage.module.scss";

export default function ServicesPage() {
  const { servicesPage: s } = dictionary;

  return (
    <SiteFrame>
      <PageHero
        image={s.hero.image}
        label={s.hero.label}
        lines={s.hero.lines}
        text={s.hero.text}
      />

      <div className={styles.list}>
        {s.items.map((item, i) => (
          <article
            key={item.id}
            id={item.id}
            className={cx(styles.service, i % 2 === 1 && styles.reverse)}
          >
            <div className={styles.media} data-reveal>
              <Media
                image={item.image}
                sizes="(max-width: 900px) 100vw, 64vw"
                className={styles.frame}
                reveal
              />
            </div>
            <div className={styles.body} data-reveal>
              <Heading lines={[item.title]} />
              <p className="body-text r-fade" style={delay(0.25)}>
                {item.text}
              </p>
              <p
                className={`label ${styles.includesLabel} r-fade`}
                style={delay(0.35)}
              >
                {s.includesLabel}
              </p>
              <ul className={`${styles.includes} r-fade`} style={delay(0.4)}>
                {item.includes.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <section className={styles.process}>
        <SectionHead label={s.process.label} lines={s.process.lines} />
        <InfoList
          items={s.process.steps}
          className={styles.steps}
          start={0.1}
          step={0.08}
          ordered
        />
      </section>

      <CtaBand />
    </SiteFrame>
  );
}
