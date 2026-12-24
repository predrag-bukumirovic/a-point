import { dictionary } from "@/content";
import SiteFrame from "@/components/layout/SiteFrame";
import EnquiryForm from "@/components/sections/EnquiryForm";
import FaqSection from "@/components/sections/FaqSection";
import {
  ContactMethods,
  SectionHead,
  Studios,
  delay,
} from "@/components/ui";
import styles from "./ContactPage.module.scss";

export default function ContactPage() {
  const { contact, contactPage: c, aboutPage } = dictionary;

  return (
    <SiteFrame header="solid">
      <section className={styles.top}>
        <div className={styles.intro} data-reveal>
          <SectionHead
            as="h1"
            label={contact.label}
            lines={contact.lines}
            reveal={false}
          />
          <p className="body-text r-fade" style={delay(0.3)}>
            {contact.text}
          </p>

          <div className={styles.block}>
            <p className="label r-fade" style={delay(0.35)}>
              {contact.methodsLabel}
            </p>
            <ContactMethods compact />
          </div>
        </div>

        <div className={styles.formCard}>
          <SectionHead
            label={contact.form.label}
            lines={contact.form.lines}
            className={styles.formHead}
          />
          <EnquiryForm form={contact.form} privacyHref="/privacy" />
        </div>
      </section>

      <div className={styles.details} data-reveal>
        <div className={styles.places}>
          <div>
            <p className="label r-fade">{contact.studiosLabel}</p>
            <ul className={styles.studios}>
              <Studios
                cityClassName={styles.city}
                metaClassName={styles.meta}
                start={0.08}
              />
            </ul>
          </div>

          <div>
            <p className="label r-fade" style={delay(0.12)}>
              {contact.postal.label}
            </p>
            <p className={`${styles.postal} r-fade`} style={delay(0.2)}>
              {contact.postal.lines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          </div>
        </div>

        <div>
          <p className="label r-fade" style={delay(0.16)}>
            {contact.directorsLabel}
          </p>
          <ul className={styles.directors}>
            {aboutPage.team.people.map((person, i) => (
              <li
                key={person.email}
                className="r-fade"
                style={delay(0.24 + i * 0.08)}
              >
                <span className={styles.city}>{person.name}</span>
                <span className={styles.meta}>{person.role}</span>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <FaqSection
        label={c.faq.label}
        lines={c.faq.lines}
        items={c.faq.items}
        image={c.image}
        className={styles.faq}
      />
    </SiteFrame>
  );
}
