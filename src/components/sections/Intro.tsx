import { Facts, Paragraphs, delay } from "@/components/ui";
import styles from "./Intro.module.scss";

/**
 * Uvod ispod naslovne slike: oznaka levo, a desno krupan tekst, pasusi
 * u dve kolone i podaci (About, strana usluge).
 */
export default function Intro({
  label,
  text,
  paragraphs,
  facts,
}: {
  label: string;
  text: string;
  paragraphs?: string[];
  facts?: { label: string; value: string }[];
}) {
  return (
    <section className={styles.intro} data-reveal>
      <p className="label r-fade">{label}</p>
      <div>
        <p className={`${styles.statement} r-fade`} style={delay(0.15)}>
          {text}
        </p>
        {paragraphs && (
          <div className={styles.columns}>
            <Paragraphs texts={paragraphs} start={0.25} />
          </div>
        )}
        {facts && (
          <Facts
            items={facts}
            className={styles.facts}
            start={0.3}
            step={0.1}
          />
        )}
      </div>
    </section>
  );
}
