import { useEffect, useRef, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import {
  ArrowUpRight,
  AwardIcon,
  BriefcaseIcon,
  CloseIcon,
  GraduationCapIcon,
  MapPinIcon,
} from './Icons'

const PILLARS = [
  { label: 'Construction & Civil', value: '10+ yrs', tone: 'blue' },
  { label: 'Software & Full-Stack', value: 'CS · Evangadi', tone: 'sky' },
  { label: 'Specialty Coffee', value: 'Certified · Velvia', tone: 'navy' },
]

function handleCardSpotlight(e) {
  const rect = e.currentTarget.getBoundingClientRect()
  const x = ((e.clientX - rect.left) / rect.width) * 100
  const y = ((e.clientY - rect.top) / rect.height) * 100
  e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`)
  e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`)
}

export function Experience({ education = [], experience = [], credentials = [] }) {
  const [ref, visible] = useReveal()
  const gridRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const [activeCred, setActiveCred] = useState(null)

  useEffect(() => {
    if (!activeCred) return
    document.body.classList.add('modal-open')
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCred(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeCred])

  // Scroll-reactive timeline spine fill
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const el = gridRef.current
      if (!el) return
      if (prefersReduced) {
        setProgress(100)
        return
      }
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.78
      const total = Math.max(1, rect.height + vh * 0.28)
      const pct = Math.min(100, Math.max(0, ((start - rect.top) / total) * 100))
      setProgress(pct)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section id="experience" className="section exp-section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          {/* Section Header */}
          <div className="edu-exp-header">
            <div>
              <span className="eyebrow">Journey</span>
              <h2 className="section-heading">
                Education &amp; <span className="brand-accent-text">experience.</span>
              </h2>
            </div>
            <p className="edu-exp-intro">
              An uncommon trajectory uniting academic rigor in civil engineering and
              computer science with real-world leadership across construction, software,
              and specialty coffee.
            </p>
          </div>

          {/* Multidisciplinary Pillar Bridge */}
          <div className="journey-pillars" aria-label="Multidisciplinary domains">
            {PILLARS.map((pillar, idx) => (
              <div
                key={pillar.label}
                className={`journey-pillar journey-pillar--${pillar.tone}`}
                style={{ '--stagger': `${idx * 70}ms` }}
              >
                <span className="journey-pillar-index">0{idx + 1}</span>
                <div className="journey-pillar-copy">
                  <span className="journey-pillar-label">{pillar.label}</span>
                  <span className="journey-pillar-value">{pillar.value}</span>
                </div>
                <span className="journey-pillar-bar" aria-hidden="true" />
              </div>
            ))}
          </div>

          {/* Two-Column Independent Scroll-Lit Vertical Timelines */}
          <div
            ref={gridRef}
            className="edu-exp-grid"
            style={{ '--tl-progress': `${progress.toFixed(2)}%` }}
          >
            {/* LEFT COLUMN: Education */}
            <div className="tl-column tl-column--edu" aria-labelledby="education-heading">
              <div className="tl-col-banner">
                <div className="tl-col-icon" aria-hidden="true">
                  <GraduationCapIcon size={19} />
                </div>
                <div className="tl-col-meta">
                  <h3 id="education-heading" className="tl-col-title">
                    Education
                  </h3>
                  <span className="tl-col-subtitle">Academic foundations</span>
                </div>
                <span className="tl-col-count">
                  {String(education.length).padStart(2, '0')}
                </span>
              </div>

              <div className="tl-track">
                <span className="tl-progress-rail" aria-hidden="true" />
                {education.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0')
                  const isActive = idx === 0
                  return (
                    <article
                      key={item.id}
                      className={`tl-entry ${isActive ? 'tl-entry--lead' : ''}`}
                      style={{ '--delay': `${idx * 85}ms` }}
                    >
                      <span className="tl-marker" aria-hidden="true">
                        <span className="tl-marker-core" />
                      </span>
                      <span className="tl-connector" aria-hidden="true" />

                      <div className="tl-card" onMouseMove={handleCardSpotlight}>
                        <span className="tl-watermark" aria-hidden="true">
                          {num}
                        </span>

                        <div className="tl-card-top">
                          <span className="tl-date-pill">{item.dates}</span>
                          {item.status && (
                            <span className="tl-badge tl-badge--status">{item.status}</span>
                          )}
                        </div>

                        <h4 className="tl-title">{item.degree}</h4>

                        <div className="tl-sub">
                          <span className="tl-org">{item.institution}</span>
                          {item.location && (
                            <span className="tl-loc">
                              <MapPinIcon size={11} />
                              {item.location}
                            </span>
                          )}
                        </div>

                        <p className="tl-desc">{item.description}</p>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Experience */}
            <div className="tl-column tl-column--exp" aria-labelledby="experience-heading">
              <div className="tl-col-banner">
                <div className="tl-col-icon tl-col-icon--exp" aria-hidden="true">
                  <BriefcaseIcon size={18} />
                </div>
                <div className="tl-col-meta">
                  <h3 id="experience-heading" className="tl-col-title">
                    Experience
                  </h3>
                  <span className="tl-col-subtitle">Ventures &amp; engineering</span>
                </div>
                <span className="tl-col-count">
                  {String(experience.length).padStart(2, '0')}
                </span>
              </div>

              <div className="tl-track">
                <span className="tl-progress-rail" aria-hidden="true" />
                {experience.map((item, idx) => {
                  const num = String(idx + 1).padStart(2, '0')
                  const isPresent = /present|ongoing/i.test(item.dates)
                  return (
                    <article
                      key={item.id}
                      className={`tl-entry ${isPresent ? 'tl-entry--active' : ''}`}
                      style={{ '--delay': `${idx * 85 + 60}ms` }}
                    >
                      <span className="tl-marker" aria-hidden="true">
                        <span className="tl-marker-core" />
                      </span>
                      <span className="tl-connector" aria-hidden="true" />

                      <div className="tl-card" onMouseMove={handleCardSpotlight}>
                        <span className="tl-watermark" aria-hidden="true">
                          {num}
                        </span>

                        <div className="tl-card-top">
                          <span className="tl-date-pill">
                            {isPresent && (
                              <span className="tl-live-dot" aria-hidden="true" />
                            )}
                            {item.dates}
                          </span>
                          {item.employmentType && (
                            <span className="tl-badge">{item.employmentType}</span>
                          )}
                        </div>

                        <h4 className="tl-title">{item.role}</h4>

                        <div className="tl-sub">
                          <span className="tl-org">{item.organization}</span>
                        </div>

                        <p className="tl-desc">{item.description}</p>

                        {item.skills?.length > 0 && (
                          <div className="tl-skills">
                            {item.skills.map((skill) => (
                              <span key={skill} className="tl-skill-tag">
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Verified Credentials Showcase */}
          {credentials.length > 0 && (
            <div className="credentials-showcase">
              <div className="credentials-showcase-head">
                <span className="eyebrow">Verified Credentials</span>
                <span className="credentials-showcase-note">
                  Hover to inspect credential frame
                </span>
              </div>

              <div className="credentials-grid">
                {credentials.map((cred) => (
                  <article key={cred.id} className="credential-shell">
                    <div className="credential-card credential-card--featured">
                      <span className="cert-corner cert-corner--tl" aria-hidden="true" />
                      <span className="cert-corner cert-corner--tr" aria-hidden="true" />
                      <span className="cert-corner cert-corner--bl" aria-hidden="true" />
                      <span className="cert-corner cert-corner--br" aria-hidden="true" />
                      <span className="cert-sheen" aria-hidden="true" />

                      <div className="credential-layout">
                        <div className="credential-seal-col">
                          <div className="credential-seal" aria-hidden="true">
                            <div className="credential-seal-ring">
                              <AwardIcon size={34} />
                            </div>
                          </div>
                          <span className="credential-seal-label">Official Seal</span>
                        </div>

                        <div className="credential-body">
                          <div className="credential-head">
                            <span className="credential-kicker">
                              Certificate of Completion
                            </span>
                            <span className="credential-badge">Verified</span>
                          </div>

                          <h3 className="credential-title">{cred.title}</h3>
                          <p className="credential-desc">{cred.description}</p>

                          <div className="credential-meta-row">
                            <div className="credential-meta-item">
                              <span className="credential-meta-label">Issued by</span>
                              <span className="credential-meta-value">{cred.issuer}</span>
                            </div>
                            <div className="credential-meta-item">
                              <span className="credential-meta-label">Program</span>
                              <span className="credential-meta-value">
                                {cred.program || 'Verified Credential'}
                              </span>
                            </div>
                            <div className="credential-meta-item">
                              <span className="credential-meta-label">Status</span>
                              <span className="credential-meta-value credential-status-text">
                                Authenticated
                              </span>
                            </div>
                          </div>

                          {cred.image && (
                            <div className="credential-actions">
                              <button
                                type="button"
                                className="credential-thumb-btn"
                                onClick={() => setActiveCred(cred)}
                                aria-label={`View ${cred.title}`}
                              >
                                <img
                                  src={cred.image}
                                  alt={`${cred.title} — ${cred.issuer}`}
                                  loading="lazy"
                                />
                                <span className="credential-thumb-overlay">
                                  View photo
                                  <ArrowUpRight size={13} />
                                </span>
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary credential-cta"
                                onClick={() => setActiveCred(cred)}
                              >
                                View Certificate
                                <ArrowUpRight size={15} />
                              </button>
                            </div>
                          )}

                          {!cred.image && cred.verifyUrl && (
                            <a
                              href={cred.verifyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-secondary credential-cta"
                            >
                              View Certificate
                              <ArrowUpRight size={15} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Certificate Photo Lightbox Modal */}
      {activeCred && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cred-modal-title"
          onClick={() => setActiveCred(null)}
        >
          <div
            className="modal-panel cred-modal-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <span className="modal-eyebrow">
                Verified Credential · {activeCred.issuer}
              </span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveCred(null)}
                aria-label="Close certificate preview"
              >
                <CloseIcon size={17} />
              </button>
            </div>

            <div className="cred-modal-media">
              <img
                src={activeCred.image}
                alt={`${activeCred.title} — ${activeCred.issuer}`}
              />
            </div>

            <div className="cred-modal-body">
              <div className="credential-head">
                <h3 id="cred-modal-title" className="credential-title">
                  {activeCred.title}
                </h3>
                <span className="credential-badge">Verified</span>
              </div>
              <p className="credential-desc">{activeCred.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
