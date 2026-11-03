"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Img } from "@/content/site";
import { getLenis } from "@/components/layout/SmoothScroll";
import { Arrow } from "./icons";
import styles from "./Lightbox.module.scss";

export type LightboxLabels = {
  open: string;
  close: string;
  prev: string;
  next: string;
};

/** Slika preko celog ekrana, sa strelicama za prethodnu i sledeću (i na tastaturi). */
export default function Lightbox({
  photos,
  current,
  onChange,
  labels,
}: {
  photos: Img[];
  current: number | null;
  onChange: (index: number | null) => void;
  labels: LightboxLabels;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = current !== null;

  const step = (dir: 1 | -1) =>
    current !== null &&
    onChange((current + dir + photos.length) % photos.length);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.classList.toggle("menu-open", open);
    if (open) getLenis()?.stop();
    else getLenis()?.start();
    return () => document.documentElement.classList.remove("menu-open");
  }, [open]);

  // Strelice na tastaturi.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const photo = open ? photos[current] : null;

  return (
    <dialog
      ref={dialog}
      className={styles.lightbox}
      aria-label={photo?.alt}
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
    >
      {photo && (
        <>
          <figure className={styles.figure}>
            <div className={styles.frame}>
              <Image
                key={current}
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="100vw"
                className={styles.full}
              />
            </div>
            <figcaption className={styles.caption}>{photo.alt}</figcaption>
          </figure>
          <button
            type="button"
            className={styles.close}
            onClick={() => onChange(null)}
          >
            {labels.close}
          </button>
          {photos.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.nav} ${styles.prev}`}
                onClick={() => step(-1)}
                aria-label={labels.prev}
              >
                <Arrow className={styles.flip} />
              </button>
              <button
                type="button"
                className={`${styles.nav} ${styles.next}`}
                onClick={() => step(1)}
                aria-label={labels.next}
              >
                <Arrow />
              </button>
            </>
          )}
        </>
      )}
    </dialog>
  );
}
