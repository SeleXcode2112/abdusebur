import { useReveal } from '../hooks/useReveal'
import { BrandMark } from './BrandLogo'

export function About({ profile }) {
  const { about, location, motto } = profile
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`about-grid reveal ${visible ? 'is-visible' : ''}`}
        >
          <div>
            <div className="portrait-frame">
              {about.portraitImage ? (
                <img src={about.portraitImage} alt={about.portraitCaption} />
              ) : (
                <div className="portrait-monogram-wrap">
                  <span className="portrait-crosshair tl" aria-hidden="true" />
                  <span className="portrait-crosshair tr" aria-hidden="true" />
                  <span className="portrait-crosshair bl" aria-hidden="true" />
                  <span className="portrait-crosshair br" aria-hidden="true" />
                  <div className="portrait-brand-stack">
                    <BrandMark size={136} />
                    <div className="portrait-brand-name">
                      <span>A</span>bdusebur
                    </div>
                    <div className="portrait-brand-motto">{motto}</div>
                  </div>
                  <div className="portrait-monogram-note">
                    <span>Identity Slot</span>
                    <span>{location.split(',')[0]}</span>
                  </div>
                </div>
              )}
            </div>
            <div className="portrait-caption">
              <span>{about.portraitCaption}</span>
              <span>01 / Bio</span>
            </div>
          </div>

          <div>
            <span className="eyebrow">{about.sectionLabel}</span>
            <h2 className="section-heading">
              {about.headingLead}{' '}
              <span className="brand-accent-text">{about.headingAccent}</span>
            </h2>

            <div className="about-body">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="about-principles">
              {about.principles.map((item) => (
                <div className="principle-card" key={item.title}>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-detail">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="about-stats">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
