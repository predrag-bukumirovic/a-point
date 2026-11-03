import { useRef, useState, type TouchEvent } from "react";

/**
 * Stanje slajdera: trenutni slajd, prelazak u krug (posle poslednjeg ide prvi)
 * i prevlačenje prstom. moved je true čim korisnik prvi put promeni slajd.
 */
export function useSlider(count: number) {
  const [{ index, moved }, setSlide] = useState({ index: 0, moved: false });
  const touchX = useRef<number | null>(null);

  const goTo = (i: number) =>
    setSlide({ index: (i + count) % count, moved: true });

  const swipe = {
    onTouchStart: (e: TouchEvent) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      touchX.current = null;
    },
  };

  return { index, moved, goTo, swipe };
}
