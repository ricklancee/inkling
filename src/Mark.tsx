/**
 * The app icon, inlined from the app's own `assets/icon.svg`.
 *
 * One drop of ink: an inkling is a slight hint, and a drop is the smallest
 * amount of ink there is. Kept identical to the shipped icon so the site and
 * the Dock show the same mark.
 */
export function Mark({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden="true">
      <defs>
        <linearGradient id="site-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfdfb" />
          <stop offset="1" stopColor="#e7eaf2" />
        </linearGradient>
        <linearGradient id="site-ink" x1="0.25" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#4c72e6" />
          <stop offset="1" stopColor="#151e46" />
        </linearGradient>
      </defs>
      <rect x="100" y="100" width="824" height="824" rx="185.4" fill="url(#site-paper)" />
      <rect
        x="100.75"
        y="100.75"
        width="822.5"
        height="822.5"
        rx="184.65"
        fill="none"
        stroke="#0d1120"
        strokeOpacity="0.1"
        strokeWidth="1.5"
      />
      <path d="M512 286 L668.3 511.9 A190 190 0 1 1 355.7 511.9 Z" fill="url(#site-ink)" />
    </svg>
  )
}
