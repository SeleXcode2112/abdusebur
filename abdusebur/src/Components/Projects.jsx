import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, GridIcon, ListIcon } from './Icons'
import { ProjectArtwork } from './ProjectArtwork'

function ProjectCard({ project, onSelectProject }) {
  const hasLive = Boolean(project.liveUrl && project.liveUrl !== 'https://example.com')

  return (
    <button
      type="button"
      className="project-card"
      onClick={() => onSelectProject(project)}
      aria-label={`Inspect full details for ${project.title}`}
    >
      <div className="project-media">
        <div className="project-media-inner">
          <ProjectArtwork project={project} />
        </div>
        <span className="project-media-badge">
          {project.groupLabel || project.category} · {project.year}
        </span>

        {/* Hover overlay cue revealing full description & links */}
        <div className="project-hover-veil" aria-hidden="true">
          <span className="project-hover-pill">
            {hasLive ? 'More details & live link' : 'More details'}
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>

      <div className="project-info">
        <div className="project-meta-row">
          <h3 className="project-title">
            <span className="project-title-index">{project.index}</span>
            {project.title}
          </h3>
          <ArrowUpRight size={19} className="project-arrow" />
        </div>
        <p className="project-subtitle">{project.subtitle}</p>
        <div className="project-tags">
          {project.stack.slice(0, 4).map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
          {project.stack.length > 4 && (
            <span className="tag">+{project.stack.length - 4}</span>
          )}
        </div>

        <div className="project-more-row" aria-hidden="true">
          <span className="project-more-label">
            {hasLive ? 'View full story & live demo' : 'View full story'}
          </span>
          <span className="project-more-arrow">→</span>
        </div>
      </div>
    </button>
  )
}

export function Projects({ projects, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')
  const [viewMode, setViewMode] = useState('grid')
  const [ref, visible] = useReveal()

  const categories = ['All', ...new Set(projects.map((p) => p.category))]

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const techProjects = projects.filter((p) => p.category === 'Tech & Software')
  const ventureProjects = projects.filter((p) => p.category === 'Ventures')

  return (
    <section id="projects" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          <div className="work-header">
            <div>
              <span className="eyebrow">Projects</span>
              <h2 className="section-heading">
                Products &amp; <span className="brand-accent-text">ventures.</span>
              </h2>
            </div>

            <div className="work-controls">
              <div className="filter-group" role="tablist" aria-label="Filter projects by category">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === cat}
                    className={`filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="view-toggle" role="group" aria-label="Switch layout view">
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'grid' ? 'is-active' : ''}`}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                >
                  <GridIcon size={15} />
                </button>
                <button
                  type="button"
                  className={`view-toggle-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                >
                  <ListIcon size={15} />
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'grid' ? (
            activeCategory === 'All' && ventureProjects.length > 0 ? (
              <div className="projects-groups">
                <div className="projects-group">
                  <div className="projects-group-head">
                    <span className="projects-group-label">Tech &amp; Software</span>
                    <span className="projects-group-count">
                      {String(techProjects.length).padStart(2, '0')} builds
                    </span>
                  </div>
                  <div className="projects-grid projects-grid--2">
                    {techProjects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onSelectProject={onSelectProject}
                      />
                    ))}
                  </div>
                </div>

                <div className="projects-group">
                  <div className="projects-group-head">
                    <span className="projects-group-label">Ventures &amp; Businesses</span>
                    <span className="projects-group-count">
                      {String(ventureProjects.length).padStart(2, '0')} ventures
                    </span>
                  </div>
                  <div className="projects-grid projects-grid--3">
                    {ventureProjects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onSelectProject={onSelectProject}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={`projects-grid ${
                  filtered.length === 3 ? 'projects-grid--3' : 'projects-grid--2'
                }`}
              >
                {filtered.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                  />
                ))}
              </div>
            )
          ) : (
            <div className="projects-list">
              {filtered.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="project-row"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                >
                  <span className="project-row-index">{project.index}</span>
                  <span className="project-row-title">{project.title}</span>
                  <span className="project-row-sub">{project.subtitle}</span>
                  <span className="project-row-year">
                    {project.groupLabel || project.category} · {project.year}
                  </span>
                  <ArrowUpRight size={18} className="project-arrow" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
