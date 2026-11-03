import { Arrow } from "./icons";
import styles from "./SliderArrows.module.scss";

/** Okrugle strelice „prethodna / sledeća“ ispod slajdera. */
export default function SliderArrows({
  onPrev,
  onNext,
  labels,
}: {
  onPrev: () => void;
  onNext: () => void;
  labels: { prev: string; next: string };
}) {
  return (
    <div className={styles.arrows}>
      <button type="button" onClick={onPrev} aria-label={labels.prev}>
        <Arrow className={styles.flip} />
      </button>
      <button type="button" onClick={onNext} aria-label={labels.next}>
        <Arrow />
      </button>
    </div>
  );
}
