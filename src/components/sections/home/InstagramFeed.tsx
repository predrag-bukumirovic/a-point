import { dictionary } from "@/content";
import {
  Arrow,
  EXTERNAL,
  Media,
  SectionHead,
  TextLink,
  delay,
} from "@/components/ui";
import styles from "./InstagramFeed.module.scss";

export default function InstagramFeed() {
  const { instagram } = dictionary.home;

  return (
    <section className={styles.instagram}>
      <div className={styles.head} data-reveal>
        <SectionHead
          label={instagram.label}
          lines={instagram.lines}
          reveal={false}
        />
        <TextLink
          href={instagram.cta.href}
          label={instagram.cta.label}
          className="r-fade"
          style={delay(0.3)}
          external
        />
      </div>

      <ul className={styles.grid} data-reveal>
        {instagram.items.map((item, i) => (
          <li key={item.href}>
            <a href={item.href} className={styles.item} {...EXTERNAL}>
              <Media
                image={item.image}
                sizes="(max-width: 760px) 50vw, 25vw"
                className={styles.image}
                style={delay(0.1 + i * 0.12)}
                reveal
              >
                <div className={styles.hover}>
                  <p>{item.text}</p>
                  <span className={styles.more}>
                    {instagram.more}
                    <Arrow />
                  </span>
                </div>
              </Media>
              <p className="caps r-fade" style={delay(0.4 + i * 0.12)}>
                {item.title}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
