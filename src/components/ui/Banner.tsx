import type { ElementType, ReactNode } from "react";
import type { Img } from "@/content/site";
import { cx } from "./cx";
import Media from "./Media";
import styles from "./Banner.module.scss";

/**
 * Fotografija preko cele širine sa tekstom levo. Visinu i senku sekcija menja
 * preko --banner-height i --banner-shade (i -mobile varijanti).
 */
export default function Banner({
  image,
  as: Tag = "div",
  className,
  children,
}: {
  image: Img;
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={cx(styles.banner, className)}>
      <Media image={image} sizes="100vw" backdrop />
      <div className={styles.shade} />
      <div className={styles.content} data-reveal>
        {children}
      </div>
    </Tag>
  );
}
