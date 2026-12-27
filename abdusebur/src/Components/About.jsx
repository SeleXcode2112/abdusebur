import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, ImageIcon } from './Icons'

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

            {about.headline && (
              <p className="about-role-headline">{about.headline}</p>
            )}

            <div className="about-body">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
              <div style={{ marginTop: '0.35rem' }}>
                <a href="/cv" className="btn btn-secondary cv-open-btn">
                  Read Full CV
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="about-principles">
              {about.principles.map((item) => (
                <div className="principle-card" key={item.title}>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
