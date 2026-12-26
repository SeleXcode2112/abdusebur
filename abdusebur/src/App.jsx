import { useEffect, useState } from 'react'
import { About } from './Components/About'
import { Contact } from './Components/Contact'
import { Experience } from './Components/Experience'
import { Footer } from './Components/Footer'
import { Hero } from './Components/Hero'
import { Navbar } from './Components/Navbar'
import { PageLoader } from './Components/PageLoader'
import { ProjectModal } from './Components/ProjectModal'
import { Projects } from './Components/Projects'
import { Services } from './Components/Services'
import { Skills } from './Components/Skills'
import { portfolioData } from './data/portfolioData'

const THEME_STORAGE_KEY = 'abdusebur-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
  }
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light')
    } else {
      root.removeAttribute('data-theme')
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore storage errors in restricted environments
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]')
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#F8FAFC' : '#0B1F44')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <>
      <PageLoader />

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        profile={portfolioData.profile}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <Hero profile={portfolioData.profile} />
        <About profile={portfolioData.profile} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Projects
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
        />
        <Experience
          education={portfolioData.education}
          experience={portfolioData.experience}
          credentials={portfolioData.credentials}
        />
        <Services services={portfolioData.services} />
        <Contact
          profile={portfolioData.profile}
          contact={portfolioData.contact}
        />
      </main>

      <Footer profile={portfolioData.profile} theme={theme} />

      <ProjectModal
        project={selectedProject}
        projects={portfolioData.projects}
        onClose={() => setSelectedProject(null)}
        onSelect={setSelectedProject}
      />
    </>
  )
}

export default App
