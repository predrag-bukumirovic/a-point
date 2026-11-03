import type { CSSProperties } from "react";

/** Kašnjenje animacije otkrivanja (globals.scss čita --d). */
export const delay = (seconds: number) =>
  ({ "--d": `${seconds}s` }) as CSSProperties;
