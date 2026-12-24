import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, AwardIcon } from './Icons'

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
]

export function Experience({ timeline, credentials = [] }) {
  const [filter, setFilter] = useState('all')
  const [ref, visible] = useReveal()

  const items =
    filter === 'all' ? timeline : timeline.filter((entry) => entry.type === filter)

  return (
    <section id="experience" className="section">
      <div className="container">
        <div
          ref={ref}
          className={`timeline-layout reveal ${visible ? 'is-visible' : ''}`}
        >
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

            <div className="timeline-tabs" role="tablist" aria-label="Filter timeline">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`filter-btn ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="timeline-list">
              {items.map((entry) => (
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

            {credentials.length > 0 && (
              <div className="credentials-wrap">
                <span className="eyebrow">Verified Credentials</span>
                <div className="credentials-list">
                  {credentials.map((cred) => (
                    <article key={cred.id} className="credential-card">
                      <div className="credential-icon" aria-hidden="true">
                        <AwardIcon size={20} />
                      </div>
                      <div className="credential-body">
                        <div className="credential-head">
                          <h3 className="credential-title">{cred.title}</h3>
                          <span className="credential-badge">Verified</span>
                        </div>
                        <p className="credential-issuer">{cred.issuer}</p>
                        <p className="credential-desc">{cred.description}</p>
                        {cred.verifyUrl && (
                          <a
                            href={cred.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="credential-link"
                          >
                            View credential
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
