import { delay } from "./delay";
import styles from "./Facts.module.scss";

const SEPARATOR = " · ";

/** Vrednost; ako ima više stavki odvojenih tačkom, svaka je zasebna. */
function Value({ value }: { value: string }) {
  const parts = value.split(SEPARATOR);
  if (parts.length < 2) return value;
  return (
    <span className={styles.parts}>
      {parts.map((part) => (
        <span key={part}>{part}</span>
      ))}
    </span>
  );
}

/** Podaci u parovima „oznaka - vrednost“ (godina, lokacija, obim...). */
export default function Facts({
  items,
  className,
  reveal,
  start = 0.1,
  step = 0.07,
}: {
  items: { label: string; value: string }[];
  className?: string;
  reveal?: boolean;
  start?: number;
  step?: number;
}) {
  return (
    <dl className={className} data-reveal={reveal || undefined}>
      {items.map((item, i) => (
        <div
          key={item.label}
          className="r-fade"
          style={delay(start + i * step)}
        >
          <dt className="label">{item.label}</dt>
          <dd>
            <Value value={item.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
