type CtaArrowIconProps = {
  className?: string;
};

/** External / forward arrow used in CTA buttons and links. */
export function CtaArrowIcon({ className = 'cta-arrow' }: CtaArrowIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      width="1em"
      height="1em"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.25 11.75 11.75 4.25M6.5 4.25h5.25V9.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
