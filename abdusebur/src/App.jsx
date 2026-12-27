import { useCallback, useEffect, useRef, useState } from 'react'
import { About } from './Components/About'
import { CVPage } from './Components/CVPage'
import { Contact } from './Components/Contact'
import { Experience } from './Components/Experience'
import { Footer } from './Components/Footer'
import { Hero } from './Components/Hero'
import { Navbar } from './Components/Navbar'
import { NotFound } from './Components/NotFound'
import { PageLoader } from './Components/PageLoader'
import { ProjectModal } from './Components/ProjectModal'
import { Projects } from './Components/Projects'
import { Services } from './Components/Services'
import { Skills } from './Components/Skills'
import { portfolioData } from './data/portfolioData'

const THEME_STORAGE_KEY = 'abdusebur-theme'
const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'services', 'contact']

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

function normalizePath(pathname) {
  return pathname.replace(/\/+$/, '') || '/'
}

function getRouteInfo(pathname) {
  const clean = normalizePath(pathname)
  if (clean === '/cv') return { type: 'cv', section: null }
  if (clean === '/' || clean === '/index.html' || clean === '/home') {
    return { type: 'home', section: null }
  }
  const slug = clean.slice(1)
  if (SECTION_IDS.includes(slug)) {
    return { type: 'home', section: slug }
  }
  return { type: 'notfound', section: null }
}

function scrollToSection(sectionId, behavior = 'smooth') {
  if (!sectionId) {
    window.scrollTo({ top: 0, behavior })
    return
  }
  const el = document.getElementById(sectionId)
  if (el) {
    el.scrollIntoView({ behavior, block: 'start' })
  }
}

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [theme, setTheme] = useState(getInitialTheme)
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  )
  const navLockRef = useRef({ active: false, targetId: '', until: 0 })

  const route = getRouteInfo(pathname)
  const showCV = route.type === 'cv'
  const showNotFound = route.type === 'notfound'

  const navigateTo = useCallback((targetPath, behavior = 'smooth') => {
    const clean = normalizePath(targetPath)
    const nextRoute = getRouteInfo(clean)
    if (nextRoute.type === 'notfound') return

    const wasSubPage = getRouteInfo(window.location.pathname).type !== 'home'
    if (normalizePath(window.location.pathname) !== clean) {
      window.history.pushState({}, '', clean)
    }
    setPathname(clean)

    if (nextRoute.type === 'cv') {
      navLockRef.current = { active: false, targetId: '', until: 0 }
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    // Lock scroll-spy URL updates while smooth scrolling so intermediate sections never flicker
    navLockRef.current = {
      active: true,
      targetId: nextRoute.section || '',
      until: Date.now() + (behavior === 'auto' ? 200 : 1400),
    }

    if (wasSubPage) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => scrollToSection(nextRoute.section, behavior))
      })
    } else {
      scrollToSection(nextRoute.section, behavior)
    }
  }, [])

  // Handle browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      const nextPath = window.location.pathname
      setPathname(nextPath)
      const nextRoute = getRouteInfo(nextPath)
      if (nextRoute.type === 'home') {
        navLockRef.current = {
          active: true,
          targetId: nextRoute.section || '',
          until: Date.now() + 1400,
        }
        window.requestAnimationFrame(() => scrollToSection(nextRoute.section, 'smooth'))
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Scroll smoothly when visiting a clean URL like /projects directly
  useEffect(() => {
    const initialRoute = getRouteInfo(window.location.pathname)
    if (initialRoute.type === 'home' && initialRoute.section) {
      const id = window.setTimeout(() => {
        scrollToSection(initialRoute.section, 'auto')
      }, 60)
      return () => window.clearTimeout(id)
    }
    return undefined
  }, [])

  // Intercept internal links site-wide (no full-page reload)
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return
      }
      const anchor = e.target.closest('a[href]')
      if (!anchor || anchor.hasAttribute('download')) return
      if (anchor.target && anchor.target !== '_self') return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref) return

      if (rawHref.startsWith('#')) {
        const slug = rawHref.slice(1)
        if (slug === 'home' || slug === 'top') {
          e.preventDefault()
          navigateTo('/')
        } else if (SECTION_IDS.includes(slug)) {
          e.preventDefault()
          navigateTo(`/${slug}`)
        }
        return
      }

      if (rawHref.startsWith('/')) {
        const clean = normalizePath(rawHref.replace(/^\/#/, '/'))
        if (getRouteInfo(clean).type !== 'notfound') {
          e.preventDefault()
          navigateTo(clean)
        }
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigateTo])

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
        syncUrl={route.type === 'home'}
        navLockRef={navLockRef}
      />

      <main id="main-content">
        {showNotFound ? (
          <NotFound
            profile={portfolioData.profile}
            theme={theme}
            onGoHome={() => navigateTo('/')}
          />
        ) : showCV ? (
          <CVPage
            data={portfolioData}
            theme={theme}
            onBack={() => navigateTo('/')}
          />
        ) : (
          <>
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
          </>
        )}
      </main>

      <Footer profile={portfolioData.profile} theme={theme} />

      {route.type === 'home' && (
        <ProjectModal
          project={selectedProject}
          projects={portfolioData.projects}
          onClose={() => setSelectedProject(null)}
          onSelect={setSelectedProject}
        />
      )}
    </>
  )
}

export default App
