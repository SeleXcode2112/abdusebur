import { useState } from 'react'
import { About } from './Components/About'
import { Contact } from './Components/Contact'
import { Experience } from './Components/Experience'
import { Footer } from './Components/Footer'
import { Hero } from './Components/Hero'
import { Navbar } from './Components/Navbar'
import { ProjectModal } from './Components/ProjectModal'
import { Projects } from './Components/Projects'
import { Services } from './Components/Services'
import { Skills } from './Components/Skills'
import { portfolioData } from './data/portfolioData'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar profile={portfolioData.profile} />

      <main id="main-content">
        <Hero profile={portfolioData.profile} />
        <About profile={portfolioData.profile} />
        <Skills skillGroups={portfolioData.skillGroups} />
        <Projects
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
        />
        <Experience
          timeline={portfolioData.timeline}
          credentials={portfolioData.credentials}
        />
        <Services services={portfolioData.services} />
        <Contact
          profile={portfolioData.profile}
          contact={portfolioData.contact}
        />
      </main>

      <Footer profile={portfolioData.profile} />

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
