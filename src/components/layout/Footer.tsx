import Link from "next/link";
import { dictionary, whatsappLink } from "@/content";
import { getServices, serviceHref } from "@/content/services";
import { CONTACT, LEGAL_NAME, LINKS } from "@/content/site";
import { EXTERNAL, Studios, TextLink } from "@/components/ui";
import CookieSettingsButton from "./CookieSettingsButton";
import Logo from "./Logo";
import styles from "./Footer.module.scss";

export default function Footer() {
  const { footer, nav, ui, contact } = dictionary;

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <Link href="/" aria-label={nav.home} className={styles.logoLink}>
          <Logo className={styles.logo} />
        </Link>

        <div className={styles.columns}>
          <nav className={styles.group} aria-label={footer.menuLabel}>
            <p className={styles.label}>{footer.menuLabel}</p>
            <ul>
              {[...nav.links, nav.contact].map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className={styles.group} aria-label={footer.servicesLabel}>
            <p className={styles.label}>{footer.servicesLabel}</p>
            <ul>
              {getServices().map((service) => (
                <li key={service.slug}>
                  <Link href={serviceHref(service.slug)}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.group}>
            <p className={styles.label}>{footer.followLabel}</p>
            <ul>
              <li>
                <a href={CONTACT.instagram} {...EXTERNAL}>
                  {ui.instagram}
                </a>
              </li>
              {whatsappLink && (
                <li>
                  <a href={whatsappLink} {...EXTERNAL}>
                    {ui.whatsapp}
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className={styles.group}>
            <p className={styles.label}>{footer.contactLabel}</p>
            {(LINKS.phone || LINKS.email) && (
              <ul>
                {LINKS.phone && (
                  <li>
                    <a href={LINKS.phone}>{CONTACT.phone}</a>
                  </li>
                )}
                {LINKS.email && (
                  <li className={styles.lower}>
                    <a href={LINKS.email}>{CONTACT.email}</a>
                  </li>
                )}
              </ul>
            )}
            <ul>
              <Studios />
              <li className={styles.postal}>
                {contact.postal.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </li>
            </ul>
          </div>

          <TextLink
            href="/contact"
            label={footer.marquee}
            className={styles.talk}
          />
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          © {new Date().getFullYear()} {LEGAL_NAME}. {footer.rights}
        </p>
        <p className={styles.legal}>
          <Link href="/privacy">{footer.privacy}</Link>
          <CookieSettingsButton label={footer.cookies} />
          <span>
            {footer.credit.label}{" "}
            <a href={footer.credit.href} target="_blank" rel="noopener">
              {footer.credit.name}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
