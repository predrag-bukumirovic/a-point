import { dictionary, whatsappLink } from "@/content";
import { heroWide } from "@/content/media";
import { Banner, Heading, TextLink, delay } from "@/components/ui";
import styles from "./CtaBand.module.scss";

export default function CtaBand() {
  const { cta, ui } = dictionary;

  return (
    <Banner image={{ src: heroWide, alt: "" }} as="section">
      <Heading lines={cta.lines} />
      <p className="r-fade" style={delay(0.3)}>
        {cta.text}
      </p>
      <div className={styles.links}>
        <TextLink
          href={cta.button.href}
          label={cta.button.label}
          className="r-fade"
          style={delay(0.4)}
        />
        {whatsappLink && (
          <TextLink
            href={whatsappLink}
            label={ui.whatsappChat}
            className="r-fade"
            style={delay(0.5)}
            external
          />
        )}
      </div>
    </Banner>
  );
}
