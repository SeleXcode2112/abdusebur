import { useId } from 'react'

/**
 * Official Abdusebur vector brand mark derived from
 * src/assets/abdusebur-brand-kit/abdusebur/favicon.svg & logo-dark.svg.
 * Matches Primary Blue (#2563EB), Accent Blue (#38BDF8), Navy (#0B1F44), Light (#F8FAFC).
 */
export function BrandMark({ size = 34, variant = 'dark', className = '' }) {
  const gradId = useId()
  const peakColor = variant === 'light' ? '#0B1F44' : '#F8FAFC'

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="88" x2="94" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="65%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <path
        d="M18 83 L46 20 Q50 12 55 20 L83 83 L65 83 L50 47 L35 83 Z"
        fill={peakColor}
      />
      <path
        d="M8 88 Q43 43 94 38 Q64 48 45 65 L28 88 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  )
}

export function BrandLogo({
  markSize = 32,
  showSubtitle = false,
  subtitle = 'Portfolio · Developer · Innovator',
  variant = 'dark',
}) {
  return (
    <span className={`brand-lockup brand-lockup--${variant}`}>
      <BrandMark size={markSize} variant={variant} className="brand-lockup-mark" />
      <span className="brand-lockup-text">
        <span className="brand-wordmark">
          <span className="brand-wordmark-a">A</span>bdusebur
        </span>
        {showSubtitle && <span className="brand-lockup-sub">{subtitle}</span>}
      </span>
    </span>
  )
}
