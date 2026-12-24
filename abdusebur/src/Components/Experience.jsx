import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, AwardIcon } from './Icons'

export function Experience({ timeline, credentials = [] }) {
  const [ref, visible] = useReveal()

  return (
    <section id="experience" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`reveal ${visible ? 'is-visible' : ''}`}
        >
          <div className="timeline-layout">
            <div className="timeline-sticky">
              <span className="eyebrow">Journey</span>
              <h2 className="section-heading">
                Experience &amp; <span className="brand-accent-text">education.</span>
              </h2>
              <p
                style={{
                  marginTop: '1.15rem',
                  color: 'var(--text-secondary)',
                  fontSize: '0.96rem',
                  maxWidth: '34ch',
                  lineHeight: 1.7,
                }}
              >
                A track record of shipping production software, collaborating closely
                with designers and founders, and continually refining core craft.
              </p>
            </div>

            <div className="timeline-list">
              {timeline.map((entry) => (
                <article key={entry.id} className="timeline-item">
                  <div className="timeline-meta">
                    <span className="timeline-period">{entry.period}</span>
                    <span className="timeline-type">
                      {entry.type === 'experience' ? 'Experience' : 'Education'}
                    </span>
                  </div>

                  <div>
                    <h3 className="timeline-role">{entry.role}</h3>
                    <div className="timeline-org">
                      {entry.organization} · {entry.location}
                    </div>
                    <p className="timeline-summary">{entry.summary}</p>
                    {entry.highlights?.length > 0 && (
                      <ul className="timeline-highlights">
                        {entry.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {credentials.length > 0 && (
            <div className="credentials-showcase">
              <div className="credentials-showcase-head">
                <span className="eyebrow">Verified Credentials</span>
                <span className="credentials-showcase-note">
                  Hover to inspect credential frame
                </span>
              </div>

              <div className="credentials-list">
                {credentials.map((cred) => (
                  <article key={cred.id} className="credential-shell">
                    <div className="credential-card credential-card--featured">
                      {/* Ornamental certificate corner brackets */}
                      <span className="cert-corner cert-corner--tl" aria-hidden="true" />
                      <span className="cert-corner cert-corner--tr" aria-hidden="true" />
                      <span className="cert-corner cert-corner--bl" aria-hidden="true" />
                      <span className="cert-corner cert-corner--br" aria-hidden="true" />

                      {/* Subtle sheen sweep on hover */}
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
                                {cred.program || '6 Months · Intensive'}
                              </span>
                            </div>
                            <div className="credential-meta-item">
                              <span className="credential-meta-label">Status</span>
                              <span className="credential-meta-value credential-status-text">
                                Authenticated
                              </span>
                            </div>
                          </div>

                          {cred.verifyUrl && (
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
    </section>
  )
}
