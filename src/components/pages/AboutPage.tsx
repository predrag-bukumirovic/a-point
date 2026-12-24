import { dictionary } from "@/content";
import SiteFrame from "@/components/layout/SiteFrame";
import CtaBand from "@/components/sections/CtaBand";
import Intro from "@/components/sections/Intro";
import PageHero from "@/components/sections/PageHero";
import {
  InfoList,
  Media,
  Paragraphs,
  SectionHead,
  Studios,
  delay,
} from "@/components/ui";
import styles from "./AboutPage.module.scss";

// Portreti direktora i tima su široki jednu kolonu mreže (4, 3 ili 2 kolone).
const PORTRAIT_SIZES = "(max-width: 900px) 50vw, (max-width: 1200px) 33vw, 25vw";

/** Ime i uloga uz portret (direktori i tim). */
function PersonTitle({ name, role }: { name: string; role: string }) {
  return (
    <>
      <h3 className="subheading r-fade" style={delay(0.15)}>
        {name}
      </h3>
      <p className={`caps ${styles.role} r-fade`} style={delay(0.2)}>
        {role}
      </p>
    </>
  );
}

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

      <Intro label={s.intro.label} text={s.intro.text} facts={s.facts} />

      <section className={styles.team}>
        <SectionHead label={s.team.label} lines={s.team.lines} />
        <div className={styles.people}>
          {s.team.people.map((person) => (
            <article key={person.email} className={styles.person} data-reveal>
              <Media
                image={person.photo}
                sizes={PORTRAIT_SIZES}
                className={styles.portrait}
                reveal
              />
              <div className={styles.name}>
                <PersonTitle name={person.name} role={person.role} />
                <a
                  href={`mailto:${person.email}`}
                  className={`${styles.email} r-fade`}
                  style={delay(0.25)}
                >
                  {person.email}
                </a>
              </div>
              <div className={styles.bio}>
                <Paragraphs texts={person.bio} start={0.35} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.staff}>
        <SectionHead label={s.staff.label} lines={s.staff.lines} />
        <ul className={styles.members}>
          {s.staff.people.map((person) => (
            <li key={person.name} className={styles.member} data-reveal>
              <Media
                image={person.photo}
                sizes={PORTRAIT_SIZES}
                className={styles.portrait}
                reveal
              />
              <div className={styles.caption}>
                <PersonTitle name={person.name} role={person.role} />
              </div>
            </li>
          ))}
        </ul>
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
