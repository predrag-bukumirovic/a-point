import { dictionary } from "@/content";
import { Media, SectionHead, TextLink, delay } from "@/components/ui";
import styles from "./About.module.scss";

export default function About() {
  const { about } = dictionary.home;
  const [big, small] = about.images;

  return (
    <section className={styles.about}>
      <div className={styles.top}>
        <SectionHead
          label={about.label}
          lines={about.lines}
          className={styles.statement}
        />
        <div className={styles.text} data-reveal>
          <p className="body-text r-fade" style={delay(0.3)}>
            {about.text}
          </p>
          <TextLink
            href={about.cta.href}
            label={about.cta.label}
            className="r-fade"
            style={delay(0.45)}
          />
        </div>
      </div>

      <div className={styles.images} data-reveal>
        <Media
          image={small}
          sizes="(max-width: 760px) 50vw, 28vw"
          className={styles.small}
          style={delay(0.25)}
          reveal
        />
        <Media
          image={big}
          sizes="(max-width: 760px) 100vw, 58vw"
          className={styles.big}
          reveal
        />
      </div>
    </section>
  );
}
