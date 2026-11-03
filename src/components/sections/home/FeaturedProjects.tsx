"use client";

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Img } from "@/content/site";
import SectionHead from "@/components/ui/SectionHead";
import SliderArrows from "@/components/ui/SliderArrows";
import TextLink from "@/components/ui/TextLink";
import { delay } from "@/components/ui/delay";
import { useSlider } from "@/components/ui/useSlider";
import styles from "./FeaturedProjects.module.scss";

export type FeaturedItem = {
  href: string;
  place: string;
  title: string;
  text: string;
  note: string;
  caption: string;
  image: Img;
};

export type FeaturedLabels = {
  label: string;
  lines: string[];
  prev: string;
  next: string;
  view: string;
  all: { label: string; href: string };
};

export default function FeaturedProjects({
  items,
  labels,
}: {
  items: FeaturedItem[];
  labels: FeaturedLabels;
}) {
  const { index, moved, goTo, swipe } = useSlider(items.length);
  const item = items[index];

  return (
    <section
      className={styles.projects}
      aria-roledescription="carousel"
      aria-label={labels.lines.join(" ")}
    >
      <div className={styles.head} data-reveal>
        <SectionHead label={labels.label} lines={labels.lines} reveal={false} />
        <TextLink
          href={labels.all.href}
          label={labels.all.label}
          className="r-fade"
          style={delay(0.3)}
        />
      </div>

      <div className={styles.viewport} data-reveal {...swipe}>
        <div className="r-fade">
          <ul
            className={styles.track}
            style={{ "--index": index } as CSSProperties}
          >
            {items.map((p, i) => (
              <li
                key={p.href}
                className={`${styles.slide} ${i === index ? styles.current : ""}`}
                aria-roledescription="slide"
                aria-label={`${i + 1} / ${items.length}`}
                aria-hidden={i !== index}
              >
                <Link
                  href={p.href}
                  className={styles.frame}
                  tabIndex={i === index ? 0 : -1}
                  onClick={(e) => {
                    if (i === index) return;
                    e.preventDefault();
                    goTo(i);
                  }}
                >
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(max-width: 760px) 90vw, 84vw"
                    placeholder="blur"
                    priority={i === 0}
                  />
                </Link>
                <p className={styles.caption}>{p.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.foot} data-reveal>
        <div
          key={index}
          className={`${styles.info} ${moved ? styles.textEnter : ""}`}
          aria-live="polite"
        >
          <p className="label">
            {item.place}
            <span aria-hidden="true"> · </span>
            {item.note}
          </p>
          <h3 className="subheading">
            <Link href={item.href}>{item.title}</Link>
          </h3>
          <p className={styles.text}>{item.text}</p>
          <TextLink href={item.href} label={labels.view} />
        </div>

        <div className={`${styles.controls} r-fade`} style={delay(0.2)}>
          <div className={styles.pager}>
            {items.map((p, i) => (
              <button
                key={p.href}
                type="button"
                className={styles.bar}
                aria-label={p.title}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <SliderArrows
            onPrev={() => goTo(index - 1)}
            onNext={() => goTo(index + 1)}
            labels={labels}
          />
        </div>
      </div>
    </section>
  );
}
