import type { Img } from "@/content/site";
import FaqList from "@/components/sections/FaqList";
import { Media, SectionHead, cx, delay } from "@/components/ui";
import styles from "./FaqSection.module.scss";

/** Česta pitanja: naslov (i mala slika ispod njega) levo, pitanja desno. */
export default function FaqSection({
  label,
  lines,
  items,
  image,
  className,
}: {
  label: string;
  lines: string[];
  items: { q: string; a: string }[];
  image?: Img;
  className?: string;
}) {
  return (
    <section className={cx(styles.faq, className)}>
      <div>
        <SectionHead label={label} lines={lines} />
        {image && (
          <div className={styles.media} data-reveal>
            <Media
              image={image}
              sizes="(max-width: 900px) 100vw, 30vw"
              className={styles.frame}
              style={delay(0.2)}
              reveal
            />
          </div>
        )}
      </div>
      <FaqList items={items} />
    </section>
  );
}
