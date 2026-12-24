import type { ElementType, ReactNode } from "react";
import type { Img } from "@/content/site";
import { Heading, Media, SectionHead, cx, delay } from "@/components/ui";
import styles from "./ServiceFeature.module.scss";

/**
 * Usluga uz veliku sliku koja ide do ivice ekrana: naslov, opis i šta usluga
 * obuhvata. Sekcija daje bočni razmak (--pad); reverse stavlja sliku desno.
 */
export default function ServiceFeature({
  id,
  as: Tag = "article",
  label,
  lines,
  text,
  image,
  includesLabel,
  includes,
  reverse,
  className,
  children,
}: {
  id?: string;
  as?: ElementType;
  /** Mala oznaka iznad naslova; bez nje ide samo naslov. */
  label?: string;
  lines: string[];
  text: string;
  image: Img;
  includesLabel: string;
  includes: string[];
  reverse?: boolean;
  className?: string;
  /** Link ispod spiska. */
  children?: ReactNode;
}) {
  return (
    <Tag
      id={id}
      className={cx(styles.feature, reverse && styles.reverse, className)}
    >
      <div className={styles.media} data-reveal>
        <Media
          image={image}
          sizes="(max-width: 900px) 100vw, 64vw"
          className={styles.frame}
          reveal
        />
      </div>
      <div className={styles.body} data-reveal>
        {label ? (
          <SectionHead label={label} lines={lines} reveal={false} />
        ) : (
          <Heading lines={lines} />
        )}
        <p className="body-text r-fade" style={delay(0.25)}>
          {text}
        </p>
        <p
          className={`label ${styles.includesLabel} r-fade`}
          style={delay(0.35)}
        >
          {includesLabel}
        </p>
        <ul className={`${styles.includes} r-fade`} style={delay(0.4)}>
          {includes.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {children && (
          <div className={`${styles.more} r-fade`} style={delay(0.5)}>
            {children}
          </div>
        )}
      </div>
    </Tag>
  );
}
