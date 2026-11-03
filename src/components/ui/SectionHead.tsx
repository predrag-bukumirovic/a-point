import type { ElementType, ReactNode } from "react";
import { cx } from "./cx";
import Heading from "./Heading";
import styles from "./SectionHead.module.scss";

/**
 * Zaglavlje sekcije: oznaka i naslov ispod nje. Tekst ili link uz naslov idu
 * kao children. Razmak između redova sekcija menja preko --head-gap.
 */
export default function SectionHead({
  label,
  lines,
  as,
  className,
  reveal = true,
  children,
}: {
  label: string;
  lines: string[];
  as?: ElementType;
  className?: string;
  /** false kada je sekcija već otkrivena kao celina (data-reveal na roditelju). */
  reveal?: boolean;
  children?: ReactNode;
}) {
  return (
    <header
      className={cx(styles.head, className)}
      data-reveal={reveal || undefined}
    >
      <p className="label r-fade">{label}</p>
      <Heading as={as} lines={lines} />
      {children}
    </header>
  );
}
