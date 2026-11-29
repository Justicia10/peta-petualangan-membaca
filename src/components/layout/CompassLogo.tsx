export function CompassLogo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="var(--color-honey)" />
      <circle cx="32" cy="32" r="24" fill="var(--color-surface)" stroke="var(--color-sand)" strokeWidth="3" />
      <path d="M32 11 38 31 32 53 26 31Z" fill="var(--color-error)" />
      <path d="M32 53 26 31 32 33Z" fill="var(--color-forest)" />
      <circle cx="32" cy="32" r="4" fill="var(--color-text)" />
    </svg>
  );
}
