import Link from "next/link";
import type { CSSProperties } from "react";
import { EXTERNAL } from "./external";
import { Plus } from "./icons";

/** Link sa plusom. Interne putanje (/...) idu kroz next/link, ostalo kao običan <a>. */
export default function TextLink({
  href,
  label,
  className,
  style,
  external,
}: {
  href: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  external?: boolean;
}) {
  const props = {
    className: className ? `text-link ${className}` : "text-link",
    style,
  };
  const content = (
    <>
      <span>{label}</span>
      <Plus />
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} {...props} {...(external ? EXTERNAL : {})}>
      {content}
    </a>
  );
}
