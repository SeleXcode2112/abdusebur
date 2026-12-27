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

export function Navbar({
  profile,
  theme = 'light',
  onToggleTheme,
  syncUrl = true,
  navLockRef,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const isLight = theme === 'light'

  useEffect(() => {
    let ticking = false

    const updateActiveSection = (shouldSyncPath = true) => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight
      const triggerY = scrollY + Math.max(120, viewportHeight * 0.32)

      let current = ''

      const firstSection = document.getElementById(NAV_ITEMS[0].id)
      if (firstSection && triggerY >= firstSection.offsetTop) {
        if (scrollY + viewportHeight >= docHeight - 6) {
          current = NAV_ITEMS[NAV_ITEMS.length - 1].id
        } else {
          for (const item of NAV_ITEMS) {
            const el = document.getElementById(item.id)
            if (!el) continue
            if (el.offsetTop <= triggerY) {
              current = item.id
            }
          }
        }
      }

      const lock = navLockRef?.current
      if (shouldSyncPath && lock?.active) {
        const targetId = lock.targetId
        const targetEl = targetId ? document.getElementById(targetId) : null
        const atTarget = targetId
          ? (targetEl && Math.abs(targetEl.getBoundingClientRect().top - 78) < 48) ||
            (targetId === NAV_ITEMS[NAV_ITEMS.length - 1].id &&
              scrollY + viewportHeight >= docHeight - 16)
          : scrollY < 24

        if (atTarget || Date.now() > lock.until) {
          lock.active = false
        } else {
          // Keep underline and URL steady on clicked destination during smooth scroll
          setActiveId(targetId)
          ticking = false
          return
        }
      }

      setActiveId(current)

      // Keep URL path in sync with the active section during manual scrolling
      if (shouldSyncPath && syncUrl && firstSection) {
        const nextPath = current ? `/${current}` : '/'
        const currPath = window.location.pathname.replace(/\/+$/, '') || '/'
        if (currPath !== nextPath) {
          window.history.replaceState(null, '', nextPath)
        }
      }

      ticking = false
    }

    const releaseNavLock = () => {
      if (navLockRef?.current?.active) {
        navLockRef.current.active = false
      }
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 36)
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(() => updateActiveSection(true))
      }
    }

    const onResize = () => updateActiveSection(false)

    // Initial check updates active underline without clobbering a direct route like /projects
    const initialRaf = window.requestAnimationFrame(() => {
      setScrolled(window.scrollY > 36)
      updateActiveSection(false)
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('wheel', releaseNavLock, { passive: true })
    window.addEventListener('touchstart', releaseNavLock, { passive: true })
    return () => {
      window.cancelAnimationFrame(initialRaf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', releaseNavLock)
      window.removeEventListener('touchstart', releaseNavLock)
    }
  }, [syncUrl, navLockRef])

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
          <a
            href="/"
            className="nav-brand"
            aria-label={`${profile.fullName} home`}
            onClick={() => setActiveId('')}
          >
            <BrandLogo markSize={32} variant={theme} />
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.id}`}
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
            <a href="/cv" className="nav-cv-btn" aria-label="Read online CV">
              Read CV
            </a>

            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Dark mode' : 'Light mode'}
            >
              {isLight ? <MoonIcon size={16} /> : <SunIcon size={16} />}
            </button>

            <a href="/contact" className="nav-cta">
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
          <a href="/" className="nav-brand" onClick={() => setMenuOpen(false)}>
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
                href={`/${item.id}`}
                className="mobile-drawer-link"
                onClick={() => {
                  setActiveId(item.id)
                  setMenuOpen(false)
                }}
              >
                <span>0{idx + 1}</span>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/cv"
              className="mobile-drawer-link mobile-drawer-link--cv"
              onClick={() => setMenuOpen(false)}
            >
              <span>07</span>
              Read CV
            </a>
          </li>
        </ul>

        <div className="mobile-drawer-meta">
          <span>{profile.motto}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    </>
  )
}
