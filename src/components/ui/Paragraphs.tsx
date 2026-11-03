import { delay } from "./delay";

/** Niz pasusa koji se pojavljuju jedan za drugim. */
export default function Paragraphs({
  texts,
  start = 0.3,
  step = 0.1,
}: {
  texts: string[];
  start?: number;
  step?: number;
}) {
  return texts.map((text, i) => (
    <p key={i} className="body-text r-fade" style={delay(start + i * step)}>
      {text}
    </p>
  ));
}
