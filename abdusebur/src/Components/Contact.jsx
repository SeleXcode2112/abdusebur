import { useEffect, useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { ArrowUpRight, CheckIcon, CopyIcon, MapPinIcon, SendIcon } from './Icons'

const INQUIRY_TOPICS = [
  'Web App / Software',
  'Construction Consulting',
  'Specialty Coffee',
  'Business Strategy',
]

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

function ChannelGlyph({ label }) {
  const key = label.toLowerCase()
  const props = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (key.includes('github')) {
    return (
      <svg {...props}>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
      </svg>
    )
  }

  if (key.includes('telegram')) {
    return (
      <svg {...props}>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </svg>
    )
  }

  return (
    <svg {...props}>
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9Z" />
    </svg>
  )
}

export function Contact({ profile, contact }) {
  const [ref, visible] = useReveal()
  const [copied, setCopied] = useState(false)
  const [localTime, setLocalTime] = useState(() => formatLocalTime(profile.timezone))
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: INQUIRY_TOPICS[0],
    message: '',
    company: '', // Honeypot field for spam bots
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | sent | error
  const [statusMessage, setStatusMessage] = useState('')
  const [lastPayload, setLastPayload] = useState(null)

  useEffect(() => {
    const id = window.setInterval(() => {
      setLocalTime(formatLocalTime(profile.timezone))
    }, 30000)
    return () => window.clearInterval(id)
  }, [profile.timezone])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const selectTopic = (topic) => {
    setForm((prev) => ({ ...prev, projectType: topic }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please share your name.'
    if (!form.email.trim()) {
      next.email = 'Please enter an email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Tell me a little about the project (at least 12 characters).'
    }
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Silently ignore automated bot submissions filling the honeypot field
    if (form.company.trim()) {
      setStatus('sent')
      setStatusMessage('Thank you! Your message has been received.')
      return
    }

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const cleanName = form.name.trim()
    const cleanEmail = form.email.trim()
    const cleanType = form.projectType.trim() || 'General Inquiry'
    const cleanMessage = form.message.trim()

    setStatus('submitting')
    setStatusMessage('')
    setLastPayload({
      name: cleanName,
      email: cleanEmail,
      projectType: cleanType,
      message: cleanMessage,
    })

    try {
      if (!contact.formEndpoint) {
        throw new Error('Contact endpoint is not configured.')
      }

      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          projectType: cleanType,
          message: cleanMessage,
          _replyto: cleanEmail,
          _subject: `Portfolio Inquiry — ${cleanType} (${cleanName})`,
          _template: 'table',
        }),
      })

      const data = await res.json().catch(() => null)
      const isFormSubmitFailure =
        data && (data.success === false || data.success === 'false')

      if (!res.ok || isFormSubmitFailure) {
        throw new Error(data?.message || 'Unable to send message right now.')
      }

      setStatus('sent')
      setStatusMessage(
        `Thanks, ${cleanName}! Your message has been sent to ${profile.email}. I will reply to ${cleanEmail} shortly.`,
      )
      setForm({
        name: '',
        email: '',
        projectType: INQUIRY_TOPICS[0],
        message: '',
        company: '',
      })
    } catch (err) {
      setStatus('error')
      const detail = err?.message ? ` (${err.message})` : ''
      setStatusMessage(
        `Could not send automatically right now${detail}. You can email ${profile.email} directly using the button below.`,
      )
    }
  }

  const mailtoSubject = lastPayload?.projectType
    ? `Project inquiry — ${lastPayload.projectType}`
    : form.projectType
      ? `Project inquiry — ${form.projectType}`
      : 'Portfolio inquiry'

  const mailtoBody = lastPayload
    ? `Hi ${profile.brandMark},\n\n${lastPayload.message}\n\n— ${lastPayload.name} (${lastPayload.email})`
    : ''

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(mailtoSubject)}${
    mailtoBody ? `&body=${encodeURIComponent(mailtoBody)}` : ''
  }`

  const city = profile.location.split(',')[0]

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
          {/* Full-width Studio Availability & Live Time Strip */}
          <div className="contact-status-strip">
            <span className="contact-status-item">
              <span className="status-dot" aria-hidden="true" />
              Open for select collaborations
            </span>
            <span className="contact-status-sep" aria-hidden="true" />
            <span className="contact-status-item">
              <MapPinIcon size={13} />
              {city} · {localTime}
            </span>
            <span className="contact-status-sep" aria-hidden="true" />
            <span className="contact-status-item">Response time · Within 24h</span>
          </div>

          <div className="contact-grid">
            {/* LEFT: Headline, Featured Email Card & Channel Grid */}
            <div className="contact-left">
              <span className="eyebrow">{contact.eyebrow}</span>
              <h2 className="section-heading contact-heading">
                {contact.headingLead}{' '}
                <span className="brand-accent-text">{contact.headingAccent}</span>
              </h2>
              <p className="contact-copy">{contact.description}</p>

              <div className="contact-email-box">
                <span className="contact-email-kicker">Direct Email</span>
                <div className="contact-email-row">
                  <a href={`mailto:${profile.email}`} className="email-value">
                    {profile.email}
                  </a>
                  <button
                    type="button"
                    className={`copy-btn ${copied ? 'is-copied' : ''}`}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="contact-channels-grid" aria-label="Direct contact channels">
                {profile.socials.map((social) => {
                  const isExternal = social.url.startsWith('http')
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="channel-tile"
                    >
                      <div className="channel-tile-top">
                        <span className="channel-icon">
                          <ChannelGlyph label={social.label} />
                        </span>
                        <ArrowUpRight size={15} className="channel-arrow" />
                      </div>
                      <span className="channel-label">{social.label}</span>
                      <span className="channel-handle">{social.handle}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* RIGHT: Interactive Topic-Selector Form */}
            <div className="contact-form-card">
              {status === 'sent' ? (
                <div className="form-status" role="status">
                  <span className="form-status-icon" aria-hidden="true">
                    <CheckIcon size={20} />
                  </span>
                  <h3>Message sent</h3>
                  <p>{statusMessage}</p>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      marginTop: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setStatus('idle')}
                    >
                      Send Another Message
                    </button>
                    <a href={mailtoHref} className="btn btn-secondary">
                      Open Email App
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
              ) : (
                <form className="form-grid" onSubmit={handleSubmit} noValidate>
                  {/* Hidden honeypot input to reduce bot spam */}
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={handleChange}
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      width: '1px',
                      height: '1px',
                      opacity: 0,
                    }}
                  />

                  <div className="topic-picker">
                    <span className="topic-picker-label">What can we build together?</span>
                    <div className="topic-chips" role="group" aria-label="Select inquiry topic">
                      {INQUIRY_TOPICS.map((topic) => {
                        const active = form.projectType === topic
                        return (
                          <button
                            key={topic}
                            type="button"
                            className={`topic-chip ${active ? 'is-active' : ''}`}
                            aria-pressed={active}
                            onClick={() => selectTopic(topic)}
                          >
                            {topic}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div className="form-row-2">
                    <div className="field">
                      <label htmlFor="contact-name">Name</label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="field">
                      <label htmlFor="contact-email">Email</label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="contact-type">Subject / Topic</label>
                    <input
                      id="contact-type"
                      name="projectType"
                      type="text"
                      placeholder="Select above or write your own topic..."
                      value={form.projectType}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="field">
                    <div className="field-label-row">
                      <label htmlFor="contact-message">Message</label>
                      <span className="field-count">
                        {form.message.length > 0 ? `${form.message.length} chars` : 'Min 12 chars'}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      placeholder="Share a quick overview, timeline, and goals..."
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && <span className="field-error">{errors.message}</span>}
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}
                    >
                      <span className="field-error">{statusMessage}</span>
                      <a
                        href={mailtoHref}
                        className="btn btn-secondary"
                        style={{
                          alignSelf: 'flex-start',
                          padding: '0.6rem 1.15rem',
                          fontSize: '0.84rem',
                        }}
                      >
                        Send via Email App
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}

                  <div className="form-submit-row">
                    <span className="form-note">Direct delivery to {profile.email}</span>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={status === 'submitting'}
                    >
                      {status === 'submitting' ? 'Sending...' : 'Send Message'}
                      <SendIcon size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
