import type { CSSProperties, ElementType } from "react";

/** Naslov u verzalu; svaki red se otkriva zasebno (globals.scss, .line). */
export default function Heading({
  lines,
  as: Tag = "h2",
  className,
  start = 0,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  start?: number;
}) {
  return (
    <Tag className={className ? `heading ${className}` : "heading"}>
      {lines.map((line, i) => (
        <span className="line" key={line}>
          {i > 0 && " "}
          <span style={{ "--i": i, "--d": `${start}s` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
