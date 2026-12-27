import { useEffect, useState } from 'react'
import { BrandLogo } from './BrandLogo'
import { ArrowUp } from './Icons'

function formatLocalTime(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone,
    }).format(new Date())
  } catch {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
}

export function Footer({ profile, theme = 'light' }) {
  const [time, setTime] = useState(() => formatLocalTime(profile.timezone))
  const year = new Date().getFullYear()
  const city = profile.location.split(',')[0]

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatLocalTime(profile.timezone))
    }, 30000)
    return () => window.clearInterval(id)
  }, [profile.timezone])

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <BrandLogo
            markSize={28}
            showSubtitle
            subtitle={profile.tagline}
            variant={theme}
          />
          <span className="footer-copy">
            © {year} {profile.fullName}. {profile.motto}
          </span>
        </div>

        <div className="footer-right">
          <a href="/cv" className="back-to-top" aria-label="Read online CV">
            Read CV
          </a>

          <span className="footer-clock">
            <span className="status-dot" aria-hidden="true" />
            {city} · {time}
          </span>

          <a href="/" className="back-to-top" aria-label="Back to home">
            Home
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
