import Link from "next/link";
import type { CSSProperties } from "react";
import type { Img } from "@/content/site";
import { Media, cx, delay } from "@/components/ui";
import styles from "./ServiceCards.module.scss";

export type ServiceCardItem = {
  href: string;
  title: string;
  text: string;
  image: Img;
};

/**
 * Usluge kao kartice sa slikom (početna strana, ostale usluge na strani usluge).
 * Opis se pojavljuje preko slike pri prelazu mišem.
 */
export default function ServiceCards({
  items,
  className,
}: {
  items: ServiceCardItem[];
  className?: string;
}) {
  return (
    <ol
      className={cx(styles.list, className)}
      style={{ "--cols": items.length } as CSSProperties}
      data-reveal
    >
      {items.map((item, i) => (
        <li
          key={item.href}
          className={`${styles.item} r-fade`}
          style={delay(0.1 + i * 0.1)}
        >
          <Link href={item.href} className={styles.link}>
            <Media
              image={item.image}
              sizes="(max-width: 480px) 100vw, (max-width: 1000px) 50vw, 25vw"
              className={styles.image}
            >
              <div className={styles.hover}>
                <p>{item.text}</p>
              </div>
            </Media>
            <h3 className={styles.title}>{item.title}</h3>
            {/* Na ekranu na dodir nema prelaza mišem, pa opis stoji ispod naslova. */}
            <p className={styles.text}>{item.text}</p>
          </Link>
        </li>
      ))}
    </ol>
  );
}
