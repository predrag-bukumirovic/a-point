import { dictionary } from "@/content";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import {
  Facts,
  InfoList,
  Media,
  Paragraphs,
  SectionHead,
  Studios,
  delay,
} from "@/components/ui";
import styles from "./AboutPage.module.scss";

export default function AboutPage() {
  const { aboutPage: s } = dictionary;

  return (
    <SiteFrame>
      <PageHero
        image={s.hero.image}
        label={s.hero.label}
        lines={s.hero.lines}
        text={s.hero.text}
      />

      <section className={styles.intro} data-reveal>
        <p className="label r-fade">{s.intro.label}</p>
        <div>
          <p className={`${styles.statement} r-fade`} style={delay(0.15)}>
            {s.intro.text}
          </p>
          <Facts
            items={s.facts}
            className={styles.facts}
            start={0.3}
            step={0.1}
          />
        </div>
      </section>

      <section className={styles.team}>
        <SectionHead label={s.team.label} lines={s.team.lines} />
        <div className={styles.people}>
          {s.team.people.map((person) => (
            <article key={person.email} className={styles.person} data-reveal>
              <Media
                image={person.photo}
                sizes="(max-width: 900px) 60vw, 22vw"
                className={styles.portrait}
                reveal
              />
              <div className={styles.name}>
                <h3 className="subheading r-fade" style={delay(0.15)}>
                  {person.name}
                </h3>
                <p className={`caps ${styles.role} r-fade`} style={delay(0.2)}>
                  {person.role}
                </p>
                <a
                  href={`mailto:${person.email}`}
                  className={`${styles.email} r-fade`}
                  style={delay(0.3)}
                >
                  {person.email}
                </a>
              </div>
              <div className={styles.bio}>
                <Paragraphs texts={person.bio} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.principles}>
        <SectionHead label={s.principles.label} lines={s.principles.lines} />
        <InfoList items={s.principles.items} className={styles.list} ordered />
      </section>

      <section className={styles.clients}>
        <SectionHead label={s.clients.label} lines={s.clients.lines} />
        <InfoList
          items={s.clients.items}
          className={`${styles.list} ${styles.clientList}`}
        />
      </section>

      <section className={styles.approach}>
        <div data-reveal>
          <Media
            image={s.approach.image}
            sizes="(max-width: 900px) 100vw, 42vw"
            className={styles.frame}
            reveal
          />
        </div>
        <div className={styles.approachText} data-reveal>
          <SectionHead
            label={s.approach.label}
            lines={s.approach.lines}
            reveal={false}
          />
          <Paragraphs texts={s.approach.paragraphs} />
        </div>
      </section>

      <section className={styles.locations}>
        <Media image={s.locations.image} sizes="100vw" backdrop />
        <div className={styles.locationsInner} data-reveal>
          <SectionHead
            label={s.locations.label}
            lines={s.locations.lines}
            reveal={false}
          />
          <p className={`${styles.locationsText} r-fade`} style={delay(0.3)}>
            {s.locations.text}
          </p>
          <ul className={styles.studios}>
            <Studios cityClassName={styles.city} start={0.4} step={0.1} />
          </ul>
        </div>
      </section>

      <CtaBand />
    </SiteFrame>
  );
}
