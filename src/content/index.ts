import { en, type Dictionary } from "./en";
import { CONTACT, whatsappHref } from "./site";

/** Svi tekstovi sajta (sajt je samo na engleskom). */
export const dictionary: Dictionary = en;
export type { Dictionary };

/** WhatsApp razgovor sa već upisanom porukom; prazno ako broj nije upisan. */
export const whatsappLink =
  CONTACT.whatsapp && whatsappHref(CONTACT.whatsapp, en.ui.whatsappMessage);

/** Natpisi za sliku preko celog ekrana (galerija i slajder projekta). */
export const lightboxLabels = {
  open: en.ui.openImage,
  close: en.ui.close,
  prev: en.ui.prevImage,
  next: en.ui.nextImage,
};
