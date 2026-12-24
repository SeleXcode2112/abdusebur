import { useReveal } from '../hooks/useReveal'

export function Skills({ skillGroups }) {
  const [ref, visible] = useReveal()

  return (
    <section id="skills" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="skills-header">
            <div>
              <span className="eyebrow">Skills</span>
              <h2 className="section-heading">
                Technical <span className="brand-accent-text">toolkit.</span>
              </h2>
            </div>
            <p className="skills-intro">
              Core languages, frameworks, and infrastructure I rely on to take
              products from first prototype to resilient production systems.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, idx) => (
              <div className="skill-card" key={group.category}>
                <div className="skill-card-head">
                  <div className="skill-card-title-row">
                    <span className="skill-card-index">0{idx + 1}</span>
                    <h3 className="skill-group-title">{group.category}</h3>
                  </div>
                  {group.description && (
                    <p className="skill-group-desc">{group.description}</p>
                  )}
                </div>

                <ul className="skill-chips">
                  {group.items.map((item) => (
                    <li className="skill-chip" key={item}>
                      <span className="skill-dot" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
