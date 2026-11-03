"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Img } from "@/content/site";
import Lightbox, { type LightboxLabels } from "@/components/ui/Lightbox";
import SliderArrows from "@/components/ui/SliderArrows";
import { cx } from "@/components/ui/cx";
import { useSlider } from "@/components/ui/useSlider";
import styles from "./ProjectImages.module.scss";

type Photo = Img & { portrait?: boolean };

const pad = (n: number) => String(n).padStart(2, "0");

/** Slika u okviru; klikom se otvara preko celog ekrana. */
function PhotoButton({
  photo,
  label,
  className,
  tabIndex,
  onOpen,
}: {
  photo: Photo;
  label: string;
  className?: string;
  tabIndex?: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className={className}
      onClick={onOpen}
      tabIndex={tabIndex}
      aria-label={`${label}: ${photo.alt}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes="100vw"
        placeholder="blur"
      />
    </button>
  );
}

/**
 * Slike projekta ispod opisa: prva velika preko cele širine, ispod nje slajder
 * ostalih (jedna slika po slajdu). Klik na sliku otvara je preko celog ekrana.
 */
export default function ProjectImages({
  photos,
  labels,
}: {
  photos: Photo[];
  labels: LightboxLabels & { gallery: string };
}) {
  const [cover, ...rest] = photos;
  const { index, goTo, swipe } = useSlider(rest.length);
  const [current, setCurrent] = useState<number | null>(null);

  return (
    <>
      <div className={styles.cover} data-reveal>
        <PhotoButton
          photo={cover}
          label={labels.open}
          className={`${styles.coverFrame} r-img`}
          onOpen={() => setCurrent(0)}
        />
      </div>

      {rest.length > 0 && (
        <section
          className={styles.slider}
          aria-roledescription="carousel"
          aria-label={labels.gallery}
          data-reveal
        >
          <div className={`${styles.viewport} r-fade`} {...swipe}>
            <ul
              className={styles.track}
              style={{ "--index": index } as CSSProperties}
            >
              {rest.map((photo, i) => (
                <li
                  key={i}
                  className={styles.slide}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${rest.length}`}
                  aria-hidden={i !== index}
                >
                  <PhotoButton
                    photo={photo}
                    label={labels.open}
                    className={cx(
                      styles.frame,
                      photo.portrait && styles.portrait,
                    )}
                    tabIndex={i === index ? 0 : -1}
                    onOpen={() => setCurrent(i + 1)}
                  />
                </li>
              ))}
            </ul>
          </div>

          {rest.length > 1 && (
            <div className={styles.controls}>
              <p className={styles.count} aria-live="polite">
                {pad(index + 1)} / {pad(rest.length)}
              </p>
              <span className={styles.progress} aria-hidden="true">
                <span
                  style={{
                    width: `${100 / rest.length}%`,
                    left: `${(index * 100) / rest.length}%`,
                  }}
                />
              </span>
              <SliderArrows
                onPrev={() => goTo(index - 1)}
                onNext={() => goTo(index + 1)}
                labels={labels}
              />
            </div>
          )}
        </section>
      )}

      <Lightbox
        photos={photos}
        current={current}
        onChange={setCurrent}
        labels={labels}
      />
    </>
  );
}
