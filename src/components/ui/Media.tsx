import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Img } from "@/content/site";
import { cx } from "./cx";
import styles from "./Media.module.scss";

/**
 * Fotografija koja popunjava svoj okvir. Veličinu i razmeru okvira daje
 * className sekcije; backdrop je pozadina preko cele sekcije.
 */
export default function Media({
  image,
  sizes,
  className,
  style,
  reveal,
  backdrop,
  priority,
  children,
}: {
  image: Img;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  /** Otkriva se odozdo pri skrolu (globals.scss, .r-img). */
  reveal?: boolean;
  backdrop?: boolean;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={cx(
        styles.media,
        backdrop && styles.backdrop,
        reveal && "r-img",
        className,
      )}
      style={style}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
      />
      {children}
    </div>
  );
}
