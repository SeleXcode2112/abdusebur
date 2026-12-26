import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ArrowDown, ArrowUpRight } from './Icons'

export function Services({ services }) {
  const [openIndex, setOpenIndex] = useState(0)
  const [ref, visible] = useReveal()

  return (
    <section id="services" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="svc-header">
            <span className="eyebrow">Services</span>
            <h2 className="section-heading svc-heading">
              How I help teams <span className="brand-accent-text">ship better.</span>
            </h2>
            <p className="svc-intro">
              Structured capabilities across software engineering, construction
              consulting, specialty coffee, and strategic business execution.
            </p>
          </div>

          {/* Clean full-width collapsible rows — thin dividers, no cards */}
          <div className="services-list">
            {services.map((service, idx) => {
              const isOpen = openIndex === idx
              const panelId = `service-panel-${service.number}`
              const triggerId = `service-trigger-${service.number}`

              return (
                <div
                  key={service.number}
                  className={`service-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    className="service-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span className="service-num-wrap">
                      <span className="service-active-bar" aria-hidden="true" />
                      <span className="service-num">{service.number}</span>
                    </span>
                    <span className="service-title">{service.title}</span>
                    <ArrowDown size={20} className="service-plus" />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="service-content"
                  >
                    <div className="service-content-inner">
                      <div className="service-body">
                        <p className="service-summary">{service.summary}</p>
                        {service.deliverables?.length > 0 && (
                          <div className="service-deliverables">
                            {service.deliverables.map((item) => (
                              <span className="tag" key={item}>
                                {item}
                              </span>
                            ))}
                          </div>
                        )}
                        <a href="#contact" className="service-inquire-link">
                          Discuss this service
                          <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
