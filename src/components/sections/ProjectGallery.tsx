"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/content/site";
import Lightbox, { type LightboxLabels } from "@/components/ui/Lightbox";
import styles from "./ProjectGallery.module.scss";

type Photo = Img & { portrait?: boolean };

function toRows(photos: Photo[], layout: "rows" | "grid") {
  if (layout === "grid") {
    let i = 0;
    const rows: Photo[][] = [];
    for (let k = 0; k < photos.length; k += 3)
      rows.push(photos.slice(k, k + 3));
    return rows.map((row) => row.map((photo) => ({ photo, i: i++ })));
  }
  const land = photos.filter((p) => !p.portrait);
  const port = photos.filter((p) => p.portrait);
  const rows: Photo[][] = [];
  for (let k = 0; k < land.length;) {
    const pair = rows.length % 2 === 1 && k + 1 < land.length;
    rows.push(land.slice(k, k + (pair ? 2 : 1)));
    k += pair ? 2 : 1;
  }
  for (let k = 0; k < port.length; k += 2) rows.push(port.slice(k, k + 2));
  let i = 0;
  return rows.map((row) => row.map((photo) => ({ photo, i: i++ })));
}

export default function ProjectGallery({
  photos,
  labels,
  layout = "rows",
}: {
  photos: Photo[];
  labels: LightboxLabels;
  layout?: "rows" | "grid";
}) {
  const rows = toRows(photos, layout);
  const ordered = rows.flat().map(({ photo }) => photo);
  const [current, setCurrent] = useState<number | null>(null);

  return (
    <>
      <div className={styles.grid}>
        {rows.map((row, r) => (
          <div
            key={r}
            className={`${styles.row} ${layout === "grid" ? styles.triple : row.length > 1 ? styles.pair : ""} ${row[0].photo.portrait ? styles.portrait : ""}`}
            data-reveal
          >
            {row.map(({ photo: p, i }) => (
              <button
                key={i}
                type="button"
                className={`${styles.thumb} r-img`}
                onClick={() => setCurrent(i)}
                aria-label={`${labels.open}: ${p.alt}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  placeholder="blur"
                  sizes={
                    layout === "grid"
                      ? "(max-width: 700px) 100vw, 33vw"
                      : row.length > 1
                        ? "(max-width: 700px) 100vw, 50vw"
                        : "100vw"
                  }
                  {...(row.length > 1 || layout === "grid"
                    ? { fill: true }
                    : {})}
                />
              </button>
            ))}
          </div>
        ))}
      </div>

      <Lightbox
        photos={ordered}
        current={current}
        onChange={setCurrent}
        labels={labels}
      />
    </>
  );
}
