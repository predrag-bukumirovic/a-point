/** Strelica „napred“. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `arrow ${className}` : "arrow"}
      width="22"
      height="12"
      viewBox="0 0 22 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 6h20.5M15.5 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/** Plus uz linkove („Read more +“); pri prelazu mišem se okrene (globals.scss). */
export function Plus({
  className,
  size = 11,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 11 11"
      fill="none"
      aria-hidden="true"
    >
      <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
