import { BrandMark } from './BrandLogo'
import { ArrowDown, ArrowUpRight } from './Icons'

export function Hero({ profile, brand }) {
  const { hero, availability, role, location, tagline } = profile

  return (
    <section id="top" className="hero">
      <div className="hero-backdrop" aria-hidden="true" />

      {/* Subtle sweeping geometric ribbon echoing the official Abdusebur banner */}
      <svg
        className="hero-wave-svg"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="heroWaveBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path
          d="M-80 280 C 200 100, 320 40, 420 -40 L -80 -40 Z"
          fill="url(#heroWaveBlue)"
        />
        <path
          d="M960 940 C 1180 780, 1280 620, 1520 510 L 1520 940 Z"
          fill="url(#heroWaveBlue)"
        />
      </svg>

      <div className="container hero-content">
        <div className="hero-top-row">
          <span className="eyebrow">{hero.eyebrow}</span>
          {availability?.available && (
            <span className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              {availability.label} · {availability.year}
            </span>
          )}
        </div>

        <div className="hero-layout">
          <div>
            <h1 className="hero-headline">
              {hero.headlineLead}
              <br />
              <span className="line-accent">{hero.headlineAccent}</span>
              <br />
              {hero.headlineTrail}
            </h1>

            <p className="hero-subcopy">{hero.subcopy}</p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                {hero.primaryCta}
                <ArrowDown size={15} />
              </a>
              <a href="#contact" className="btn btn-secondary">
                {hero.secondaryCta}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <aside className="hero-emblem-card" aria-label="Abdusebur brand mark">
            <BrandMark size={120} className="hero-emblem-mark" />
            <div>
              <div className="hero-emblem-name">
                <span>A</span>bdusebur
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.1em',
                  color: 'var(--text-muted)',
                  marginTop: '0.35rem',
                }}
              >
                {brand.subtitle}
              </div>
            </div>
            <div className="hero-emblem-divider" aria-hidden="true" />
            <p className="hero-emblem-motto">{brand.motto}</p>
            <div className="hero-swatches" aria-label="Brand color palette">
              {brand.colors.map((c) => (
                <span
                  key={c.hex}
                  className="hero-swatch"
                  style={{ backgroundColor: c.hex }}
                  title={`${c.name} (${c.hex})`}
                />
              ))}
            </div>
          </aside>
        </div>
      </div>

      <div className="container">
        <div className="hero-meta-bar">
          <div className="hero-meta-item">
            <span className="hero-meta-label">Based in</span>
            <span className="hero-meta-value">{location}</span>
          </div>
          <div className="hero-meta-item">
            <span className="hero-meta-label">Discipline</span>
            <span className="hero-meta-value">{role}</span>
          </div>
          <div className="hero-meta-item">
            <span className="hero-meta-label">Brand</span>
            <span className="hero-meta-value">{tagline}</span>
          </div>
          <a href="#about" className="hero-scroll-link">
            Scroll to explore
            <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
