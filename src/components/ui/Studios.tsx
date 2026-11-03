import { dictionary } from "@/content";
import { delay } from "./delay";

/**
 * Gradovi studija kao stavke liste (<ul> daje sekcija). Uz start se
 * pojavljuju jedan za drugim.
 */
export default function Studios({
  cityClassName,
  metaClassName,
  start,
  step = 0.08,
}: {
  cityClassName?: string;
  metaClassName?: string;
  start?: number;
  step?: number;
}) {
  return dictionary.contact.studios.map((studio, i) => (
    <li
      key={studio.city}
      className={start === undefined ? undefined : "r-fade"}
      style={start === undefined ? undefined : delay(start + i * step)}
    >
      <span className={cityClassName}>{studio.city}</span>
      {studio.address && (
        <span className={metaClassName}>{studio.address}</span>
      )}
    </li>
  ));
}
