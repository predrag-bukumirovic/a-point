"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Smanjeno kretanje ili ušteda podataka (Data Saver): video ne kreće sam, ostaje poster.
const preferStill = () =>
  window.matchMedia(REDUCED_MOTION).matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData === true;

const subscribeLoad = (onChange: () => void) => {
  window.addEventListener("load", onChange);
  return () => window.removeEventListener("load", onChange);
};

export default function HeroVideo({
  src,
  poster,
  className,
  buttonClassName,
  labels,
}: {
  src: string;
  poster: string;
  className?: string;
  buttonClassName?: string;
  labels: { pause: string; play: string };
}) {
  const video = useRef<HTMLVideoElement>(null);
  const still = useSyncExternalStore(subscribeMotion, preferStill, () => false);
  const pageLoaded = useSyncExternalStore(
    subscribeLoad,
    () => document.readyState === "complete",
    () => false,
  );
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [attached, setAttached] = useState(false);
  const paused = userPaused ?? still;

  // Video (~5 MB) se kači tek kad se strana učita i kad treba da ide, da ne
  // usporava poster i ostatak strane; jednom zakačen, ostaje i na pauzi.
  const videoSrc = attached || (pageLoaded && !paused) ? src : undefined;

  useEffect(() => {
    const v = video.current;
    if (!v || !videoSrc) return;
    if (paused) v.pause();
    else v.play().catch(() => setUserPaused(true));
  }, [paused, videoSrc]);

  return (
    <>
      <video
        ref={video}
        className={className}
        src={videoSrc}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onLoadStart={() => setAttached(true)}
      />
      <button
        type="button"
        className={buttonClassName}
        onClick={() => setUserPaused(!paused)}
      >
        {paused ? labels.play : labels.pause}
      </button>
    </>
  );
}
