import { dictionary, whatsappLink } from "@/content";
import { CONTACT, LINKS } from "@/content/site";
import { cx } from "./cx";
import { delay } from "./delay";
import { EXTERNAL } from "./external";
import { Arrow } from "./icons";
import styles from "./ContactMethods.module.scss";

/** Načini kontakta (WhatsApp, telefon, email, Instagram) kao redovi sa strelicom. */
export default function ContactMethods({ compact }: { compact?: boolean }) {
  const { ui, contact } = dictionary;

  const methods = [
    whatsappLink && {
      label: ui.whatsapp,
      value: ui.whatsappChat,
      href: whatsappLink,
      external: true,
    },
    LINKS.phone && { label: ui.call, value: CONTACT.phone, href: LINKS.phone },
    LINKS.email && { label: ui.email, value: CONTACT.email, href: LINKS.email },
    {
      label: ui.instagram,
      value: CONTACT.instagramHandle,
      title: contact.instagramDm,
      href: CONTACT.instagramDm,
      external: true,
    },
  ].filter(Boolean) as {
    label: string;
    value: string;
    href: string;
    title?: string;
    external?: boolean;
  }[];

  return (
    <ul className={cx(styles.methods, compact && styles.compact)}>
      {methods.map((m, i) => (
        <li key={m.label} className="r-fade" style={delay(0.15 + i * 0.08)}>
          <a
            href={m.href}
            title={m.title}
            className={styles.method}
            {...(m.external ? EXTERNAL : {})}
          >
            <span className="label">{m.label}</span>
            <span className={styles.value}>{m.value}</span>
            <Arrow className={styles.arrow} />
          </a>
        </li>
      ))}
    </ul>
  );
}
