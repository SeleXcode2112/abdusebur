import { useEffect, useState } from 'react'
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

export function Footer({ profile }) {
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
          <span className="footer-brand">
            {profile.fullName}
            <span className="nav-brand-dot">.</span> — {profile.role}
          </span>
          <span className="footer-copy">
            © {year} {profile.fullName}. All rights reserved.
          </span>
        </div>

        <div className="footer-right">
          <span className="footer-clock">
            <span className="status-dot" aria-hidden="true" />
            {city} · {time}
          </span>

          <a href="#top" className="back-to-top" aria-label="Back to top">
            Top
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
