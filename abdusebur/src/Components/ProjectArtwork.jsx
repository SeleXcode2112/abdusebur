import { ArrowUpRight } from './Icons'

const ART_THEMES = {
  apple: {
    kicker: 'Frontend Showcase',
    monogram: '04',
    accent: 'React · Responsive UI',
    tagline: 'Multi-device editorial grid & product showcase',
    gradient:
      'radial-gradient(circle at 78% 18%, rgba(56, 189, 248, 0.24), transparent 55%), linear-gradient(145deg, #0B1F44 0%, #050D1E 100%)',
  },
  coffee: {
    kicker: 'Specialty Coffee Brand',
    monogram: 'VC',
    accent: 'Founder & Owner',
    tagline: 'Sourcing · Cupping · Quality Control',
    gradient:
      'radial-gradient(circle at 22% 20%, rgba(217, 155, 78, 0.22), transparent 52%), radial-gradient(circle at 82% 82%, rgba(37, 99, 235, 0.16), transparent 55%), linear-gradient(145deg, #131c2e 0%, #070f1f 100%)',
  },
  construction: {
    kicker: 'Construction & Design',
    monogram: 'AC',
    accent: '10+ Years · Founder',
    tagline: 'Interior · Exterior · Architectural Finishing',
    gradient:
      'radial-gradient(circle at 76% 24%, rgba(56, 189, 248, 0.2), transparent 54%), radial-gradient(circle at 18% 82%, rgba(37, 99, 235, 0.24), transparent 56%), linear-gradient(145deg, #0d2147 0%, #061024 100%)',
  },
  venture: {
    kicker: 'Technology Venture',
    monogram: 'ST',
    accent: 'Co-Founder · 2 Years',
    tagline: 'Strategic Direction · Digital Product Delivery',
    gradient:
      'radial-gradient(circle at 75% 22%, rgba(37, 99, 235, 0.28), transparent 52%), radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.18), transparent 55%), linear-gradient(145deg, #0B1F44 0%, #050D1E 100%)',
  },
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

  const theme = ART_THEMES[project.coverKey] || ART_THEMES.venture

  return (
    <div
      className="art-canvas art-canvas--editorial"
      style={{ background: theme.gradient }}
      aria-hidden="true"
    >
      <div className="art-grid" />
      <div className="art-editorial-card">
        <div className="art-editorial-top">
          <span className="art-label">{theme.kicker}</span>
          <span className="art-editorial-pill">{theme.accent}</span>
        </div>

        <div className="art-editorial-mid">
          <span className="art-editorial-monogram">{theme.monogram}</span>
          <span className="art-editorial-title">{project.title}</span>
        </div>

        <div className="art-editorial-bottom">
          <span className="art-editorial-tagline">{theme.tagline}</span>
          <ArrowUpRight size={14} className="project-arrow" />
        </div>
      </div>
    </div>
  )
}
