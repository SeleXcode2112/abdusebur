import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CloseIcon } from './Icons'
import { ProjectArtwork } from './ProjectArtwork'

export function ProjectModal({ project, projects, onClose, onSelect }) {
  const currentIndex = projects.findIndex((p) => p.id === project?.id)
  const prevProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null
  const nextProject =
    currentIndex >= 0 ? projects[(currentIndex + 1) % projects.length] : null

  useEffect(() => {
    if (!project) return
    document.body.classList.add('modal-open')

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && nextProject) onSelect(nextProject)
      if (e.key === 'ArrowLeft' && prevProject) onSelect(prevProject)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onSelect, nextProject, prevProject])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-eyebrow">
            Case Study {project.index} / {String(projects.length).padStart(2, '0')} ·{' '}
            {project.category}
          </span>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        <div className="modal-cover">
          <ProjectArtwork project={project} />
        </div>

        <div className="modal-body">
          <h2 id="modal-project-title" className="modal-title">
            {project.title}
          </h2>
          <p className="modal-subtitle">{project.summary}</p>

          <div className="modal-meta-grid">
            <div>
              <div className="modal-meta-label">Client</div>
              <div className="modal-meta-value">{project.client}</div>
            </div>
            <div>
              <div className="modal-meta-label">Role</div>
              <div className="modal-meta-value">{project.role}</div>
            </div>
            <div>
              <div className="modal-meta-label">Timeline</div>
              <div className="modal-meta-value">
                {project.duration} · {project.year}
              </div>
            </div>
            <div>
              <div className="modal-meta-label">Category</div>
              <div className="modal-meta-value">{project.category}</div>
            </div>
          </div>

          {project.metrics?.length > 0 && (
            <div className="modal-metrics">
              {project.metrics.map((metric) => (
                <div className="metric-box" key={metric.label}>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="modal-narrative">
            <div>
              <h3 className="modal-block-title">The Challenge</h3>
              <p className="modal-block-text">{project.challenge}</p>
            </div>
            <div>
              <h3 className="modal-block-title">The Solution</h3>
              <p className="modal-block-text">{project.solution}</p>
            </div>
          </div>

          {project.highlights?.length > 0 && (
            <div className="modal-highlights">
              <h3 className="modal-block-title">Engineering Highlights</h3>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="modal-highlights">
            <h3 className="modal-block-title">Technology Stack</h3>
            <div className="project-tags" style={{ marginTop: '0.75rem' }}>
              {project.stack.map((tech) => (
                <span className="tag" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-footer-actions">
            <div className="modal-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Live Preview
                  <ArrowUpRight size={15} />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  Source Code
                  <ArrowUpRight size={15} />
                </a>
              )}
            </div>

            <div className="modal-nav">
              {prevProject && (
                <button
                  type="button"
                  className="modal-nav-btn"
                  onClick={() => onSelect(prevProject)}
                  aria-label={`Previous project: ${prevProject.title}`}
                >
                  <ArrowLeft size={14} />
                  Prev
                </button>
              )}
              {nextProject && (
                <button
                  type="button"
                  className="modal-nav-btn"
                  onClick={() => onSelect(nextProject)}
                  aria-label={`Next project: ${nextProject.title}`}
                >
                  Next
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
