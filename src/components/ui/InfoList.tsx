import { cx } from "./cx";
import { delay } from "./delay";
import styles from "./InfoList.module.scss";

/** Kartice „naslov + tekst“ u tri kolone (načela, klijenti, koraci rada). */
export default function InfoList({
  items,
  ordered,
  className,
  start = 0.15,
  step = 0.12,
}: {
  items: { title: string; text: string }[];
  ordered?: boolean;
  className?: string;
  start?: number;
  step?: number;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className={cx(styles.list, className)} data-reveal>
      {items.map((item, i) => (
        <li key={item.title} className="r-fade" style={delay(start + i * step)}>
          <h3 className="subheading">{item.title}</h3>
          <p>{item.text}</p>
        </li>
      ))}
    </List>
  );
}
