import { useReveal } from '../hooks/useReveal'
import { ImageIcon } from './Icons'

export function About({ profile }) {
  const { about } = profile
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`about-grid reveal ${visible ? 'is-visible' : ''}`}
        >
          <div>
            {about.portraitImage ? (
              <div className="portrait-frame">
                <img src={about.portraitImage} alt={about.portraitCaption} />
              </div>
            ) : (
              <div className="portrait-frame portrait-frame--empty">
                <div className="portrait-empty-content">
                  <div className="portrait-empty-icon">
                    <ImageIcon size={24} />
                  </div>
                  <p className="portrait-empty-title">Profile photo</p>
                  <p className="portrait-empty-hint">
                    Add your photo at <code>src/assets/profile.jpg</code> and set{' '}
                    <code>portraitImage</code> in <code>src/data/portfolioData.js</code>.
                  </p>
                </div>
              </div>
            )}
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
