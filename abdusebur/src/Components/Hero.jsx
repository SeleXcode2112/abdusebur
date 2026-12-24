import { ArrowDown, ArrowUpRight } from './Icons'

export function Hero({ profile }) {
  const { hero, availability, role, location, tagline } = profile

  return (
    <section id="top" className="hero">
      <div className="hero-backdrop" aria-hidden="true" />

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

        <h1 className="hero-headline">
          {hero.headlineLead}{' '}
          <span className="serif-italic">{hero.headlineItalic}</span>{' '}
          {hero.headlineTrail}
        </h1>

        <div className="hero-bottom-grid">
          <p className="hero-subcopy">{hero.subcopy}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              {hero.primaryCta}
              <ArrowDown size={15} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              {hero.secondaryCta}
              <ArrowUpRight size={15} />
            </a>
          </div>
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
            <span className="hero-meta-label">Focus</span>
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
