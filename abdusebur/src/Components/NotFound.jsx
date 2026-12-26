import { BrandMark } from './BrandLogo'
import { ArrowLeft, ArrowUpRight } from './Icons'

export function NotFound({ profile, theme = 'light', onGoHome }) {
  const handleHomeClick = (e) => {
    if (onGoHome) {
      e.preventDefault()
      onGoHome()
    }
  }

  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <div className="hero-backdrop" aria-hidden="true" />

      <svg
        className="hero-wave-svg"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nfWaveBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <path
          d="M-80 280 C 200 100, 320 40, 420 -40 L -80 -40 Z"
          fill="url(#nfWaveBlue)"
        />
        <path
          d="M960 940 C 1180 780, 1280 620, 1520 510 L 1520 940 Z"
          fill="url(#nfWaveBlue)"
        />
      </svg>

      <div className="container not-found-inner">
        <div className="not-found-badge">
          <BrandMark size={40} variant={theme} />
          <span className="eyebrow">Error 404</span>
        </div>

        <div className="not-found-code" aria-hidden="true">
          404
        </div>

        <h1 id="not-found-title" className="not-found-title">
          Page not found.
        </h1>

        <p className="not-found-copy">
          The page you are looking for may have been moved, renamed, or does not
          exist. Let&apos;s get you back to {profile.brandMark}&apos;s portfolio.
        </p>

        <div className="not-found-actions">
          <a href="/" className="btn btn-primary" onClick={handleHomeClick}>
            <ArrowLeft size={16} />
            Back to Home
          </a>
          <a href="/#contact" className="btn btn-secondary">
            Contact
            <ArrowUpRight size={15} />
          </a>
        </div>

        <p className="not-found-motto">{profile.motto}</p>
      </div>
    </section>
  )
}
