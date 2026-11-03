import { delay } from "./delay";

/** Podaci u parovima „oznaka — vrednost“ (godina, lokacija, obim…). */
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
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
