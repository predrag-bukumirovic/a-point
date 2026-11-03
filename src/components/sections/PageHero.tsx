import type { ReactNode } from "react";
import type { Img } from "@/content/site";
import { Heading, Media } from "@/components/ui";
import styles from "./PageHero.module.scss";

export default function PageHero({
  image,
  label,
  lines,
  text,
  children,
}: {
  image: Img;
  label: string;
  lines: string[];
  text?: string;
  children?: ReactNode;
}) {
  return (
    <section className={styles.hero}>
      <Media
        image={image}
        sizes="100vw"
        className={styles.media}
        backdrop
        priority
      />
      <div className={styles.overlay} />

      <div className={styles.content}>
        <p className={`label ${styles.label}`}>{label}</p>
        <Heading as="h1" lines={lines} className={styles.title} start={0.4} />
        {(text || children) && (
          <div className={styles.bottom}>
            {text && <p>{text}</p>}
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
