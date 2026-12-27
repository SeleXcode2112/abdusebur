import { useEffect, useState } from 'react'
import { BrandMark } from './BrandLogo'
import { ArrowLeft, ArrowUpRight, AwardIcon, CloseIcon, MapPinIcon } from './Icons'

export function CVPage({ data, theme = 'light', onBack }) {
  const { profile, education, experience, credentials, skillGroups, projects, services } = data
  const [activeCert, setActiveCert] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    const prevTitle = document.title
    document.title = `CV — ${profile.fullName}`
    return () => {
      document.title = prevTitle
    }
  }, [profile.fullName])

  useEffect(() => {
    if (!activeCert) return
    document.body.classList.add('modal-open')
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCert(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [activeCert])

  return (
    <section className="cv-page" aria-labelledby="cv-name">
      <div className="container cv-container">
        {/* Top bar — Back to portfolio (read-only online CV, no download button) */}
        <div className="cv-topbar">
          <a
            href="/"
            className="cv-back-link"
            onClick={(e) => {
              if (onBack) {
                e.preventDefault()
                onBack()
              }
            }}
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </a>
          <span className="cv-mode-label">Online Curriculum Vitae · Read Only</span>
        </div>

        {/* Clean Document Sheet */}
        <article className="cv-sheet">
          {/* Header */}
          <header className="cv-header">
            <div className="cv-header-main">
              <BrandMark size={44} variant={theme} />
              <div>
                <h1 id="cv-name" className="cv-name">
                  {profile.fullName}
                </h1>
                <p className="cv-headline">{profile.about.headline}</p>
              </div>
            </div>

            <div className="cv-contact-grid">
              <span className="cv-contact-item">
                <MapPinIcon size={13} />
                {profile.location}
              </span>
              <a href={`mailto:${profile.email}`} className="cv-contact-item cv-contact-link">
                {profile.email}
              </a>
              {profile.socials.map((social) => {
                const isExternal = social.url.startsWith('http')
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="cv-contact-item cv-contact-link"
                  >
                    {social.label}: {social.handle}
                  </a>
                )
              })}
            </div>
          </header>

          {/* Profile Summary */}
          <section className="cv-section" aria-labelledby="cv-summary-title">
            <h2 id="cv-summary-title" className="cv-section-title">
              Profile Summary
            </h2>
            <div className="cv-summary">
              {profile.about.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="cv-section" aria-labelledby="cv-exp-title">
            <h2 id="cv-exp-title" className="cv-section-title">
              Experience
            </h2>
            <div className="cv-entries">
              {experience.map((item) => (
                <div key={item.id} className="cv-entry">
                  <div className="cv-entry-head">
                    <div>
                      <h3 className="cv-entry-role">{item.role}</h3>
                      <p className="cv-entry-org">
                        {item.organization}
                        {item.employmentType ? ` · ${item.employmentType}` : ''}
                      </p>
                    </div>
                    <span className="cv-entry-date">{item.dates}</span>
                  </div>
                  <p className="cv-entry-desc">{item.description}</p>
                  {item.skills?.length > 0 && (
                    <p className="cv-entry-skills">
                      <span>Key areas:</span> {item.skills.join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="cv-section" aria-labelledby="cv-edu-title">
            <h2 id="cv-edu-title" className="cv-section-title">
              Education
            </h2>
            <div className="cv-entries">
              {education.map((item) => (
                <div key={item.id} className="cv-entry">
                  <div className="cv-entry-head">
                    <div>
                      <h3 className="cv-entry-role">{item.degree}</h3>
                      <p className="cv-entry-org">
                        {item.institution}
                        {item.location ? ` · ${item.location}` : ''}
                        {item.status ? ` · ${item.status}` : ''}
                      </p>
                    </div>
                    <span className="cv-entry-date">{item.dates}</span>
                  </div>
                  <p className="cv-entry-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Verified Credentials */}
          <section className="cv-section" aria-labelledby="cv-cred-title">
            <h2 id="cv-cred-title" className="cv-section-title">
              Verified Credentials &amp; Certificates
            </h2>
            <div className="cv-entries">
              {credentials.map((cred) => (
                <div key={cred.id} className="cv-entry">
                  <div className="cv-entry-head">
                    <div className="cv-cred-title-row">
                      <AwardIcon size={16} className="cv-cred-icon" />
                      <div>
                        <h3 className="cv-entry-role">{cred.title}</h3>
                        <p className="cv-entry-org">
                          {cred.issuer}
                          {cred.program ? ` · ${cred.program}` : ''}
                        </p>
                      </div>
                    </div>
                    {cred.image && (
                      <button
                        type="button"
                        className="cv-inline-btn"
                        onClick={() => setActiveCert(cred)}
                      >
                        View Photo
                        <ArrowUpRight size={13} />
                      </button>
                    )}
                  </div>
                  <p className="cv-entry-desc">{cred.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Matrix */}
          <section className="cv-section" aria-labelledby="cv-skills-title">
            <h2 id="cv-skills-title" className="cv-section-title">
              Core Skills &amp; Competencies
            </h2>
            <div className="cv-skills-grid">
              {skillGroups.map((group) => (
                <div key={group.category} className="cv-skill-row">
                  <h3 className="cv-skill-cat">{group.category}</h3>
                  <p className="cv-skill-items">{group.items.join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects & Ventures */}
          <section className="cv-section" aria-labelledby="cv-proj-title">
            <h2 id="cv-proj-title" className="cv-section-title">
              Projects &amp; Ventures
            </h2>
            <div className="cv-entries">
              {projects.map((proj) => {
                const hasLive = Boolean(proj.liveUrl && proj.liveUrl !== 'https://example.com')
                return (
                  <div key={proj.id} className="cv-entry">
                    <div className="cv-entry-head">
                      <div>
                        <h3 className="cv-entry-role">{proj.title}</h3>
                        <p className="cv-entry-org">
                          {proj.groupLabel || proj.category} · {proj.role}
                        </p>
                      </div>
                      <div className="cv-proj-right">
                        <span className="cv-entry-date">{proj.year}</span>
                        {hasLive && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="cv-inline-btn"
                          >
                            Live
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="cv-entry-desc">{proj.subtitle}</p>
                    <p className="cv-entry-skills">
                      <span>Stack / Focus:</span> {proj.stack.join(' · ')}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Services */}
          <section className="cv-section cv-section--last" aria-labelledby="cv-svc-title">
            <h2 id="cv-svc-title" className="cv-section-title">
              Areas of Consulting &amp; Service
            </h2>
            <div className="cv-skills-grid">
              {services.map((svc) => (
                <div key={svc.number} className="cv-skill-row">
                  <h3 className="cv-skill-cat">{svc.title}</h3>
                  <p className="cv-skill-items">{svc.deliverables.join(' · ')}</p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>

      {/* Certificate Photo Preview Modal */}
      {activeCert && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-cert-modal-title"
          onClick={() => setActiveCert(null)}
        >
          <div className="modal-panel cred-modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-eyebrow">
                Verified Credential · {activeCert.issuer}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                <CloseIcon size={17} />
              </button>
            </div>
            <div className="cred-modal-media">
              <img
                src={activeCert.image}
                alt={`${activeCert.title} — ${activeCert.issuer}`}
              />
            </div>
            <div className="cred-modal-body">
              <h3 id="cv-cert-modal-title" className="credential-title">
                {activeCert.title}
              </h3>
              <p className="credential-desc">{activeCert.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
