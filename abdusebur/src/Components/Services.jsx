import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { PlusIcon } from './Icons'

export function Services({ services }) {
  const [openIndex, setOpenIndex] = useState(0)
  const [ref, visible] = useReveal()

  return (
    <section id="services" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="services-layout">
            <div className="services-intro">
              <span className="eyebrow">Services</span>
              <h2 className="section-heading">
                How I help teams <span className="brand-accent-text">ship better.</span>
              </h2>
              <p>
                Focused engineering across the full product lifecycle—combining solid
                backend fundamentals with crisp, resilient front-end execution.
              </p>
            </div>

            <div className="services-list">
              {services.map((service, idx) => {
                const isOpen = openIndex === idx
                return (
                  <div
                    key={service.number}
                    className={`service-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="service-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span className="service-num">{service.number}</span>
                      <span className="service-title">{service.title}</span>
                      <PlusIcon size={18} className="service-plus" />
                    </button>
                    <div className="service-content">
                      <div className="service-content-inner">
                        <div className="service-body">
                          <p className="service-summary">{service.summary}</p>
                          <div className="service-deliverables">
                            {service.deliverables.map((item) => (
                              <span className="tag" key={item}>
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
