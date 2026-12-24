import { ArrowUpRight } from './Icons'

const FALLBACK_BARS = {
  fintech: [32, 54, 48, 72, 61, 88, 79, 96],
  logistics: [44, 62, 58, 49, 76, 84, 71, 91],
  commerce: [28, 48, 66, 52, 74, 68, 86, 80],
  systems: [52, 38, 71, 64, 83, 59, 92, 78],
}

export function ProjectArtwork({ project }) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        alt={`${project.title} — ${project.subtitle}`}
        loading="lazy"
      />
    )
  }

  const bars = FALLBACK_BARS[project.coverKey] || FALLBACK_BARS.fintech

  return (
    <div className="art-canvas" aria-hidden="true">
      <div className="art-grid" />
      <div className="art-window">
        <div className="art-window-bar">
          <div className="art-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="art-label">{project.category}</span>
        </div>
        <div className="art-bars">
          {bars.map((height, idx) => (
            <span key={idx} style={{ height: `${height}%` }} />
          ))}
        </div>
        <div className="art-window-bar">
          <span style={{ fontSize: '0.72rem', color: 'rgba(243,241,236,0.65)' }}>
            {project.title}
          </span>
          <ArrowUpRight size={14} className="project-arrow" />
        </div>
      </div>
    </div>
  )
}
