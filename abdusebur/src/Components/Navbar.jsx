import { useEffect, useState } from 'react'
import { ArrowUpRight, CloseIcon, MenuIcon } from './Icons'

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ profile }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px' },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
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
          <a href="#top" className="nav-brand" aria-label={`${profile.fullName} home`}>
            {profile.brandMark}
            <span className="nav-brand-dot">.</span>
          </a>

          <nav aria-label="Primary navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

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
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-top">
          <a
            href="#top"
            className="nav-brand"
            onClick={() => setMenuOpen(false)}
          >
            {profile.brandMark}
            <span className="nav-brand-dot">.</span>
          </a>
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
          <span>{profile.location}</span>
          <span>{profile.email}</span>
        </div>
      </div>
    </>
  )
}
