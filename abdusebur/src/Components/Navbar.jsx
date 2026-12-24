import { useEffect, useState } from 'react'
import { BrandLogo } from './BrandLogo'
import { ArrowUpRight, CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ profile, theme = 'light', onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const isLight = theme === 'light'

  useEffect(() => {
    let ticking = false

    const updateActiveSection = () => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      const triggerY = scrollY + Math.max(120, viewportHeight * 0.32)

      // Clear active underline while viewing the independent Hero section
      const firstSection = document.getElementById(NAV_ITEMS[0].id)
      if (firstSection && triggerY < firstSection.offsetTop) {
        setActiveId('')
        ticking = false
        return
      }

      // Always activate Contact when scrolled to the bottom of the page
      if (scrollY + viewportHeight >= docHeight - 6) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id)
        ticking = false
        return
      }

      let current = ''
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id)
        if (!el) continue
        if (el.offsetTop <= triggerY) {
          current = item.id
        }
      }

      setActiveId(current)
      ticking = false
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateActiveSection)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateActiveSection, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.body.classList.add('modal-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('modal-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="navbar-inner">
          <a href="#home" className="nav-brand" aria-label={`${profile.fullName} home`}>
            <BrandLogo markSize={32} variant={theme} />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                    aria-current={activeId === item.id ? 'location' : undefined}
                    onClick={() => setActiveId(item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Dark mode' : 'Light mode'}
            >
              {isLight ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            </button>

            <a href="#contact" className="nav-cta">
              Let&apos;s talk
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              className="nav-toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-top">
          <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <BrandLogo
              markSize={34}
              showSubtitle
              subtitle={profile.tagline}
              variant={theme}
            />
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {isLight ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            </button>
            <button
              type="button"
              className="nav-toggle"
              style={{ display: 'inline-flex' }}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        <ul className="mobile-drawer-links">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="mobile-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                <span>0{idx + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer-meta">
          <span>{profile.motto}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    </>
  )
}
