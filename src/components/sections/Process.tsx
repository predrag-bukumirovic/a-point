import { InfoList, SectionHead } from "@/components/ui";
import styles from "./Process.module.scss";

/** Koraci rada na svetloj podlozi (pregled usluga i strana usluge). */
export default function Process({
  label,
  lines,
  steps,
}: {
  label: string;
  lines: string[];
  steps: { title: string; text: string }[];
}) {
  return (
    <section className={styles.process}>
      <SectionHead label={label} lines={lines} />
      <InfoList
        items={steps}
        className={styles.steps}
        start={0.1}
        step={0.08}
        ordered
      />
    </section>
  );
}
