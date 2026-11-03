"use client";

import { useId, useState } from "react";
import { delay } from "@/components/ui/delay";
import styles from "./FaqList.module.scss";

/**
 * Česta pitanja kao harmonika: odgovor se glatko otvara, a otvaranjem jednog
 * pitanja zatvara se prethodno. Bez JavaScript-a svi odgovori su otvoreni.
 */
export default function FaqList({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const uid = useId();

  return (
    <div className={styles.list} data-reveal>
      {items.map((item, i) => {
        const expanded = open === i;
        return (
          <div
            key={item.q}
            className={`${styles.item} ${expanded ? styles.open : ""} r-fade`}
            style={delay(0.1 + i * 0.07)}
          >
            <h3>
              <button
                type="button"
                id={`${uid}-q${i}`}
                className={styles.question}
                aria-expanded={expanded}
                aria-controls={`${uid}-a${i}`}
                onClick={() => setOpen(expanded ? null : i)}
              >
                {item.q}
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${uid}-a${i}`}
              role="region"
              aria-labelledby={`${uid}-q${i}`}
              className={styles.answer}
              data-collapse
              inert={!expanded}
            >
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
