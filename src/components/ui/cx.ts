/** Spaja nazive klasa i preskače prazne. */
export const cx = (...names: (string | false | null | undefined)[]) =>
  names.filter(Boolean).join(" ");
