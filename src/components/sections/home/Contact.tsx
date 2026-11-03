import { dictionary } from "@/content";
import {
  ContactMethods,
  SectionHead,
  Studios,
  TextLink,
  delay,
} from "@/components/ui";
import styles from "./Contact.module.scss";

export default function Contact() {
  const { contact } = dictionary;

  return (
    <section className={styles.contact}>
      <div className={styles.intro} data-reveal>
        <SectionHead
          label={contact.label}
          lines={contact.lines}
          reveal={false}
        />
        <p className="body-text r-fade" style={delay(0.35)}>
          {contact.text}
        </p>
        <div className={`${styles.studios} r-fade`} style={delay(0.45)}>
          <p className="label">{contact.studiosLabel}</p>
          <ul>
            <Studios cityClassName={`subheading ${styles.city}`} />
          </ul>
        </div>
      </div>

      <div className={styles.side} data-reveal>
        <p className="label r-fade">{contact.methodsLabel}</p>
        <ContactMethods />
        <TextLink
          href="/contact"
          label={contact.enquiryCta}
          className={`${styles.enquiry} r-fade`}
          style={delay(0.5)}
        />
      </div>
    </section>
  );
}
